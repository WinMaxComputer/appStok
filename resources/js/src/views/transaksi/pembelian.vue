<template>
    <div class="layout-px-spacing apps-invoice-add txn-page txn-purchase">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="javascript:;">Apps</a></li>
                                <li class="breadcrumb-item active" aria-current="page"><span>Invoice Add</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div class="row invoice layout-top-spacing layout-spacing">
            <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                <div class="doc-container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="invoice-content">
                                <div class="invoice-detail-body">
                                    <div class="txn-page-header">
                                        <div>
                                            <span class="txn-eyebrow">Transaksi</span>
                                            <h4>Pembelian Barang</h4>
                                            <p>Kelola supplier, penerimaan barang, diskon, pajak, dan pembayaran.</p>
                                        </div>
                                        <div class="txn-header-stats">
                                            <div>
                                                <span>Jumlah Item</span>
                                                <strong>{{ (cartItems || []).length }}</strong>
                                            </div>
                                            <div>
                                                <span>Total Transaksi</span>
                                                <strong>{{ new Intl.NumberFormat().format(Math.floor(total || 0)) }}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="invoice-detail-header txn-block">
                                        <div class="row justify-content-between">
                                            <div class="col-xl-5 invoice-address-company">

                                                <div class="invoice-address-company-fields">
                                                    <div class="form-group row">
                                                        <label for="company-name" class="col-sm-3 col-form-label col-form-label-sm">No Nota</label>
                                                        <div class="col-sm-9">
                                                            <input type="text" v-model="params.noNota" id="number" class="form-control form-control-sm" placeholder="#0001" disabled />
                                                        </div>
                                                    </div>

                                                    <div class="form-group row">
                                                        <label for="company-email" class="col-sm-3 col-form-label col-form-label-sm">Tgl</label>
                                                        <div class="col-sm-9">
                                                            <flat-pickr v-model="params.tglNota" class="form-control form-control-sm flatpickr active" placeholder="Invoice Date"></flat-pickr>
                                                        </div>
                                                    </div>

                                                    <div class="form-group row">
                                                        <label for="company-address" class="col-sm-3 col-form-label col-form-label-sm">Term</label>
                                                        <div class="col-sm-9">
                                                            <select id="inputState" v-model="params.term" class="form-select">
                                                                <option value="0" selected>Cash</option>
                                                                <option value="1">Kredit</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div class="form-group row">
                                                        <label for="company-phone" class="col-sm-3 col-form-label col-form-label-sm">Jatuh Tempo</label>
                                                        <div class="col-sm-9">
                                                            <flat-pickr v-model="params.jthTempo" class="form-control form-control-sm flatpickr active" placeholder="Due Date"></flat-pickr>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="col-xl-5 invoice-address-client">

                                                <div class="invoice-address-client-fields">
                                                    <div class="form-group row">
                                                        <label for="client-name" class="col-sm-3 col-form-label col-form-label-sm">Name</label>
                                                        <div class="col-sm-9">
                                                            <multiselect 
                                                                v-model="paramssupplier" 
                                                                :options="pembelian.suppliers" 
                                                                :searchable="true"
                                                                :allow-empty="false"
                                                                track-by="nmSupplier"
                                                                label="nmSupplier"
                                                                open-direction="top"
                                                                placeholder="Choose..." 
                                                                selected-label="" 
                                                                select-label="" 
                                                                deselect-label="">
                                                            </multiselect>
                                                        </div>
                                                    </div>

                                                    <div class="form-group row">
                                                        <label for="client-address" class="col-sm-3 col-form-label col-form-label-sm">Address</label>
                                                        <div class="col-sm-9">
                                                            <input type="text" v-model="paramssupplier.almtSupplier" id="client-address" class="form-control form-control-sm" placeholder="XYZ Street" />
                                                        </div>
                                                    </div>

                                                    <div class="form-group row">
                                                        <label for="client-phone" class="col-sm-3 col-form-label col-form-label-sm">Phone</label>
                                                        <div class="col-sm-9">
                                                            <input type="text" v-model="paramssupplier.tlpSupplier" id="client-phone" class="form-control form-control-sm" placeholder="(123) 456 789" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="invoice-detail-items txn-block">
                                        <div class="row g-2 align-items-end txn-entry-row txn-mobile-stack txn-entry-area">
                                            <div class="form-group col-md-4">
                                                <label for="inputCity">BARANG / BARCODE</label>
                                                <div class="product-autocomplete" @keydown.esc="showProductList = false">
                                                    <input
                                                        type="text"
                                                        class="form-control form-control-sm"
                                                        v-model="productSearch"
                                                        placeholder="Ketik nama barang atau barcode..."
                                                        autocomplete="off"
                                                        @focus="showProductList = true"
                                                        @click="showProductList = true"
                                                        @input="onProductSearch"
                                                        @blur="closeProductList"
                                                        @keydown.enter.prevent="handleProductEnter"
                                                        @keydown.down.prevent="moveProductSelection(1)"
                                                        @keydown.up.prevent="moveProductSelection(-1)"
                                                    >
                                                    <div v-if="showProductList" class="product-dropdown">
                                                        <button
                                                            v-for="(item, index) in filteredProductOptions"
                                                            :key="item.kdPersediaan"
                                                            type="button"
                                                            class="product-option"
                                                            :class="{ 'product-option-active': index === activeProductIndex }"
                                                            @mousedown.prevent="selectProduct(item)"
                                                            @mouseenter="activeProductIndex = index"
                                                        >
                                                            <span>{{ productLabel(item) }}</span>
                                                            <small>{{ item.stokPersediaan ?? 0 }} tersedia</small>
                                                        </button>
                                                        <div v-if="filteredProductOptions.length === 0" class="product-empty">
                                                            Barang tidak ditemukan
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="form-group col-md-2">
                                                <label for="InputHarga">HARGA</label>
                                                <input type="text" ref="InputHarga" v-model="brg.lastPrice" class="form-control form-control-sm" placeholder="Price" @keydown.enter.prevent="moveToQty()" @keypress="onlyNumber" />
                                            </div>
                                            <div class="form-group col-md-1">
                                                <label for="Inputqty">QTY</label>
                                                <input type="text" ref="Inputqty" v-model="qty" class="form-control form-control-sm" placeholder="Quantity" @keydown.enter.prevent="addToCart(brg)" @keypress="onlyNumber" />
                                            </div>
                                            <div class="form-group col-md-2">
                                                <label for="satuan">SATUAN</label>
                                                <input type="text" v-model="brg.satuanPersediaan" class="form-control form-control-sm"  />
                                            </div>
                                            <div class="form-group col-md-2">
                                                <label for="inputZip">TOTAL</label><br>
                                                <!-- {{ new Intl.NumberFormat().format(brg.lastPrice * qty) }} -->
                                                <input type="text" v-model="tot" class="form-control form-control-sm" placeholder="Quantity" @keypress="onlyNumber" />
                                            </div>
                                            <div class="form-group col-sm-1 d-grid">
                                                <label for="aksi">Aksi</label>
                                                <button @click="addToCart(brg)" class="btn btn-primary btn-sm">
                                                    + 
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="invoice-detail-items txn-block">
                                        <div class="inv--product-table-section">
                                            <div class="table-responsive txn-table-wrap">
                                                <table class="table table-hover table-bordered item-table">
                                                    <thead>
                                                        <tr>
                                                            <th>Nama Barang</th>
                                                            <th>Harga</th>
                                                            <th>Qty</th>
                                                            <th>Satuan</th>
                                                            <th>Total</th>
                                                            <th>Aksi</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr v-for="item in cartItems" :key="item.kdBarang">
                                                            <td class="description">
                                                                {{ item.nmBarang }}
                                                                <textarea v-if="item.serial_enabled" v-model="item.serial_text" @input="saveSerialText(item)" class="form-control form-control-sm mt-1" rows="3" placeholder="Satu serial number per baris"></textarea>
                                                            </td>
                                                            <td class="rate">{{ new Intl.NumberFormat().format(item.hrgPokok) }}</td>
                                                            <td class="description">
                                                                <input type="number" v-model="item.qty" style="min-width: 50px;" @keypress="onlyNumber" @keyup="updateItemQty(item.kdBarang, item.qty)" />
                                                            </td>
                                                            <td class="qty">{{ item.satuan }}</td>
                                                            <td class="amount">{{ new Intl.NumberFormat().format(item.total) }}</td>
                                                            <td class="tax">
                                                                <a href="javascript:;" @click="removeItem(id=item.kdBarang)">
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        width="24"
                                                                        height="24"
                                                                        viewBox="0 0 24 24"
                                                                        fill="none"
                                                                        stroke="currentColor"
                                                                        stroke-width="2"
                                                                        stroke-linecap="round"
                                                                        stroke-linejoin="round"
                                                                        class="feather feather-trash-2"
                                                                    >
                                                                        <polyline points="3 6 5 6 21 6"></polyline>
                                                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                                        <line x1="10" y1="11" x2="10" y2="17"></line>
                                                                        <line x1="14" y1="11" x2="14" y2="17"></line>
                                                                    </svg>
                                                                </a>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <!-- <button type="button" class="btn btn-secondary additem btn-sm" @click="add_item()">Add Item</button> -->
                                    </div>

                                    

                                    <div class="invoice-detail-total txn-block txn-summary-panel">
                                        <div class="row">

                                            <div class="col-md-6">
                                                <div class="invoice-actions-btn">
                                                    <div class="invoice-action-btn">
                                                        <div class="row">
                                                            <!-- <div class="col-sm-4">
                                                                <div v-if="divpajak">
                                                                    <a href="javascript:;" class="btn btn-primary btn-send" @click="taxRemove" >- pajak</a>
                                                                </div>
                                                                <div v-if="!divpajak">
                                                                    <a href="javascript:;" class="btn btn-primary btn-send" @click="taxSelected" >+ pajak</a>
                                                                </div>
                                                            </div>
                                                            <div class="col-sm-4">
                                                                <a href="javascript:;" @click="addPayment" class="btn btn-dark btn-preview" data-bs-toggle="modal" data-bs-target="#modalPayment">Pembayaran</a>
                                                            </div> -->
                                                            <div class="col-sm-4">
                                                                <a href="javascript:;" @click="openModal()" class="btn btn-success btn-download txn-payment-btn">PAYMENT</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="modal fade" id="modalPayment" tabindex="-1" role="dialog" aria-labelledby="modalPayment" aria-hidden="true">
                                                <div class="modal-dialog modal-dialog-centered" role="document">
                                                    <div class="modal-content">
                                                        <div class="modal-header">
                                                            <h5 class="modal-title" id="modalPayment">Vertically Aligned</h5>
                                                            <button type="button" data-dismiss="modal" data-bs-dismiss="modal" aria-label="Close" class="btn-close"></button>
                                                        </div>
                                                        <div class="modal-body">
                                                            <h4 class="modal-heading mb-4 mt-2">Aligned Center</h4>
                                                            <multiselect 
                                                                v-model="paramsacc" 
                                                                :options="pembelian.accs" 
                                                                :searchable="true"
                                                                track-by="name"
                                                                label="name"
                                                                open-direction="top"
                                                                placeholder="Choose..." 
                                                                selected-label="" 
                                                                select-label="" >
                                                            </multiselect>
                                                        </div>
                                                        <div class="modal-footer">
                                                            <button type="button" class="btn" data-dismiss="modal" data-bs-dismiss="modal"><i class="flaticon-cancel-12"></i> Discard</button>
                                                            <button type="button" class="btn btn-primary">Save</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="col-md-6">
                                                <div class="totals-row">
                                                    <div class="invoice-totals-row invoice-summary-subtotal">
                                                        <div class="invoice-summary-label">Sub Total</div>
                                                         <div class="invoice-summary-label"></div>
                                                        <div class="invoice-summary-value">
                                                            <div class="subtotal-amount"><span class="currency"></span><span class="amount">{{new Intl.NumberFormat().format(subtotal)}}</span></div>
                                                        </div>
                                                    </div>
                                                    <div class="invoice-totals-row invoice-summary-total">
                                                         <div class="invoice-summary-label">Disc</div>
                                                        <input type="text" v-model="params.disc" class="form-control form-control-sm" >%
                                                        <div class="invoice-summary-value">
                                                            <div class="total-amount"><span class="currency"></span><span>{{ new Intl.NumberFormat().format(Math.floor(subtotal * disc / 100)) }}</span></div>
                                                        </div>
                                                    </div>
                                                    <div v-show="divpajak">
                                                        <div class="invoice-totals-row invoice-summary-tax">
                                                            <div class="invoice-summary-label">Pajak</div>
                                                            <div class="invoice-summary-value">
                                                                <div class="tax-amount"><span class="currency"></span>
                                                                    <span>{{ new Intl.NumberFormat().format(Math.floor((subtotal - (subtotal * disc / 100)) * pembelian.pajak/100)) }}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="invoice-totals-row invoice-summary-balance-due">
                                                        <div >Total</div>
                                                        <div class="invoice-summary-value">
                                                            <div class="balance-due-amount">
                                                                <span>{{ new Intl.NumberFormat().format(Math.floor(total)) }}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <Modal 
                                        v-model:visible="isVisible" 
                                        :draggable="true" 
                                        :title="'PEMBAYARAN NOTA'"
                                        :showCancelButton="false" 
                                        :cancelButton="{text: 'cancel', onclick: () => {isVisible = false}, loading: false}"
                                        :okButton="{text: 'SAVE', onclick: () => {simpanPembelian()}, loading: false}"
                                        width="94%">

                                            <div class="col-md-12">
                                                <div class="totals-row">
                                                    <div class="invoice-totals-row ">
                                                        <div style="font-size: 20px;">
                                                            <div v-if="params.term === '0'">Cash</div>
                                                            <div v-else-if="params.term === '1'">Kredit</div>
                                                        </div>
                                                        <!-- <div class="invoice-summary-label"></div> -->
                                                        <div class="invoice-summary-value">
                                                            <div class="balance-due-amount">
                                                                <span style="font-size: 30px;">{{ new Intl.NumberFormat().format(Math.floor(total)) }}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-12" v-if="params.term === '0'">
                                                <div class="totals-row">
                                                    <div class="invoice-totals-row ">
                                                        <div style="font-size: 20px;">Method</div>
                                                        <!-- <div class="invoice-summary-label"></div> -->
                                                        <div class="invoice-summary-value">
                                                            <div class="balance-due-amount">
                                                                <select v-model="paramsbayar.metodeBayar" class="form-select form-select-sm" >
                                                                    <option value="cash" selected>Cash</option>
                                                                    <option value="credit_card">Credit Card</option>
                                                                    <option value="bank_transfer">Bank Transfer</option>
                                                                    <option value="ewallet">E-Wallet</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                    </Modal>


                                    <div class="invoice-detail-note">
                                        <div class="row">
                                            <div class="col-md-12 align-self-center">
                                                <div class="form-group row invoice-note">
                                                    <label for="invoice-detail-notes" class="col-sm-12 col-form-label col-form-label-sm">Notes:</label>
                                                    <div class="col-sm-12">
                                                        <textarea
                                                            v-model="params.notes"
                                                            rows="3"
                                                            id="invoice-detail-notes"
                                                            class="form-control"
                                                            placeholder='Notes - For example, "Thank you for doing business with us"'
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.txn-page {
    --txn-primary: #4361ee;
    --txn-border: #e8edf5;
}

.txn-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 14px;
    padding: 18px 20px;
    border: 1px solid #dde7f6;
    border-radius: 14px;
    background: linear-gradient(135deg, #fbfdff 0%, #eef4ff 100%);
}

.txn-page-header h4 {
    margin: 2px 0 3px;
    color: #202938;
    font-size: 20px;
    font-weight: 700;
}

.txn-page-header p {
    margin: 0;
    color: #7a8599;
    font-size: 12px;
}

.txn-eyebrow {
    color: var(--txn-primary);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.txn-header-stats {
    display: flex;
    gap: 10px;
}

.txn-header-stats div {
    min-width: 125px;
    padding: 10px 12px;
    border: 1px solid #edf0f7;
    border-radius: 10px;
    background: #fff;
}

.txn-header-stats span,
.txn-header-stats strong {
    display: block;
}

.txn-header-stats span {
    color: #8b95a5;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
}

.txn-header-stats strong {
    margin-top: 3px;
    color: #4361ee;
    font-size: 16px;
}

.txn-block {
    background: #ffffff;
    border: 1px solid #e8edf5;
    border-radius: 12px;
    padding: 14px 14px 10px;
    margin-bottom: 14px;
}

.txn-entry-area {
    background: #f9fbff;
    border: 1px solid #edf2fa;
    border-radius: 10px;
    padding: 10px;
}

.txn-entry-row .form-group {
    margin-bottom: 0;
}

.txn-entry-row label {
    font-size: 12px;
    font-weight: 600;
    color: #495057;
    margin-bottom: 4px;
}

.txn-table-wrap {
    border: 1px solid #edf1f7;
    border-radius: 10px;
    overflow-x: auto;
}

.txn-table-wrap :deep(table) {
    margin-bottom: 0;
}

.txn-table-wrap :deep(thead th) {
    background: #f6f9ff;
}

.txn-summary-panel {
    background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);
}

.product-autocomplete {
    position: relative;
}

.product-dropdown {
    position: absolute;
    z-index: 1050;
    top: calc(100% + 4px);
    left: 0;
    width: 100%;
    max-height: 280px;
    overflow-y: auto;
    border: 1px solid #dfe5ef;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 10px 24px rgba(31, 45, 61, 0.14);
}

.product-option {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 9px 10px;
    border: 0;
    border-bottom: 1px solid #f0f2f6;
    color: #30394a;
    background: #fff;
    text-align: left;
}

.product-option:hover,
.product-option-active,
.product-option:focus {
    background: #f5f8ff;
}

.product-option span {
    min-width: 0;
    overflow: hidden;
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.product-option small {
    flex: 0 0 auto;
    color: #8791a2;
    font-size: 11px;
}

.product-empty {
    padding: 12px 10px;
    color: #8791a2;
    font-size: 12px;
    text-align: center;
}

.txn-page :deep(.invoice-detail-body) {
    border-radius: 14px;
}

.txn-page :deep(.invoice-address-company-fields),
.txn-page :deep(.invoice-address-client-fields) {
    padding: 4px 2px;
}

.txn-page :deep(.invoice-address-company-fields .form-group),
.txn-page :deep(.invoice-address-client-fields .form-group) {
    margin-bottom: 8px;
}

.txn-page :deep(.invoice-address-company-fields .col-form-label),
.txn-page :deep(.invoice-address-client-fields .col-form-label) {
    color: #667085;
    font-weight: 700;
}

.txn-page :deep(.multiselect) {
    min-height: 34px;
    border-radius: 8px;
}

.txn-page :deep(.multiselect__tags) {
    min-height: 34px;
    padding: 7px 40px 7px 10px;
    border: 1px solid #bfc9d4;
    border-radius: 8px;
}

.txn-page :deep(.multiselect__single) {
    margin-bottom: 0;
    font-size: 13px;
}

.txn-table-wrap :deep(thead th) {
    border-bottom: 1px solid #e8edf5;
    color: #667085;
    background: #f6f9ff;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.02em;
}

.txn-table-wrap :deep(tbody td) {
    border-color: #edf0f5;
    vertical-align: middle;
}

.txn-table-wrap :deep(tbody tr:hover) {
    background: #fafcff;
}

.txn-summary-panel :deep(.invoice-totals-row) {
    min-height: 38px;
}

.txn-summary-panel :deep(.invoice-summary-balance-due) {
    margin-top: 8px;
    padding: 10px 12px;
    border-radius: 9px;
    color: #fff;
    background: #4361ee;
}

@media (max-width: 992px) {
    .txn-entry-area {
        padding: 10px 8px;
    }

    .txn-block {
        padding: 12px 10px 8px;
    }
}

@media (max-width: 767px) {
    .txn-page.layout-px-spacing {
        width: 100%;
        max-width: 100%;
        overflow-x: hidden;
        padding-right: 8px;
        padding-left: 8px;
    }

    .txn-page :deep(.row.invoice),
    .txn-page :deep(.row.layout-top-spacing),
    .txn-page :deep(.doc-container),
    .txn-page :deep(.invoice-content),
    .txn-page :deep(.invoice-detail-body) {
        width: 100%;
        max-width: 100%;
        margin-right: 0;
        margin-left: 0;
        box-sizing: border-box;
    }

    .txn-page :deep(.invoice-detail-body) {
        padding: 12px 0 20px;
    }

    .txn-page :deep(.invoice-detail-header),
    .txn-page :deep(.invoice-detail-items),
    .txn-page :deep(.invoice-detail-total),
    .txn-page :deep(.invoice-detail-note) {
        padding-right: 12px;
        padding-left: 12px;
    }

    .txn-page-header {
        width: 100%;
        box-sizing: border-box;
        align-items: flex-start;
        flex-direction: column;
        padding: 14px;
    }

    .txn-page-header p {
        line-height: 1.5;
    }

    .txn-header-stats {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }

    .txn-header-stats div {
        min-width: 0;
        width: 100%;
        padding: 9px 10px;
    }

    .txn-header-stats strong {
        font-size: 14px;
        overflow-wrap: anywhere;
    }

    .txn-page :deep(.invoice-address-company),
    .txn-page :deep(.invoice-address-client),
    .txn-page :deep(.invoice-detail-total .col-md-6) {
        width: 100%;
        max-width: 100%;
        flex: 0 0 100%;
    }

    .txn-page :deep(.invoice-address-company-fields .form-group),
    .txn-page :deep(.invoice-address-client-fields .form-group) {
        display: flex;
        flex-direction: column;
        margin-left: 0;
        margin-right: 0;
    }

    .txn-page :deep(.invoice-address-company-fields .col-form-label),
    .txn-page :deep(.invoice-address-client-fields .col-form-label) {
        width: 100%;
        max-width: 100%;
        margin-bottom: 4px;
        padding-left: 0;
    }

    .txn-page :deep(.invoice-address-company-fields .col-sm-9),
    .txn-page :deep(.invoice-address-client-fields .col-sm-9) {
        width: 100%;
        max-width: 100%;
        padding-left: 0;
        padding-right: 0;
    }

    .txn-mobile-stack .col-sm-1,
    .txn-mobile-stack .col-sm-2,
    .txn-mobile-stack .col-sm-3,
    .txn-mobile-stack .col-sm-4,
    .txn-mobile-stack .col-sm-6,
    .txn-mobile-stack .col-xs-2 {
        flex: 0 0 100%;
        max-width: 100%;
    }

    .txn-mobile-stack .form-control,
    .txn-mobile-stack :deep(.multiselect),
    .txn-mobile-stack .product-autocomplete,
    .txn-mobile-stack .btn {
        min-height: 38px;
        width: 100%;
    }

    .txn-mobile-stack {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }

    .txn-mobile-stack > .form-group {
        width: 100%;
        max-width: 100%;
        flex: 0 0 100%;
    }

    .txn-mobile-stack > .form-group:first-child {
        grid-column: 1 / -1;
    }

    .txn-mobile-stack > .form-group:last-child {
        grid-column: 1 / -1;
    }

    .txn-mobile-stack > .form-group label {
        white-space: nowrap;
    }

    .product-dropdown {
        position: absolute;
        max-height: 220px;
    }

    .txn-table-wrap {
        margin-right: -10px;
        margin-left: -10px;
        border-radius: 0;
    }

    .txn-table-wrap :deep(table) {
        min-width: 720px;
    }

    .txn-summary-panel :deep(.invoice-totals-row) {
        font-size: 13px;
    }

    .txn-summary-panel :deep(.invoice-summary-balance-due) {
        margin-bottom: 8px;
    }

    .txn-payment-btn {
        width: 100%;
    }
}
</style>

<script setup>
    // import { onMounted, ref } from 'vue';
    import '@/assets/sass/apps/invoice-add.scss';

    //flatpickr
    import flatPickr from 'vue-flatpickr-component';
    import 'flatpickr/dist/flatpickr.css';
    import '@/assets/sass/forms/custom-flatpickr.css';

    import Multiselect from '@suadelabs/vue3-multiselect';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

    import moment from "moment";
    import { Modal } from 'usemodal-vue3';

    import { computed, ref, onMounted, watch } from 'vue';
    import { useStore } from 'vuex';
    import { useRouter, useRoute } from 'vue-router'

    import { useMeta } from '@/composables/use-meta';
    useMeta({ title: 'Pembelian' });

    const store = useStore();
    const router = useRouter();
    const route = useRoute();

    const items = ref([]);
    const brg = ref([]);
    const barcode = ref('');
    const nopembelian = ref([]);
    const qty = ref(1);
    const Inputqty = ref(null);
    const InputHarga = ref(null);
    const tot = ref();
    const subtotal = ref();
    const total = ref();
    const disc = ref(0);
    const tax = ref();
    const selected_file = ref(null);
    const payment = ref([]);
    const params = ref({
        noNota: nopembelian,
        tglNota: moment().format("YYYY-MM-DD"),
        term: '0',
        jthTempo: moment().format("YYYY-MM-DD"),
        notes: '',
        subtotal: subtotal,
        tax: 11,
        disc: disc,
        total: total,
    });
    const paramssupplier = ref({
        kdSupplier: '',
        nmSupplier: '',
        almtSupplier: '',
        tlpSupplier: '',

    });
    const paramsacc = ref({
        noAcc: '',
        nmAcc: '',
        nilai: '',
        // tlpSupplier: '',

    });
    const paramsbayar = ref({
        noBayar: null,
        tglBayar: params.value.jthTempo,
        jmlBayar: total,
        metodeBayar: 'cash',
    });

    const isVisible = ref(false);

    const cartItems = ref([])
    const divpajak = ref(false)
    const productSearch = ref('');
    const showProductList = ref(false);
    const activeProductIndex = ref(-1);
    const filteredProductOptions = computed(() => {
        const products = pembelian.value.barangs || [];
        const search = String(productSearch.value || '').trim().toLowerCase();
        if (!search) return products.slice(0, 20);
        return products.filter((item) => {
            const name = String(item.nmPersediaan || item.nmBarang || '').toLowerCase();
            const code = String(item.kdPersediaan || item.kdBarang || '').toLowerCase();
            const barcode = String(item.barCode || item.barcode || '').toLowerCase();
            return name.includes(search) || code.includes(search) || barcode.includes(search);
        }).slice(0, 20);
    });

    const productLabel = (item) => {
        if (!item) return '';
        const name = item.nmPersediaan || item.nmBarang || item.namaBarang || item.kdPersediaan || item.kdBarang || '';
        const barcode = item.barCode || item.barcode || '';
        return barcode ? `${name} - ${barcode}` : name;
    };

    const selectProduct = (item) => {
        if (!item) return;
        brg.value = item;
        productSearch.value = productLabel(item);
        showProductList.value = false;
        activeProductIndex.value = -1;
        focusInput();
    };

    const closeProductList = () => {
        setTimeout(() => {
            showProductList.value = false;
        }, 150);
    };

    const onProductSearch = () => {
        showProductList.value = true;
        activeProductIndex.value = -1;
    };

    const moveProductSelection = (direction) => {
        const count = filteredProductOptions.value.length;
        if (!count) {
            activeProductIndex.value = -1;
            return;
        }
        showProductList.value = true;
        if (activeProductIndex.value < 0) {
            activeProductIndex.value = direction > 0 ? 0 : count - 1;
            return;
        }
        activeProductIndex.value = (activeProductIndex.value + direction + count) % count;
    };

    const handleProductEnter = () => {
        const search = String(productSearch.value || '').trim();
        if (!search) return;
        let found = null;
        if (activeProductIndex.value >= 0) {
            found = filteredProductOptions.value[activeProductIndex.value] || null;
        }
        found = found || pembelian.value.barangs.find((item) =>
            String(item.barCode || '').trim().toLowerCase() === search.toLowerCase()
            || String(item.kdPersediaan || '').trim().toLowerCase() === search.toLowerCase()
        ) || filteredProductOptions.value[0];
        if (found) {
            selectProduct(found);
        }
    };
    // const currency_list = ref([]);

    const pembelian = computed(() => {
        const barangs = store.getters.StatePersediaan;
        const suppliers = store.getters.StateSupplier;
        const accs = store.getters.StateAcc;
        nopembelian.value = store.getters.NoPembelian;
        const pajak = store.state.pajak;
        tot.value = brg.value.lastPrice * qty.value;
        // console.log(suppliers)
        return { barangs, pajak, suppliers, nopembelian, accs, tot }
    });
    
    const moveToQty = () => {
        setTimeout(() => {
            Inputqty.value?.focus();
            Inputqty.value?.select();
        }, 0);
    };
    const focusInput = () => {
        setTimeout(() => {
            console.log('Input focused after timeout');
            InputHarga.value?.focus();
        }, 0);
        
    };

    const openModal = () => {
        getNoPembayaran()
        // Logic to open the modal
        console.log('Modal opened');
        isVisible.value = true;
        
    };

    const toast = window.Swal.mixin({
        toast: true,
        position: 'top-center',
        showConfirmButton: false,
        timer: 3000,
        padding: '2em',
    });

    const showToast = (icon, title) => {
        toast.fire({
            icon,
            title,
            padding: '2em',
        });
    };


    const getBarang=() => {
        store.dispatch('GetPersediaan')
    }
    const getSupplier=() => {
        store.dispatch('GetSupplier')
    }
    const getNoPembelian = async () => {
        await store.dispatch('GetNoPembelian').then(() => {
            nopembelian.value = store.getters.NoPembelian;
        });

    }
    const getNoPembayaran = async () => {
        await store.dispatch('GetNoBayarPembelian').then(() => {
            paramsbayar.value.noBayar = store.getters.NoBayarPembelian;
        });
    };
    // const getAcc=() => {
    //     store.dispatch('GetAcc')
    // }


    const getTotal=() =>{
        const pajak = store.state.pajak;
        const temptotal = subtotal.value - (subtotal.value * disc.value / 100)
        total.value = (subtotal.value - (subtotal.value * disc.value / 100))
        tax.value = temptotal * pajak /100
        
        console.log('total tanpa pajak :'+tax.value)
        // return { tot }
    }
    const getTotalWtax=() =>{
        const pajak = store.state.pajak;
        const temptotal = subtotal.value - (subtotal.value * disc.value / 100)
        tax.value = temptotal * pajak /100
        total.value = (subtotal.value - (subtotal.value * disc.value / 100)) + tax.value
        
        
        // console.log('total dengan pajak:'+tax.value)
        // return { tot }
    }

    function taxSelected() {
        const pajak = store.state.pajak;
        const temptotal = subtotal.value - (subtotal.value * disc.value / 100)
        // const temppajak = temptotal * pajak /100
        
        tax.value = temptotal * pajak /100
        total.value = total.value + tax.value
        // total.value = (subtotal.value - (subtotal.value * disc.value / 100)) + tax.value
        divpajak.value = true
        // console.log(tax.value)
        getTotalWtax()
        // console.log('total : '+ temptotal + 'pajak :'+temppajak)
    }

    function taxRemove() {
        const pajak = store.state.pajak;
        const temptotal = subtotal.value - (subtotal.value * disc.value / 100)
        // const temppajak = total.value * pajak /100
        
        tax.value = temptotal * pajak /100
        total.value = total.value - tax.value
        // total.value = (subtotal.value - (subtotal.value * disc.value / 100)) + tax.value
        divpajak.value = false
        // console.log(tax.value)
        getTotal()
        // console.log('total : '+ temptotal + 'pajak :'+temppajak)
    }

    const simpanPembelian=() => {
        const header =params.value
        const headers =paramssupplier.value
        const bayar = paramsbayar.value
        const headerfull = Object.assign(header, headers)
        const detail = cartItems.value.map((item) => ({
            ...item,
            serial_numbers: item.serial_enabled ? (item.serial_text || '').split(/\r?\n/).map((value) => value.trim()).filter(Boolean) : undefined,
        }));
        store.dispatch('CreatePembelian', [headerfull,detail,bayar] )
        .then(() => {
            // console.log('berhasil')
            getCart();
            getNoPembelian();
            isVisible.value = false;
        })
        .catch(() => {
            // console.log('gagal')
            return
        })
            
    }

    onMounted(() => {
        //set default data
        items.value.push({ id: 1, title: '', description: '', rate: 0, quantity: 0, amount: 100, is_tax: false });

        let dt = new Date();
        params.value.invoice_date = JSON.parse(JSON.stringify(dt));
        dt.setDate(dt.getDate() + 5);
        params.value.due_date = dt;

        // console.log(paramssupplier.value)
        // Inputqty.value?.focus();
        getBarang();
        // getAcc();
        getSupplier();
        getCart();
        getNoPembelian();
        window.history.pushState(null, '', window.location.href);
        window.addEventListener('popstate', function (event) {
            window.history.pushState(null, '', window.location.href);
        });
    });

    const reset_form = () => {
        qty.value = 1;
        barcode.value = '';
        productSearch.value = '';
        showProductList.value = false;
        brg.value = [];
        // items.value.push({ id: 1, title: '', description: '', rate: 0, quantity: 0, amount: 100, is_tax: false });

        // let dt = new Date();
        // params.value.invoice_date = JSON.parse(JSON.stringify(dt));
        // dt.setDate(dt.getDate() + 5);
        // params.value.due_date = dt;
    }

    const change_file = (event) => {
        selected_file.value = URL.createObjectURL(event.target.files[0]);
    };

    // const add_item = () => {
    //     let max_id = 0;
    //     if (items.value && items.value.length) {
    //         max_id = items.value.reduce((max, character) => (character.id > max ? character.id : max), items.value[0].id);
    //     }
    //     items.value.push({ id: max_id + 1, title: '', description: '', rate: 0, quantity: 0, amount: 0, is_tax: false });
    // };

    const remove_item = (item) => {
        items.value = items.value.filter((d) => d.id != item.id);
    };

    function addToCart(brg) {
        store.dispatch('CheckBarangExist', {kdBarang: brg.kdPersediaan})
            .then((response) => {
                console.log(response.data);
                if (!response.data.exist === true && brg.lastPrice == null) {
                    showToast('error', 'Barang tidak ditemukan di database');
                    return;
                }
                // Proceed with adding to cart if exists
                if (localStorage.getItem('cartItemsP') === null) {
                    cartItems.value = [];
                } else {
                    cartItems.value = JSON.parse(localStorage.getItem('cartItemsP'));
                }
                const oldItems = JSON.parse(localStorage.getItem('cartItemsP')) || [];
                const existingItem = oldItems.find(({ kdBarang }) => kdBarang === brg.kdPersediaan);
                if (existingItem) {
                    const objIndex = cartItems.value.findIndex((e => e.kdBarang === brg.kdPersediaan));
                    const oldName = cartItems.value[objIndex].nmBarang;
                    const oldQty = cartItems.value[objIndex].qty;
                    const oldTotal = cartItems.value[objIndex].total;
                    const newQty = parseInt(oldQty) + parseInt(qty.value);
                    const newTotal = parseInt(oldTotal) + parseInt(qty.value * brg.lastPrice);
                    cartItems.value[objIndex].qty = parseInt(newQty);
                    cartItems.value[objIndex].total = parseInt(newTotal);
                    localStorage.setItem('cartItemsP', JSON.stringify(cartItems.value));
                    getCart();
                    reset_form();
                    showToast('success', oldName + ' Quantity Update');
                } else {
                    cartItems.value.push({
                        kdBarang: brg.kdPersediaan,
                        nmBarang: brg.nmPersediaan,
                        serial_enabled: brg.serial_enabled,
                        serial_text: '',
                        accid_persediaan: brg.accid_persediaan,
                        hrgPokok: brg.lastPrice,
                        qty: qty.value,
                        satuan: brg.satuanPersediaan,
                        total: qty.value * brg.lastPrice
                    });
                    localStorage.setItem('cartItemsP', JSON.stringify(cartItems.value));
                    getCart();
                    reset_form();
                    showToast('success', brg.nmPersediaan + ' berhasil disimpan');
                }
            })
            .catch(() => {
                showToast('error', 'Terjadi kesalahan saat memeriksa barang');
            });
        
    }

    function addToCartB(barcode) {

        store.dispatch('CheckBarangExist', {kdBarang: barcode})
            .then((response) => {
                // console.log(response.data);
               const brga = response.data.data;
                    // Set the multiselect value to the found item by kdPersediaan
                const found = pembelian.value.barangs.find(item => item.kdPersediaan === brga.kdBarang);
                if (found) {
                    // Set brg multiselect value to the found item
                    brg.value = found;
                    focusInput()
                }
             
                if (!response.data.exist === true) {
                    showToast('error', 'Barang tidak ditemukan di database');
                    return;
                }
                // Proceed with adding to cart if exists
                
            })
            .catch(() => {
                showToast('error', 'Terjadi kesalahan saat memeriksa barang');
            });
        
    }
    function removeItem(id) {
        // alert(id)
        const arrayFromStroage = JSON.parse(localStorage.getItem('cartItemsP'));
        const filtered = arrayFromStroage.filter(arrayFromStroage => arrayFromStroage.kdBarang !== id);
        localStorage.setItem('cartItemsP', JSON.stringify(filtered));
        // cartItems.value.splice(index, 1)
        // this.isicart = Object.keys(JSON.parse(localStorage.getItem('cartItemsP'))).length;
        getCart();
        // console.log(filtered)
        // alert(filtered.nmBarang)
    }

    function saveSerialText(item) {
        const saved = JSON.parse(localStorage.getItem('cartItemsP')) || [];
        const row = saved.find((entry) => entry.kdBarang === item.kdBarang);
        if (row) {
            row.serial_text = item.serial_text;
            localStorage.setItem('cartItemsP', JSON.stringify(saved));
        }
    }
    // function updateItem(barcode, index) {
    //     const cartItems = JSON.parse(localStorage.getItem('cartItemsP'));
    //     const objIndex = cartItems.findIndex((e => e.barcode === barcode));
    //     const newQty = parseInt(this.crt[index].qty) ;
    //     cartItems[objIndex].qty = parseInt(newQty);
    //     localStorage.setItem('cartItemsP',JSON.stringify(cartItems));
    //     //alert('Quantity Update')
    //     this.getCart();
    //     this.isicart = Object.keys(JSON.parse(localStorage.getItem('cartItemsP'))).length;
    // }

    function getCart() {
        // subtotal.value = []
        if (localStorage.getItem('cartItemsP')===null){
            localStorage.setItem('cartItemsP', '[]');
            cartItems.value = [];
            subtotal.value = 0
        }else if(localStorage.getItem('cartItemsP')==='[]'){
            localStorage.setItem('cartItemsP', '[]');
            cartItems.value = [];
            subtotal.value = 0
            total.value = 0
        }else{
            const savedCart = JSON.parse(localStorage.getItem('cartItemsP'));
            cartItems.value = Array.isArray(savedCart) ? savedCart : [];
            getSubtotal();
            getTotal();
            
    // this.isicart = JSON.parse(localStorage.getItem('cartItemsP')).length;
        }

    }

    function updateItemQty (barcode, qty) {
        const cartItems = JSON.parse(localStorage.getItem('cartItemsP'));
        const objIndex = cartItems.findIndex((e => e.kdBarang === barcode));
        const newQty = parseInt(qty) ;
        cartItems[objIndex].qty = parseInt(newQty);
        cartItems[objIndex].total = parseInt(newQty * cartItems[objIndex].hrgPokok);
        localStorage.setItem('cartItemsP',JSON.stringify(cartItems));
        //alert('Quantity Update')
        getCart();
        getTotal();
        // this.isicart = Object.keys(JSON.parse(localStorage.getItem('cartItemsP'))).length;
    }

    const addPayment = () => {
        payment.value = localStorage.setItem('payment', '[]');
        // alert('add payment')
    };

    function getSubtotal(){
        const allItems = JSON.parse(localStorage.getItem('cartItemsP')) || [];
        let sum = 0;
        subtotal.value = 0
        for(let i = 0; i < allItems.length; i++){
        sum += (parseFloat(allItems[i].total));
        }
        subtotal.value = sum
        // console.log(subtotal.value)
        // return sum;
    }
    function onlyNumber ($event) {
        //console.log($event.keyCode); //keyCodes value
        let keyCode = ($event.keyCode ? $event.keyCode : $event.which);
        if ((keyCode < 48 || keyCode > 57) && keyCode !== 46) { // 46 is dot
            $event.preventDefault();
        }   
    }
</script>
