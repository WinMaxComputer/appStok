<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item">Master</li>
                                <li class="breadcrumb-item active" aria-current="page"><span>Persediaan</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        

        <div class="row layout-top-spacing">
            <div class="col-12 layout-spacing">
                <div class="panel br-6">
                    <div class="custom-table panel-body p-0">
                        <div class="d-flex flex-wrap justify-content-center justify-content-sm-start px-3 pt-3 pb-0">
                            <button variant="primary" class="btn m-1 btn-primary" :disabled="loading || !!loadError" @click="export_table('print')">Print</button>
                            <button variant="primary" class="btn m-1 btn-primary" :disabled="loading || !!loadError" @click="export_table('pdf')">PDF</button>
                            <router-link class="btn m-1 btn-outline-primary" to="/tracking-serial">Tracking Serial</router-link>
                        </div>
                        <div class="px-3 py-3">
                            <div class="mb-3">
                                <button class="btn btn-outline-primary btn-sm mb-2" type="button" :disabled="currentLoading" @click="refreshCurrentStock">{{ currentLoading ? 'Menghitung...' : 'Perbarui stok tersedia' }}</button>
                                <div v-if="currentError" class="alert alert-danger" role="alert">{{ currentError }}</div>
                                <template v-else-if="currentValuation">
                                    <p class="mb-1"><strong>{{ currentValuation.complete ? 'Total nilai stok tersedia saat ini' : 'Subtotal nilai stok tersedia (belum lengkap)' }}: Rp {{ formatMoney(currentValuation.subtotal) }}</strong></p>
                                    <p v-if="currentValuation.estimated_count" class="mb-1 text-warning">{{ currentValuation.estimated_count }} barang ditaksir karena jumlah FIFO berbeda dari stok tersedia.</p>
                                    <p v-if="currentValuation.incomplete_count" class="mb-1 text-danger">{{ currentValuation.incomplete_count }} barang belum dapat dinilai karena harga atau data stok FIFO bermasalah.</p>
                                    <p v-if="currentStockChanged" class="mb-1 text-warning">Persediaan berubah saat data dimuat. Perbarui stok tersedia untuk menyamakan daftar dan serial.</p>
                                    <small>Selisih tanpa FIFO ditaksir dengan harga beli terakhir. Jika FIFO berlebih, digunakan lapisan terbaru. Nilai estimasi bukan saldo jurnal.</small>
                                </template>
                            </div>
                            <form class="d-flex flex-wrap align-items-end gap-2" @submit.prevent="loadValuation">
                                <div>
                                    <label for="valuation-date" class="form-label">Tanggal nilai FIFO</label>
                                    <input id="valuation-date" v-model="valuationDate" type="date" class="form-control" :max="today" required :disabled="valuationLoading">
                                </div>
                                <button class="btn btn-primary" type="submit" :disabled="valuationLoading">{{ valuationLoading ? 'Menghitung...' : 'Hitung nilai' }}</button>
                            </form>
                            <p class="mt-2 mb-1">Nilai FIFO adalah rekonstruksi dari data yang masih tersedia, bukan saldo jurnal. Transaksi yang telah diubah atau dihapus tidak dapat dipastikan. Stok dan serial pada tabel menunjukkan kondisi saat ini.</p>
                            <div v-if="valuationError" class="alert alert-danger mt-2" role="alert">{{ valuationError }}</div>
                            <template v-else-if="valuation">
                                <p class="mb-1">
                                    <strong>{{ valuation.complete ? 'Total nilai FIFO' : 'Subtotal FIFO yang dapat dihitung' }} per {{ valuation.date }}: Rp {{ formatMoney(valuation.subtotal) }}</strong>
                                </p>
                                <div v-if="!valuation.complete" class="alert alert-warning mb-0" role="alert">
                                    Nilai belum lengkap: {{ valuation.incomplete_count }} barang memiliki stok atau riwayat FIFO yang tidak cocok atau tidak dapat dipastikan.
                                    <span v-if="valuation.orphan_layers"> Ada lapisan FIFO tanpa barang persediaan.</span>
                                    <span v-if="valuation.orphan_movements"> Ada mutasi tanpa lapisan FIFO.</span>
                                    Periksa data sebelum membandingkan dengan neraca.
                                </div>
                            </template>
                        </div>
                        <div v-if="loading" class="px-3 py-2">Memuat persediaan...</div>
                        <div v-else-if="loadError" class="alert alert-danger mx-3" role="alert">
                            {{ loadError }} <button class="btn btn-sm btn-outline-danger" @click="bind_data">Coba lagi</button>
                        </div>
                        <v-client-table v-else :data="valuedItems" :columns="columns" :options="table_option">
                            <template #lastPrice="props"> {{ Number(props.row.lastPrice).toLocaleString() }} </template>
                            <template #salePrice="props"> {{ Number(props.row.salePrice).toLocaleString() }} </template>
                            <template #nilai_tersedia="props">{{ currentItemLabel(props.row.current_value) }}</template>
                            <template #nilai_fifo="props">{{ props.row.nilai_fifo === null ? 'Tidak dapat dihitung' : formatMoney(props.row.nilai_fifo) }}</template>
                            <template #serial_list="props">
                                <span style="white-space: pre-line; overflow-wrap: anywhere;">{{ props.row.serial_list }}</span>
                            </template>
                            <template #action="props">
                                <div class="custom-dropdown dropdown btn-group ">
                                    <div class="btn-group" href="#" role="button" id="pendingTask" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <!-- <button type="button" class="btn btn-blue">Open</button> -->
                                        <div role="group" class="btn-group">
                                            <div class="dropdown b-dropdown custom-dropdown show btn-group">
                                                <a class="btn dropdown-toggle btn-dark"
                                                    ><svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        class="feather feather-chevron-down"
                                                    >
                                                        <polyline points="6 9 12 15 18 9"></polyline>
                                                    </svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <ul class="dropdown-menu dropdown-menu-end">
                                        <li>
                                            <a href="javascript:void(0);" class="dropdown-item" @click="view_row(props.row)"> Edit </a>
                                        </li>
                                        <li>
                                            <a href="javascript:void(0);" class="dropdown-item" @click="view_row(props.row)"> Delete </a>
                                        </li>
                                    </ul>
                                </div>
                            </template>
                        </v-client-table>

                        
                        
                    </div>
                </div>
            </div>
        </div>


        <!--  -->


        
    </div>
</template>

<script setup>
    import { computed, onMounted, ref } from 'vue';
    import axios from 'axios';
    import moment from 'moment';

    //pdf export
    import jsPDF from 'jspdf';
    import 'jspdf-autotable';

    import { useMeta } from '@/composables/use-meta';
    useMeta({ title: 'Persediaan' });

    const columns = ref(['kdPersediaan', 'nmPersediaan', 'stokPersediaan', 'satuanPersediaan', 'namaKtg', 'lastPrice', 'salePrice', 'nilai_tersedia', 'nilai_fifo', 'serial_list', 'action']);
    const items = ref([]);
    const loading = ref(false);
    const loadError = ref('');
    const currentValuation = ref(null);
    const currentLoading = ref(false);
    const currentError = ref('');
    const today = moment().format('YYYY-MM-DD');
    const valuationDate = ref(today);
    const valuation = ref(null);
    const valuationLoading = ref(false);
    const valuationError = ref('');
    const currentStockChanged = computed(() => {
        if (!currentValuation.value || loading.value || loadError.value) return false;
        const quantities = new Map(currentValuation.value.data.map((item) => [item.kdPersediaan, item.quantity]));
        return quantities.size !== items.value.length || items.value.some((item) => (
            !quantities.has(item.kdPersediaan)
            || Math.abs(Number(item.stokPersediaan) - quantities.get(item.kdPersediaan)) > 0.00001
        ));
    });
    const valuedItems = computed(() => {
        const values = new Map((valuation.value?.data || []).map((item) => [item.kdPersediaan, item.fifo_value]));
        const current = new Map((currentValuation.value?.data || []).map((item) => [item.kdPersediaan, item]));
        return items.value.map((item) => ({
            ...item,
            stokPersediaan: current.get(item.kdPersediaan)?.quantity ?? item.stokPersediaan,
            current_value: current.get(item.kdPersediaan) || null,
            nilai_fifo: values.has(item.kdPersediaan) ? values.get(item.kdPersediaan) : null,
        }));
    });
    const formatMoney = (value) => Number(value).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const currentItemLabel = (item) => {
        if (!item) return 'Belum dihitung';
        if (item.value === null) {
            const reasons = {
                invalid_stock: 'Stok negatif',
                invalid_fifo_date: 'Tanggal FIFO tidak valid',
                invalid_fifo_price: 'Harga FIFO tidak valid',
                missing_price: 'Harga beli terakhir belum tersedia',
            };
            return `Tidak dapat dihitung (${reasons[item.status] || 'data FIFO tidak valid'})`;
        }
        return `${formatMoney(item.value)}${item.status === 'estimated' ? ' (estimasi)' : ''}`;
    };
    const table_option = ref({
        perPage: 10,
        perPageValues: [5, 10, 20, 50],
        skin: 'table table-hover',
        columnsClasses: { action: 'actions text-center' },
        pagination: { nav: 'scroll', chunk: 5 },
        texts: {
            count: 'Showing {from} to {to} of {count}',
            filter: '',
            filterPlaceholder: 'Search...',
            limit: 'Results:',
        },
        headings: { nilai_tersedia: 'Nilai Stok Tersedia Saat Ini', nilai_fifo: 'Nilai FIFO per Tanggal', serial_list: 'Serial Number Tersedia Saat Ini' },
        sortable: ['kdPersediaan', 'nmPersediaan', 'stokPersediaan', 'satuanPersediaan', 'namaKtg', 'lastPrice', 'salePrice'],
        sortIcon: {
            base: 'sort-icon-none',
            up: 'sort-icon-asc',
            down: 'sort-icon-desc',
        },
        resizableColumns: true,
    });

    

    onMounted(() => {
        refreshCurrentStock();
        loadValuation();
    });

    const refreshCurrentStock = async () => {
        currentLoading.value = true;
        currentError.value = '';
        currentValuation.value = null;
        try {
            await bind_data();
            const response = await axios.get('/api/stok/nilai-tersedia');
            currentValuation.value = response.data;
        } catch (error) {
            currentError.value = error.response?.data?.message || 'Gagal menghitung nilai stok tersedia.';
        } finally {
            currentLoading.value = false;
        }
    };

    const loadValuation = async () => {
        valuationLoading.value = true;
        valuationError.value = '';
        valuation.value = null;
        try {
            const response = await axios.get('/api/stok/nilai-fifo', { params: { date: valuationDate.value } });
            valuation.value = response.data;
        } catch (error) {
            valuationError.value = error.response?.data?.message || 'Gagal menghitung nilai FIFO.';
        } finally {
            valuationLoading.value = false;
        }
    };

    const bind_data = async () => {
        loading.value = true;
        loadError.value = '';
        try {
            const response = await axios.get('/api/stok/serial');
            items.value = response.data.data.map((item) => ({
                ...item,
                serial_list: item.serial_numbers.length
                    ? item.serial_numbers.join('\n')
                    : (Number(item.serial_enabled) === 1 ? 'Tidak ada serial tersedia' : 'Tidak menggunakan serial'),
            }));
        } catch (error) {
            loadError.value = error.response?.data?.message || 'Gagal memuat persediaan dan serial number.';
        } finally {
            loading.value = false;
        }
    };

    const escapeHtml = (value) => String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    const export_table = (type) => {
        let cols = columns.value.filter((d) => d != 'profile' && d != 'action');
        let records = valuedItems.value.map((item) => ({
            ...item,
            nilai_tersedia: currentItemLabel(item.current_value),
            nilai_fifo: item.nilai_fifo === null ? 'Tidak dapat dihitung' : formatMoney(item.nilai_fifo),
        }));
        let filename = 'table';

        if (type == 'csv') {
            let coldelimiter = ',';
            let linedelimiter = '\n';
            let result = cols
                .map((d) => {
                    return capitalize(d);
                })
                .join(coldelimiter);
            result += linedelimiter;
            records.map((item) => {
                cols.map((d, index) => {
                    if (index > 0) {
                        result += coldelimiter;
                    }
                    let val = item[d] ? item[d] : '';
                    result += val;
                });
                result += linedelimiter;
            });

            if (result == null) return;
            if (!result.match(/^data:text\/csv/i) && !window.navigator.msSaveOrOpenBlob) {
                var data = 'data:application/csv;charset=utf-8,' + encodeURIComponent(result);
                var link = document.createElement('a');
                link.setAttribute('href', data);
                link.setAttribute('download', filename + '.csv');
                link.click();
            } else {
                var blob = new Blob([result]);
                if (window.navigator.msSaveOrOpenBlob) {
                    window.navigator.msSaveBlob(blob, filename + '.csv');
                }
            }
        } else if (type == 'print') {
            var rowhtml = '<p>' + filename + '</p>';
            rowhtml += '<p>' + escapeHtml(currentValuationLabel()) + '</p>';
            rowhtml += '<p>' + escapeHtml(valuationLabel()) + '</p>';
            rowhtml +=
                '<table style="width: 100%; " cellpadding="0" cellcpacing="0"><thead><tr style="color: #515365; background: #eff5ff; -webkit-print-color-adjust: exact; print-color-adjust: exact; "> ';
            cols.map((d) => {
                rowhtml += '<th>' + capitalize(d) + '</th>';
            });
            rowhtml += '</tr></thead>';
            rowhtml += '<tbody>';

            records.map((item) => {
                rowhtml += '<tr>';
                cols.map((d) => {
                    let val = item[d] ?? '';
                    rowhtml += '<td>' + escapeHtml(val).replace(/\n/g, '<br>') + '</td>';
                });
                rowhtml += '</tr>';
            });
            rowhtml +=
                '<style>body {font-family:Arial; color:#495057;}p{text-align:center;font-size:18px;font-weight:bold;margin:15px;}table{ border-collapse: collapse; border-spacing: 0; }th,td{font-size:12px;text-align:left;padding: 4px;}th{padding:8px 4px;}tr:nth-child(2n-1){background:#f7f7f7; }</style>';
            rowhtml += '</tbody></table>';
            var winPrint = window.open('', '', 'left=0,top=0,width=1000,height=600,toolbar=0,scrollbars=0,status=0');
            winPrint.document.write('<title>Print</title>' + rowhtml);
            winPrint.document.close();
            winPrint.focus();
            winPrint.print();
            // winPrint.close();
        } else if (type == 'pdf') {
            cols = cols.map((d) => {
                return { header: capitalize(d), dataKey: d };
            });
            const doc = new jsPDF('l', 'pt', cols.length > 10 ? 'a3' : 'a4');
            doc.setFontSize(10);
            const summaryLines = doc.splitTextToSize(`${currentValuationLabel()}\n${valuationLabel()}`, doc.internal.pageSize.getWidth() - 80);
            doc.text(summaryLines, 40, 45);
            doc.autoTable({
                headStyles: { fillColor: '#eff5ff', textColor: '#515365' },
                columns: cols,
                body: records,
                styles: { overflow: 'linebreak' },
                pageBreak: 'auto',
                margin: { top: 55 + summaryLines.length * 12 },
                didDrawPage: () => {
                    doc.text('Export Table', cols.length > 10 ? 535 : 365, 30);
                },
            });
            doc.save(filename + '.pdf');
        }
    };

    const excel_columns = () => {
        return {
            Name: 'name',
            Position: 'position',
            Office: 'office',
            Age: 'age',
            'Start Date': 'start_date',
            Salary: 'salary',
        };
    };
    const excel_items = () => {
        return items.value;
    };
    const capitalize = (text) => {
        if (text === 'serial_list') return 'Serial Number Tersedia';
        if (text === 'nilai_tersedia') return 'Nilai Stok Tersedia Saat Ini';
        if (text === 'nilai_fifo') return 'Nilai FIFO per Tanggal';
        return text
            .replace('_', ' ')
            .replace('-', ' ')
            .toLowerCase()
            .split(' ')
            .map((s) => s.charAt(0).toUpperCase() + s.substring(1))
            .join(' ');
    };
    const currentValuationLabel = () => {
        if (!currentValuation.value) return 'Nilai stok tersedia belum dihitung';
        const label = currentValuation.value.complete ? 'Total nilai stok tersedia saat ini' : 'Subtotal stok tersedia (belum lengkap)';
        return `${label}: Rp ${formatMoney(currentValuation.value.subtotal)}. Barang estimasi: ${currentValuation.value.estimated_count}; belum dapat dinilai: ${currentValuation.value.incomplete_count}.`;
    };
    const valuationLabel = () => {
        if (!valuation.value) return 'Nilai FIFO belum tersedia';
        const label = valuation.value.complete ? 'Total nilai FIFO' : 'Subtotal FIFO yang dapat dihitung (belum lengkap)';
        return `${label} per ${valuation.value.date}: Rp ${formatMoney(valuation.value.subtotal)}. Rekonstruksi dari data yang tersedia.`;
    };
    const view_row = (item) => {
        
        alert('ID: ' + item.kdBarang + ', Name: ' + item.nmBarang);
    };
</script>
