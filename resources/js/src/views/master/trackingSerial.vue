<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item">Master</li>
                                <li class="breadcrumb-item active" aria-current="page"><span>Tracking Serial</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div class="row layout-top-spacing">
            <div class="col-12 layout-spacing">
                <div class="panel br-6">
                    <div class="panel-body">
                        <h5>Tracking Serial</h5>
                        <p>Menampilkan asal stok dan status serial sejak fitur serial diaktifkan.</p>
                        <div class="row mb-3">
                            <div class="col-md-5">
                                <label for="serial-search" class="form-label">Cari serial, barang, nota, pemasok, atau pelanggan</label>
                                <input id="serial-search" v-model.trim="search" class="form-control" type="search" placeholder="Cari...">
                            </div>
                            <div class="col-md-3">
                                <label for="serial-status" class="form-label">Status</label>
                                <select id="serial-status" v-model="statusFilter" class="form-select">
                                    <option value="all">Semua</option>
                                    <option value="available">Tersedia</option>
                                    <option value="sale">Terjual</option>
                                    <option value="stocktake">Keluar karena opname</option>
                                </select>
                            </div>
                        </div>
                        <div v-if="loading">Memuat tracking serial...</div>
                        <div v-else-if="loadError" class="alert alert-danger" role="alert">
                            {{ loadError }} <button class="btn btn-sm btn-outline-danger" @click="loadSerials">Coba lagi</button>
                        </div>
                        <template v-else>
                            <p v-if="!filteredSerials.length">Tidak ada serial yang cocok.</p>
                            <div class="table-responsive">
                                <v-client-table :data="filteredSerials" :columns="columns" :options="tableOptions">
                                    <template #origin_ref="props">
                                        <span v-if="props.row.purchase_status === 'found'">{{ props.row.purchase_type === 'purchase' ? 'Pembelian' : 'Penerimaan' }}: {{ props.row.origin_ref }}</span>
                                        <span v-else-if="props.row.purchase_status === 'stocktake'">Opname: {{ props.row.origin_ref }}</span>
                                        <span v-else>{{ props.row.origin_ref }} ({{ props.row.purchase_status === 'ambiguous' ? 'asal tidak dapat dipastikan' : 'asal tidak ditemukan' }})</span>
                                    </template>
                                    <template #purchase_date="props">{{ props.row.purchase_date ? moment(props.row.purchase_date).format('DD-MM-YYYY') : '-' }}</template>
                                    <template #purchase_supplier="props">{{ props.row.purchase_supplier || '-' }}</template>
                                    <template #purchase_order="props">{{ props.row.purchase_order || '-' }}</template>
                                    <template #out_ref="props">
                                        <a v-if="props.row.out_type === 'sale' && props.row.tglPenjualan" href="javascript:void(0);" @click="viewInvoice(props.row.out_ref)">{{ props.row.out_ref }}</a>
                                        <span v-else-if="props.row.out_type === 'sale'">{{ props.row.out_ref }} (nota tidak ditemukan)</span>
                                        <span v-else>{{ props.row.out_ref || '-' }}</span>
                                    </template>
                                    <template #tglPenjualan="props">{{ props.row.tglPenjualan ? moment(props.row.tglPenjualan).format('DD-MM-YYYY') : '-' }}</template>
                                    <template #nmBarang="props">{{ props.row.nmBarang || '-' }}</template>
                                    <template #nmPelanggan="props">{{ props.row.customer_count > 1 ? 'Data pelanggan tidak dapat dipastikan' : (props.row.nmPelanggan || '-') }}</template>
                                </v-client-table>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed, onMounted, ref } from 'vue';
    import axios from 'axios';
    import moment from 'moment';
    import { useRouter } from 'vue-router';
    import { useStore } from 'vuex';
    import { useMeta } from '@/composables/use-meta';

    useMeta({ title: 'Tracking Serial' });

    const router = useRouter();
    const store = useStore();
    const serials = ref([]);
    const search = ref('');
    const statusFilter = ref('all');
    const loading = ref(false);
    const loadError = ref('');
    const columns = ['serial_number', 'kd_barang', 'nmBarang', 'serial_status', 'origin_ref', 'purchase_date', 'purchase_supplier', 'purchase_order', 'out_ref', 'tglPenjualan', 'nmPelanggan'];
    const tableOptions = {
        perPage: 10,
        perPageValues: [10, 20, 50, 100],
        skin: 'table table-hover',
        filterable: false,
        sortable: columns,
        headings: {
            serial_number: 'Serial Number',
            kd_barang: 'Kode Barang',
            nmBarang: 'Nama Barang',
            serial_status: 'Status',
            origin_ref: 'Asal Stok',
            purchase_date: 'Tanggal Pembelian / Penerimaan',
            purchase_supplier: 'Pemasok',
            purchase_order: 'No. PO',
            out_ref: 'Transaksi Keluar',
            tglPenjualan: 'Tanggal Penjualan',
            nmPelanggan: 'Pelanggan',
        },
        texts: { count: 'Showing {from} to {to} of {count}', limit: 'Results:' },
    };

    const filteredSerials = computed(() => {
        const query = search.value.toLocaleLowerCase();
        return serials.value.filter((row) => {
            const status = row.out_type || 'available';
            return (statusFilter.value === 'all' || statusFilter.value === status)
                && (!query || columns.some((column) => String(row[column] ?? '').toLocaleLowerCase().includes(query)));
        });
    });

    const loadSerials = async () => {
        loading.value = true;
        loadError.value = '';
        try {
            const response = await axios.get('/api/stok/serial-tracking');
            serials.value = response.data.data.map((row) => ({
                ...row,
                serial_status: !row.out_type ? 'Tersedia' : (row.out_type === 'sale' ? 'Terjual' : (row.out_type === 'stocktake' ? 'Keluar karena opname' : `Keluar (${row.out_type})`)),
            }));
        } catch (error) {
            loadError.value = error.response?.data?.message || 'Gagal memuat tracking serial.';
        } finally {
            loading.value = false;
        }
    };

    const viewInvoice = (number) => {
        store.commit('setIdnota', number);
        router.push({ name: store.state.auth.user === 'root' ? 'invoice-penjualan-max' : 'invoice-penjualan' });
    };

    onMounted(loadSerials);
</script>
