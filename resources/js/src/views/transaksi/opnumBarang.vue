<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="javascript:;">Transaksi</a></li>
                                <li class="breadcrumb-item active" aria-current="page"><span>OPNUM Barang</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div class="opnum-page">
            <div class="opnum-hero mb-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="hero-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M9 11l3 3L22 4"></path>
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                        </svg>
                    </div>
                    <div>
                        <h4 class="mb-1">Stok Opname Barang</h4>
                        <p class="mb-0">Sesuaikan stok fisik dan simpan penyesuaian secara otomatis.</p>
                    </div>
                </div>
            </div>

            <div class="row g-3 mb-3">
                <div class="col-sm-4">
                    <div class="summary-card">
                        <span class="summary-label">Total Barang</span>
                        <strong>{{ table_1.length }}</strong>
                    </div>
                </div>
                <div class="col-sm-4">
                    <div class="summary-card shortage">
                        <span class="summary-label">Kekurangan</span>
                        <strong>{{ summary.shortage }}</strong>
                    </div>
                </div>
                <div class="col-sm-4">
                    <div class="summary-card excess">
                        <span class="summary-label">Kelebihan</span>
                        <strong>{{ summary.excess }}</strong>
                    </div>
                </div>
            </div>

            <div id="tableHover" class="layout-spacing">
                <div class="statbox panel box box-shadow opnum-card">
                    <div class="opnum-toolbar">
                        <div class="document-fields">
                            <div class="field-group">
                                <label>Nomor OPNUM</label>
                                <input type="text" class="form-control" v-model="headopnum.kdOpnum" disabled>
                            </div>
                            <div class="field-group">
                                <label>Tanggal</label>
                                <flatPickr v-model="headopnum.tglOpnum" :config="{dateFormat: 'd-m-Y'}" class="form-control">
                                </flatPickr>
                            </div>
                        </div>
                        <button type="button" class="btn btn-primary save-opnum" @click="simpanOpnum()" :disabled="!table_1.length">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                <polyline points="7 3 7 8 15 8"></polyline>
                            </svg>
                            Simpan OPNUM
                        </button>
                    </div>
                    <div class="panel-body opnum-table-body">
                        <v-client-table :data="table_1" :columns="columns" :options="table_option">
                            <template #kdBarang="props">
                                <span class="product-code">{{ props.row.kdBarang }}</span>
                            </template>
                            <template #nmBarang="props">
                                <div class="product-name">{{ props.row.nmBarang }}</div>
                            </template>
                            <template #stokPersediaan="props">
                                <span class="stock-value">{{ Number(props.row.stokPersediaan || 0).toLocaleString() }}</span>
                            </template>
                            <template #namaKtg="props">
                                <span class="category-badge">{{ props.row.namaKtg || '-' }}</span>
                            </template>
                            <template #qty="props">
                                <div v-if="props.row.serial_enabled" class="serial-input">
                                    <textarea v-model="serial_count[props.row.kdBarang]" @input="updateSerialQty(props.row.kdBarang)" class="form-control" rows="3" placeholder="serial1&#10;serial2&#10;serial baru|harga pokok"></textarea>
                                    <div class="serial-meta">Jumlah: {{ item_now[props.row.kdBarang] || 0 }}</div>
                                    <input type="number" min="0" v-model="item_now[props.row.kdBarang]" class="form-control qty-input" placeholder="Jumlah fisik" />
                                </div>
                                <input v-else type="text" class="form-control qty-input" v-model="item_now[props.row.kdBarang]" @keypress="onlyNumber" />
                            </template>
                            <template #keterangan="props">
                                <input type="text" class="form-control note-input" v-model="keterangan[props.row.kdBarang]" placeholder="Catatan..." />
                            </template>
                            <template #selisih="props">
                                <span :class="differenceClass(props.row)">{{ formatDifference(props.row) }}</span>
                            </template>
                        </v-client-table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { onMounted, ref, computed } from 'vue';

    import '@/assets/sass/scrollspyNav.scss';
    import '@/assets/sass/tables/table-basic.scss';

    import flatPickr from 'vue-flatpickr-component';
    import 'flatpickr/dist/flatpickr.css';
    import '@/assets/sass/forms/custom-flatpickr.css';

    import { useStore } from 'vuex';
    
    import moment from "moment";

    import { useMeta } from '@/composables/use-meta';
    useMeta({ title: 'Opnum Barang' });

    const store = useStore();
    const table_1 = ref([]);
    const item_now = ref({});
    const serial_count = ref({});
    const keterangan = ref({});
    const noopnum = ref('');
    const total = ref(0);
    const inp = ref(80);
    const columns = ref(['kdBarang', 'nmBarang', 'stokPersediaan', 'namaKtg', 'qty', 'keterangan', 'selisih']);
    const table_option = ref({
        perPage: 10,
        perPageValues: [5, 10, 20, 50],
        perPageSelect: true,
        skin: 'table table-hover align-middle opnum-table',
        columnsClasses: { action: 'actions text-center' },
        pagination: { nav: 'scroll', chunk: 5 },
        texts: {
            count: 'Showing {from} to {to} of {count}',
            filter: '',
            filterPlaceholder: 'Search...',
            limit: 'Results:',
        },
        sortable: ['kdBarang', 'nmBarang', 'stokPersediaan', 'namaKtg'],
        sortIcon: {
            base: 'sort-icon-none',
            up: 'sort-icon-asc',
            down: 'sort-icon-desc',
        },
        resizableColumns: true,
    });
    const headopnum = ref({
        kdOpnum: '',
        tglOpnum: moment().format('D-M-YYYY'),
        userOpnum: '1',
        totalOpnum: 0,
    });

    const summary = computed(() => {
        let shortage = 0;
        let excess = 0;
        table_1.value.forEach((item) => {
            const counted = Number(item_now.value[item.kdBarang] || 0);
            const difference = Number(item.stokPersediaan || 0) - counted;
            if (difference > 0) shortage += difference;
            if (difference < 0) excess += Math.abs(difference);
        });
        return { shortage, excess };
    });

    const getDifference = (row) => Number(row.stokPersediaan || 0) - Number(item_now.value[row.kdBarang] || 0);

    const formatDifference = (row) => {
        const difference = getDifference(row);
        if (difference === 0) return '0';
        return difference > 0 ? `-${difference.toLocaleString()}` : `+${Math.abs(difference).toLocaleString()}`;
    };

    const differenceClass = (row) => {
        const difference = getDifference(row);
        if (difference > 0) return 'difference-badge difference-short';
        if (difference < 0) return 'difference-badge difference-excess';
        return 'difference-badge difference-none';
    };

    onMounted(() => {
        bind_data();
        getNoOpnum();
    });

    const getNoOpnum = async () => {
        await store.dispatch('GetNoOpnum');
        noopnum.value = store.getters.NoOpnum;
        headopnum.value.kdOpnum = noopnum.value;
    };

    const bind_data = async () => {
        await store.dispatch('GetBarang');
        table_1.value = store.getters.StateBarang || [];
        item_now.value = {};
        serial_count.value = {};
        keterangan.value = {};

        table_1.value.forEach((item) => {
            item_now.value[item.kdBarang] = item.qty ?? '';
            keterangan.value[item.kdBarang] = item.keterangan ?? '';
        });
    };

    const serialRows = (code) => (serial_count.value[code] || '').split(/\r?\n/)
        .map((line) => line.trim()).filter(Boolean)
        .map((line) => {
            const parts = line.split('|');
            return { serial: parts[0].trim(), cost: parts.length === 2 ? parts[1].trim() : '' };
        });

    const updateSerialQty = (code) => {
        item_now.value[code] = serialRows(code).length;
    };

    const simpanOpnum = async () => {
        const dataArr = table_1.value || [];
        const arr = [];
        let tota = 0;

        for (let i = 0; i < dataArr.length; i++) {
            const rowId = dataArr[i].kdBarang;
            const inputValue = item_now.value[rowId];
            const qty = Number(inputValue ?? 0);
            const stok = Number(dataArr[i].stokPersediaan || 0);
            const selisih = stok - qty;
            const subtotal = Number(dataArr[i].hrgPokok || 0) * selisih;
            const ket = keterangan.value[rowId] || '-';

            const isFilled = inputValue !== '' && inputValue !== null && inputValue !== undefined;

            if (!Number.isNaN(subtotal) && isFilled) {
                const serials = dataArr[i].serial_enabled ? serialRows(rowId) : [];
                arr.push({
                    kdBarang: dataArr[i].kdBarang,
                    nmBarang: dataArr[i].nmBarang,
                    accid_persediaan: dataArr[i].accid_persediaan,
                    accid_biaya: dataArr[i].accid_biaya,
                    keterangan: ket,
                    qty: qty,
                    selisih: selisih,
                    total: subtotal,
                    serial_numbers: dataArr[i].serial_enabled ? serials.map((row) => row.serial) : undefined,
                    serial_costs: dataArr[i].serial_enabled ? Object.fromEntries(serials.filter((row) => row.cost !== '').map((row) => [row.serial, row.cost])) : undefined,
                });
                tota += subtotal;
            }

        }

        if (!arr.length) {
            return;
        }

        total.value = tota;
        headopnum.value.totalOpnum = tota;

        await store.dispatch('CreateOpnum', [headopnum.value, arr]);
        await getNoOpnum();
        await bind_data();
    };


    const random_class = (index) => {
        if (index == 0) {
            return 'default';
        } else if (index == 1) {
            return 'primary';
        } else if (index == 2) {
            return 'secondary';
        } else if (index == 3) {
            return 'success';
        } else if (index == 4) {
            return 'dark';
        } else if (index == 5) {
            return 'danger';
        } else if (index == 6) {
            return 'info';
        } else if (index == 7) {
            return 'warning';
        }
        return 'dark';
    };

    function onlyNumber ($event) {
        //console.log($event.keyCode); //keyCodes value
        let keyCode = ($event.keyCode ? $event.keyCode : $event.which);
        if ((keyCode < 48 || keyCode > 57) && keyCode !== 46) { // 46 is dot
            $event.preventDefault();
        }   
    }

</script>

<style scoped>
.opnum-page {
    max-width: 1400px;
    margin: 0 auto;
}

.opnum-hero {
    min-height: 92px;
    display: flex;
    align-items: center;
    padding: 18px 22px;
    border: 1px solid #dbe8f5;
    border-radius: 14px;
    background: linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%);
}

.opnum-hero h4 {
    color: #1f2937;
    font-weight: 700;
}

.opnum-hero p {
    color: #7a8599;
    font-size: 0.875rem;
}

.hero-icon {
    width: 48px;
    height: 48px;
    display: grid;
    flex: 0 0 48px;
    place-items: center;
    color: #4361ee;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 6px 16px rgba(67, 97, 238, 0.12);
}

.summary-card {
    height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border: 1px solid #edf0f5;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 4px 18px rgba(31, 45, 61, 0.05);
}

.summary-card strong {
    min-width: 48px;
    color: #4361ee;
    font-size: 1.55rem;
    text-align: right;
}

.summary-card.shortage strong {
    color: #e7515a;
}

.summary-card.excess strong {
    color: #00b947;
}

.summary-label {
    color: #7a8599;
    font-size: 0.84rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.opnum-card {
    overflow: hidden;
    border: 1px solid #edf0f5;
    border-radius: 14px;
}

.opnum-toolbar {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 20px;
    border-bottom: 1px solid #edf0f5;
    background: #fff;
}

.document-fields {
    display: flex;
    gap: 12px;
}

.field-group {
    width: 220px;
}

.field-group label {
    margin-bottom: 6px;
    color: #606a7a;
    font-size: 0.78rem;
    font-weight: 700;
}

.field-group .form-control {
    height: 40px;
    border-radius: 8px;
}

.field-group .form-control:disabled {
    color: #4361ee;
    background: #f3f6fb;
    font-weight: 700;
}

.save-opnum {
    height: 40px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0 18px;
    border: 0;
    border-radius: 8px;
    box-shadow: 0 6px 14px rgba(67, 97, 238, 0.2);
}

.opnum-table-body {
    padding: 0;
}

:deep(.opnum-table thead th) {
    padding: 13px 12px;
    border-bottom: 1px solid #e8ecf3;
    color: #667085;
    background: #f8fafc;
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.025em;
}

:deep(.opnum-table tbody td) {
    padding: 12px;
    border-color: #edf0f5;
    vertical-align: middle;
}

:deep(.opnum-table tbody tr:hover) {
    background: #fafcff;
}

.product-code {
    color: #4361ee;
    font-weight: 700;
}

.product-name {
    min-width: 150px;
    color: #2f3545;
    font-weight: 600;
}

.stock-value {
    display: inline-block;
    min-width: 44px;
    text-align: right;
    font-weight: 700;
}

.category-badge {
    display: inline-block;
    max-width: 150px;
    padding: 5px 9px;
    overflow: hidden;
    border-radius: 999px;
    color: #5d6b82;
    background: #f0f3f8;
    font-size: 0.78rem;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.qty-input {
    width: 100px;
    border-radius: 8px;
    text-align: right;
}

.note-input {
    width: 180px;
    border-radius: 8px;
}

.serial-input {
    min-width: 230px;
}

.serial-input textarea {
    min-height: 72px;
    margin-bottom: 6px;
    border-radius: 8px;
}

.serial-input .qty-input {
    margin-top: 6px;
}

.serial-meta {
    color: #7a8599;
    font-size: 0.75rem;
}

.difference-badge {
    display: inline-flex;
    min-width: 62px;
    height: 30px;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    font-weight: 700;
}

.difference-short {
    color: #e7515a;
    background: #fff0f1;
}

.difference-excess {
    color: #009b3a;
    background: #eafaf0;
}

.difference-none {
    color: #7a8599;
    background: #f1f3f6;
}

@media (max-width: 768px) {
    .opnum-toolbar {
        align-items: stretch;
        flex-direction: column;
    }

    .document-fields {
        width: 100%;
    }

    .field-group {
        width: 50%;
    }

    .save-opnum {
        justify-content: center;
    }

    .summary-card {
        height: 68px;
    }
}
</style>
