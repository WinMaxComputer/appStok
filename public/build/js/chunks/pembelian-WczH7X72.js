import { o as __toESM } from "./rolldown-runtime-D1cXj70v.js";
import { B as openBlock, E as createVNode, L as onMounted, Nt as toDisplayString, Ot as normalizeClass, Q as withDirectives, S as createElementBlock, T as createTextVNode, W as renderList, Z as withCtx, a as init_runtime_dom_esm_bundler, b as createBlock, d as vModelText, f as vShow, g as Teleport, h as Fragment, ht as init_shared_esm_bundler, it as ref, j as init_runtime_core_esm_bundler, m as withModifiers, p as withKeys, st as unref, t as useMeta, tt as init_reactivity_esm_bundler, u as vModelSelect, v as computed, w as createStaticVNode, x as createCommentVNode, y as createBaseVNode } from "./use-meta-DFhji9Q7.js";
import { a as useRoute, c as useStore, l as _plugin_vue_export_helper_default, o as useRouter } from "../../assets/main-DACvKRcb.js";
import { t as D } from "./usemodal-vue3-BKFWmQbW.js";
import { t as hooks } from "./moment-DHGdmE-4.js";
import { t as require_vue_flatpickr_min } from "./custom-flatpickr-D2kvrASu.js";
/* empty css                     */
import { t as require_vue3_multiselect_umd_min } from "./vue3-multiselect-DoolSC5v.js";
//#region resources/js/src/views/transaksi/pembelian.vue?vue&type=style&index=0&scoped=4bacc3be&lang.css
var import_vue_flatpickr_min = /* @__PURE__ */ __toESM(require_vue_flatpickr_min());
var import_vue3_multiselect_umd_min = /* @__PURE__ */ __toESM(require_vue3_multiselect_umd_min());
//#endregion
//#region resources/js/src/views/transaksi/pembelian.vue
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { class: "layout-px-spacing apps-invoice-add txn-page txn-purchase" };
var _hoisted_2 = { class: "row invoice layout-top-spacing layout-spacing" };
var _hoisted_3 = { class: "col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12" };
var _hoisted_4 = { class: "doc-container" };
var _hoisted_5 = { class: "row" };
var _hoisted_6 = { class: "col-xl-12" };
var _hoisted_7 = { class: "invoice-content" };
var _hoisted_8 = { class: "invoice-detail-body" };
var _hoisted_9 = { class: "txn-page-header" };
var _hoisted_10 = { class: "txn-header-stats" };
var _hoisted_11 = { class: "invoice-detail-header txn-block" };
var _hoisted_12 = { class: "row justify-content-between" };
var _hoisted_13 = { class: "col-xl-5 invoice-address-company" };
var _hoisted_14 = { class: "invoice-address-company-fields" };
var _hoisted_15 = { class: "form-group row" };
var _hoisted_16 = { class: "col-sm-9" };
var _hoisted_17 = { class: "form-group row" };
var _hoisted_18 = { class: "col-sm-9" };
var _hoisted_19 = { class: "form-group row" };
var _hoisted_20 = { class: "col-sm-9" };
var _hoisted_21 = { class: "form-group row" };
var _hoisted_22 = { class: "col-sm-9" };
var _hoisted_23 = { class: "col-xl-5 invoice-address-client" };
var _hoisted_24 = { class: "invoice-address-client-fields" };
var _hoisted_25 = { class: "form-group row" };
var _hoisted_26 = { class: "col-sm-9" };
var _hoisted_27 = { class: "form-group row" };
var _hoisted_28 = { class: "col-sm-9" };
var _hoisted_29 = { class: "form-group row" };
var _hoisted_30 = { class: "col-sm-9" };
var _hoisted_31 = { class: "invoice-detail-items txn-block" };
var _hoisted_32 = { class: "row g-2 align-items-end txn-entry-row txn-mobile-stack txn-entry-area" };
var _hoisted_33 = { class: "form-group col-md-4" };
var _hoisted_34 = ["onKeydown"];
var _hoisted_35 = {
	key: 0,
	class: "product-dropdown"
};
var _hoisted_36 = ["onMousedown", "onMouseenter"];
var _hoisted_37 = {
	key: 0,
	class: "product-empty"
};
var _hoisted_38 = { class: "form-group col-md-2" };
var _hoisted_39 = { class: "form-group col-md-1" };
var _hoisted_40 = { class: "form-group col-md-2" };
var _hoisted_41 = { class: "form-group col-md-2" };
var _hoisted_42 = { class: "form-group col-sm-1 d-grid" };
var _hoisted_43 = { class: "invoice-detail-items txn-block" };
var _hoisted_44 = { class: "inv--product-table-section" };
var _hoisted_45 = { class: "table-responsive txn-table-wrap" };
var _hoisted_46 = { class: "table table-hover table-bordered item-table" };
var _hoisted_47 = { class: "description" };
var _hoisted_48 = ["onUpdate:modelValue", "onInput"];
var _hoisted_49 = { class: "rate" };
var _hoisted_50 = { class: "description" };
var _hoisted_51 = ["onUpdate:modelValue", "onKeyup"];
var _hoisted_52 = { class: "qty" };
var _hoisted_53 = { class: "amount" };
var _hoisted_54 = { class: "tax" };
var _hoisted_55 = ["onClick"];
var _hoisted_56 = { class: "invoice-detail-total txn-block txn-summary-panel" };
var _hoisted_57 = { class: "row" };
var _hoisted_58 = { class: "col-md-6" };
var _hoisted_59 = { class: "invoice-actions-btn" };
var _hoisted_60 = { class: "invoice-action-btn" };
var _hoisted_61 = { class: "row" };
var _hoisted_62 = { class: "col-sm-4" };
var _hoisted_63 = {
	class: "modal fade",
	id: "modalPayment",
	tabindex: "-1",
	role: "dialog",
	"aria-labelledby": "modalPayment",
	"aria-hidden": "true"
};
var _hoisted_64 = {
	class: "modal-dialog modal-dialog-centered",
	role: "document"
};
var _hoisted_65 = { class: "modal-content" };
var _hoisted_66 = { class: "modal-body" };
var _hoisted_67 = { class: "col-md-6" };
var _hoisted_68 = { class: "totals-row" };
var _hoisted_69 = { class: "invoice-totals-row invoice-summary-subtotal" };
var _hoisted_70 = { class: "invoice-summary-value" };
var _hoisted_71 = { class: "subtotal-amount" };
var _hoisted_72 = { class: "amount" };
var _hoisted_73 = { class: "invoice-totals-row invoice-summary-total" };
var _hoisted_74 = { class: "invoice-summary-value" };
var _hoisted_75 = { class: "total-amount" };
var _hoisted_76 = { class: "invoice-totals-row invoice-summary-tax" };
var _hoisted_77 = { class: "invoice-summary-value" };
var _hoisted_78 = { class: "tax-amount" };
var _hoisted_79 = { class: "invoice-totals-row invoice-summary-balance-due" };
var _hoisted_80 = { class: "invoice-summary-value" };
var _hoisted_81 = { class: "balance-due-amount" };
var _hoisted_82 = { class: "col-md-12" };
var _hoisted_83 = { class: "totals-row" };
var _hoisted_84 = { class: "invoice-totals-row" };
var _hoisted_85 = { style: { "font-size": "20px" } };
var _hoisted_86 = { key: 0 };
var _hoisted_87 = { key: 1 };
var _hoisted_88 = { class: "invoice-summary-value" };
var _hoisted_89 = { class: "balance-due-amount" };
var _hoisted_90 = { style: { "font-size": "30px" } };
var _hoisted_91 = {
	key: 0,
	class: "col-md-12"
};
var _hoisted_92 = { class: "totals-row" };
var _hoisted_93 = { class: "invoice-totals-row" };
var _hoisted_94 = { class: "invoice-summary-value" };
var _hoisted_95 = { class: "balance-due-amount" };
var _hoisted_96 = { class: "invoice-detail-note" };
var _hoisted_97 = { class: "row" };
var _hoisted_98 = { class: "col-md-12 align-self-center" };
var _hoisted_99 = { class: "form-group row invoice-note" };
var _hoisted_100 = { class: "col-sm-12" };
var pembelian_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "pembelian",
	setup(__props) {
		useMeta({ title: "Pembelian" });
		const store = useStore();
		useRouter();
		useRoute();
		const items = ref([]);
		const brg = ref([]);
		const barcode = ref("");
		const nopembelian = ref([]);
		const qty = ref(1);
		const Inputqty = ref(null);
		const InputHarga = ref(null);
		const tot = ref();
		const subtotal = ref();
		const total = ref();
		const disc = ref(0);
		const tax = ref();
		ref(null);
		ref([]);
		const params = ref({
			noNota: nopembelian,
			tglNota: hooks().format("YYYY-MM-DD"),
			term: "0",
			jthTempo: hooks().format("YYYY-MM-DD"),
			notes: "",
			subtotal,
			tax: 11,
			disc,
			total
		});
		const paramssupplier = ref({
			kdSupplier: "",
			nmSupplier: "",
			almtSupplier: "",
			tlpSupplier: ""
		});
		const paramsacc = ref({
			noAcc: "",
			nmAcc: "",
			nilai: ""
		});
		const paramsbayar = ref({
			noBayar: null,
			tglBayar: params.value.jthTempo,
			jmlBayar: total,
			metodeBayar: "cash"
		});
		const isVisible = ref(false);
		const cartItems = ref([]);
		const divpajak = ref(false);
		const productSearch = ref("");
		const showProductList = ref(false);
		const activeProductIndex = ref(-1);
		const filteredProductOptions = computed(() => {
			const products = pembelian.value.barangs || [];
			const search = String(productSearch.value || "").trim().toLowerCase();
			if (!search) return products.slice(0, 20);
			return products.filter((item) => {
				const name = String(item.nmPersediaan || item.nmBarang || "").toLowerCase();
				const code = String(item.kdPersediaan || item.kdBarang || "").toLowerCase();
				const barcode = String(item.barCode || item.barcode || "").toLowerCase();
				return name.includes(search) || code.includes(search) || barcode.includes(search);
			}).slice(0, 20);
		});
		const productLabel = (item) => {
			if (!item) return "";
			const name = item.nmPersediaan || item.nmBarang || item.namaBarang || item.kdPersediaan || item.kdBarang || "";
			const barcode = item.barCode || item.barcode || "";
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
			const search = String(productSearch.value || "").trim();
			if (!search) return;
			let found = null;
			if (activeProductIndex.value >= 0) found = filteredProductOptions.value[activeProductIndex.value] || null;
			found = found || pembelian.value.barangs.find((item) => String(item.barCode || "").trim().toLowerCase() === search.toLowerCase() || String(item.kdPersediaan || "").trim().toLowerCase() === search.toLowerCase()) || filteredProductOptions.value[0];
			if (found) selectProduct(found);
		};
		const pembelian = computed(() => {
			const barangs = store.getters.StatePersediaan;
			const suppliers = store.getters.StateSupplier;
			const accs = store.getters.StateAcc;
			nopembelian.value = store.getters.NoPembelian;
			const pajak = store.state.pajak;
			tot.value = brg.value.lastPrice * qty.value;
			return {
				barangs,
				pajak,
				suppliers,
				nopembelian,
				accs,
				tot
			};
		});
		const moveToQty = () => {
			setTimeout(() => {
				Inputqty.value?.focus();
				Inputqty.value?.select();
			}, 0);
		};
		const focusInput = () => {
			setTimeout(() => {
				console.log("Input focused after timeout");
				InputHarga.value?.focus();
			}, 0);
		};
		const openModal = () => {
			getNoPembayaran();
			console.log("Modal opened");
			isVisible.value = true;
		};
		const toast = window.Swal.mixin({
			toast: true,
			position: "top-center",
			showConfirmButton: false,
			timer: 3e3,
			padding: "2em"
		});
		const showToast = (icon, title) => {
			toast.fire({
				icon,
				title,
				padding: "2em"
			});
		};
		const getBarang = () => {
			store.dispatch("GetPersediaan");
		};
		const getSupplier = () => {
			store.dispatch("GetSupplier");
		};
		const getNoPembelian = async () => {
			await store.dispatch("GetNoPembelian").then(() => {
				nopembelian.value = store.getters.NoPembelian;
			});
		};
		const getNoPembayaran = async () => {
			await store.dispatch("GetNoBayarPembelian").then(() => {
				paramsbayar.value.noBayar = store.getters.NoBayarPembelian;
			});
		};
		const getTotal = () => {
			const pajak = store.state.pajak;
			const temptotal = subtotal.value - subtotal.value * disc.value / 100;
			total.value = subtotal.value - subtotal.value * disc.value / 100;
			tax.value = temptotal * pajak / 100;
			console.log("total tanpa pajak :" + tax.value);
		};
		const simpanPembelian = () => {
			const header = params.value;
			const headers = paramssupplier.value;
			const bayar = paramsbayar.value;
			const headerfull = Object.assign(header, headers);
			const detail = cartItems.value.map((item) => ({
				...item,
				serial_numbers: item.serial_enabled ? (item.serial_text || "").split(/\r?\n/).map((value) => value.trim()).filter(Boolean) : void 0
			}));
			store.dispatch("CreatePembelian", [
				headerfull,
				detail,
				bayar
			]).then(() => {
				getCart();
				getNoPembelian();
				isVisible.value = false;
			}).catch(() => {});
		};
		onMounted(() => {
			items.value.push({
				id: 1,
				title: "",
				description: "",
				rate: 0,
				quantity: 0,
				amount: 100,
				is_tax: false
			});
			let dt = /* @__PURE__ */ new Date();
			params.value.invoice_date = JSON.parse(JSON.stringify(dt));
			dt.setDate(dt.getDate() + 5);
			params.value.due_date = dt;
			getBarang();
			getSupplier();
			getCart();
			getNoPembelian();
			window.history.pushState(null, "", window.location.href);
			window.addEventListener("popstate", function(event) {
				window.history.pushState(null, "", window.location.href);
			});
		});
		const reset_form = () => {
			qty.value = 1;
			barcode.value = "";
			productSearch.value = "";
			showProductList.value = false;
			brg.value = [];
		};
		function addToCart(brg) {
			store.dispatch("CheckBarangExist", { kdBarang: brg.kdPersediaan }).then((response) => {
				console.log(response.data);
				if (!response.data.exist === true && brg.lastPrice == null) {
					showToast("error", "Barang tidak ditemukan di database");
					return;
				}
				if (localStorage.getItem("cartItemsP") === null) cartItems.value = [];
				else cartItems.value = JSON.parse(localStorage.getItem("cartItemsP"));
				if ((JSON.parse(localStorage.getItem("cartItemsP")) || []).find(({ kdBarang }) => kdBarang === brg.kdPersediaan)) {
					const objIndex = cartItems.value.findIndex(((e) => e.kdBarang === brg.kdPersediaan));
					const oldName = cartItems.value[objIndex].nmBarang;
					const oldQty = cartItems.value[objIndex].qty;
					const oldTotal = cartItems.value[objIndex].total;
					const newQty = parseInt(oldQty) + parseInt(qty.value);
					const newTotal = parseInt(oldTotal) + parseInt(qty.value * brg.lastPrice);
					cartItems.value[objIndex].qty = parseInt(newQty);
					cartItems.value[objIndex].total = parseInt(newTotal);
					localStorage.setItem("cartItemsP", JSON.stringify(cartItems.value));
					getCart();
					reset_form();
					showToast("success", oldName + " Quantity Update");
				} else {
					cartItems.value.push({
						kdBarang: brg.kdPersediaan,
						nmBarang: brg.nmPersediaan,
						serial_enabled: brg.serial_enabled,
						serial_text: "",
						accid_persediaan: brg.accid_persediaan,
						hrgPokok: brg.lastPrice,
						qty: qty.value,
						satuan: brg.satuanPersediaan,
						total: qty.value * brg.lastPrice
					});
					localStorage.setItem("cartItemsP", JSON.stringify(cartItems.value));
					getCart();
					reset_form();
					showToast("success", brg.nmPersediaan + " berhasil disimpan");
				}
			}).catch(() => {
				showToast("error", "Terjadi kesalahan saat memeriksa barang");
			});
		}
		function removeItem(id) {
			const filtered = JSON.parse(localStorage.getItem("cartItemsP")).filter((arrayFromStroage) => arrayFromStroage.kdBarang !== id);
			localStorage.setItem("cartItemsP", JSON.stringify(filtered));
			getCart();
		}
		function saveSerialText(item) {
			const saved = JSON.parse(localStorage.getItem("cartItemsP")) || [];
			const row = saved.find((entry) => entry.kdBarang === item.kdBarang);
			if (row) {
				row.serial_text = item.serial_text;
				localStorage.setItem("cartItemsP", JSON.stringify(saved));
			}
		}
		function getCart() {
			if (localStorage.getItem("cartItemsP") === null) {
				localStorage.setItem("cartItemsP", "[]");
				cartItems.value = [];
				subtotal.value = 0;
			} else if (localStorage.getItem("cartItemsP") === "[]") {
				localStorage.setItem("cartItemsP", "[]");
				cartItems.value = [];
				subtotal.value = 0;
				total.value = 0;
			} else {
				const savedCart = JSON.parse(localStorage.getItem("cartItemsP"));
				cartItems.value = Array.isArray(savedCart) ? savedCart : [];
				getSubtotal();
				getTotal();
			}
		}
		function updateItemQty(barcode, qty) {
			const cartItems = JSON.parse(localStorage.getItem("cartItemsP"));
			const objIndex = cartItems.findIndex(((e) => e.kdBarang === barcode));
			const newQty = parseInt(qty);
			cartItems[objIndex].qty = parseInt(newQty);
			cartItems[objIndex].total = parseInt(newQty * cartItems[objIndex].hrgPokok);
			localStorage.setItem("cartItemsP", JSON.stringify(cartItems));
			getCart();
			getTotal();
		}
		function getSubtotal() {
			const allItems = JSON.parse(localStorage.getItem("cartItemsP")) || [];
			let sum = 0;
			subtotal.value = 0;
			for (let i = 0; i < allItems.length; i++) sum += parseFloat(allItems[i].total);
			subtotal.value = sum;
		}
		function onlyNumber($event) {
			let keyCode = $event.keyCode ? $event.keyCode : $event.which;
			if ((keyCode < 48 || keyCode > 57) && keyCode !== 46) $event.preventDefault();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createBlock(Teleport, { to: "#breadcrumb" }, [_cache[26] || (_cache[26] = createBaseVNode("ul", { class: "navbar-nav flex-row" }, [createBaseVNode("li", null, [createBaseVNode("div", { class: "page-header" }, [createBaseVNode("nav", {
				class: "breadcrumb-one",
				"aria-label": "breadcrumb"
			}, [createBaseVNode("ol", { class: "breadcrumb" }, [createBaseVNode("li", { class: "breadcrumb-item" }, [createBaseVNode("a", { href: "javascript:;" }, "Apps")]), createBaseVNode("li", {
				class: "breadcrumb-item active",
				"aria-current": "page"
			}, [createBaseVNode("span", null, "Invoice Add")])])])])])], -1))])), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [
				createBaseVNode("div", _hoisted_9, [_cache[29] || (_cache[29] = createBaseVNode("div", null, [
					createBaseVNode("span", { class: "txn-eyebrow" }, "Transaksi"),
					createBaseVNode("h4", null, "Pembelian Barang"),
					createBaseVNode("p", null, "Kelola supplier, penerimaan barang, diskon, pajak, dan pembayaran.")
				], -1)), createBaseVNode("div", _hoisted_10, [createBaseVNode("div", null, [_cache[27] || (_cache[27] = createBaseVNode("span", null, "Jumlah Item", -1)), createBaseVNode("strong", null, toDisplayString((cartItems.value || []).length), 1)]), createBaseVNode("div", null, [_cache[28] || (_cache[28] = createBaseVNode("span", null, "Total Transaksi", -1)), createBaseVNode("strong", null, toDisplayString(new Intl.NumberFormat().format(Math.floor(total.value || 0))), 1)])])]),
				createBaseVNode("div", _hoisted_11, [createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, [
					createBaseVNode("div", _hoisted_15, [_cache[30] || (_cache[30] = createBaseVNode("label", {
						for: "company-name",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "No Nota", -1)), createBaseVNode("div", _hoisted_16, [withDirectives(createBaseVNode("input", {
						type: "text",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => params.value.noNota = $event),
						id: "number",
						class: "form-control form-control-sm",
						placeholder: "#0001",
						disabled: ""
					}, null, 512), [[vModelText, params.value.noNota]])])]),
					createBaseVNode("div", _hoisted_17, [_cache[31] || (_cache[31] = createBaseVNode("label", {
						for: "company-email",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Tgl", -1)), createBaseVNode("div", _hoisted_18, [createVNode(unref(import_vue_flatpickr_min.default), {
						modelValue: params.value.tglNota,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => params.value.tglNota = $event),
						class: "form-control form-control-sm flatpickr active",
						placeholder: "Invoice Date"
					}, null, 8, ["modelValue"])])]),
					createBaseVNode("div", _hoisted_19, [_cache[33] || (_cache[33] = createBaseVNode("label", {
						for: "company-address",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Term", -1)), createBaseVNode("div", _hoisted_20, [withDirectives(createBaseVNode("select", {
						id: "inputState",
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => params.value.term = $event),
						class: "form-select"
					}, _cache[32] || (_cache[32] = [createBaseVNode("option", {
						value: "0",
						selected: ""
					}, "Cash", -1), createBaseVNode("option", { value: "1" }, "Kredit", -1)]), 512), [[vModelSelect, params.value.term]])])]),
					createBaseVNode("div", _hoisted_21, [_cache[34] || (_cache[34] = createBaseVNode("label", {
						for: "company-phone",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Jatuh Tempo", -1)), createBaseVNode("div", _hoisted_22, [createVNode(unref(import_vue_flatpickr_min.default), {
						modelValue: params.value.jthTempo,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => params.value.jthTempo = $event),
						class: "form-control form-control-sm flatpickr active",
						placeholder: "Due Date"
					}, null, 8, ["modelValue"])])])
				])]), createBaseVNode("div", _hoisted_23, [createBaseVNode("div", _hoisted_24, [
					createBaseVNode("div", _hoisted_25, [_cache[35] || (_cache[35] = createBaseVNode("label", {
						for: "client-name",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Name", -1)), createBaseVNode("div", _hoisted_26, [createVNode(unref(import_vue3_multiselect_umd_min.default), {
						modelValue: paramssupplier.value,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => paramssupplier.value = $event),
						options: pembelian.value.suppliers,
						searchable: true,
						"allow-empty": false,
						"track-by": "nmSupplier",
						label: "nmSupplier",
						"open-direction": "top",
						placeholder: "Choose...",
						"selected-label": "",
						"select-label": "",
						"deselect-label": ""
					}, null, 8, ["modelValue", "options"])])]),
					createBaseVNode("div", _hoisted_27, [_cache[36] || (_cache[36] = createBaseVNode("label", {
						for: "client-address",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Address", -1)), createBaseVNode("div", _hoisted_28, [withDirectives(createBaseVNode("input", {
						type: "text",
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => paramssupplier.value.almtSupplier = $event),
						id: "client-address",
						class: "form-control form-control-sm",
						placeholder: "XYZ Street"
					}, null, 512), [[vModelText, paramssupplier.value.almtSupplier]])])]),
					createBaseVNode("div", _hoisted_29, [_cache[37] || (_cache[37] = createBaseVNode("label", {
						for: "client-phone",
						class: "col-sm-3 col-form-label col-form-label-sm"
					}, "Phone", -1)), createBaseVNode("div", _hoisted_30, [withDirectives(createBaseVNode("input", {
						type: "text",
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => paramssupplier.value.tlpSupplier = $event),
						id: "client-phone",
						class: "form-control form-control-sm",
						placeholder: "(123) 456 789"
					}, null, 512), [[vModelText, paramssupplier.value.tlpSupplier]])])])
				])])])]),
				createBaseVNode("div", _hoisted_31, [createBaseVNode("div", _hoisted_32, [
					createBaseVNode("div", _hoisted_33, [_cache[38] || (_cache[38] = createBaseVNode("label", { for: "inputCity" }, "BARANG / BARCODE", -1)), createBaseVNode("div", {
						class: "product-autocomplete",
						onKeydown: _cache[12] || (_cache[12] = withKeys(($event) => showProductList.value = false, ["esc"]))
					}, [withDirectives(createBaseVNode("input", {
						type: "text",
						class: "form-control form-control-sm",
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => productSearch.value = $event),
						placeholder: "Ketik nama barang atau barcode...",
						autocomplete: "off",
						onFocus: _cache[8] || (_cache[8] = ($event) => showProductList.value = true),
						onClick: _cache[9] || (_cache[9] = ($event) => showProductList.value = true),
						onInput: onProductSearch,
						onBlur: closeProductList,
						onKeydown: [
							withKeys(withModifiers(handleProductEnter, ["prevent"]), ["enter"]),
							_cache[10] || (_cache[10] = withKeys(withModifiers(($event) => moveProductSelection(1), ["prevent"]), ["down"])),
							_cache[11] || (_cache[11] = withKeys(withModifiers(($event) => moveProductSelection(-1), ["prevent"]), ["up"]))
						]
					}, null, 40, _hoisted_34), [[vModelText, productSearch.value]]), showProductList.value ? (openBlock(), createElementBlock("div", _hoisted_35, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredProductOptions.value, (item, index) => {
						return openBlock(), createElementBlock("button", {
							key: item.kdPersediaan,
							type: "button",
							class: normalizeClass(["product-option", { "product-option-active": index === activeProductIndex.value }]),
							onMousedown: withModifiers(($event) => selectProduct(item), ["prevent"]),
							onMouseenter: ($event) => activeProductIndex.value = index
						}, [createBaseVNode("span", null, toDisplayString(productLabel(item)), 1), createBaseVNode("small", null, toDisplayString(item.stokPersediaan ?? 0) + " tersedia", 1)], 42, _hoisted_36);
					}), 128)), filteredProductOptions.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_37, " Barang tidak ditemukan ")) : createCommentVNode("", true)])) : createCommentVNode("", true)], 32)]),
					createBaseVNode("div", _hoisted_38, [_cache[39] || (_cache[39] = createBaseVNode("label", { for: "InputHarga" }, "HARGA", -1)), withDirectives(createBaseVNode("input", {
						type: "text",
						ref_key: "InputHarga",
						ref: InputHarga,
						"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => brg.value.lastPrice = $event),
						class: "form-control form-control-sm",
						placeholder: "Price",
						onKeydown: _cache[14] || (_cache[14] = withKeys(withModifiers(($event) => moveToQty(), ["prevent"]), ["enter"])),
						onKeypress: onlyNumber
					}, null, 544), [[vModelText, brg.value.lastPrice]])]),
					createBaseVNode("div", _hoisted_39, [_cache[40] || (_cache[40] = createBaseVNode("label", { for: "Inputqty" }, "QTY", -1)), withDirectives(createBaseVNode("input", {
						type: "text",
						ref_key: "Inputqty",
						ref: Inputqty,
						"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => qty.value = $event),
						class: "form-control form-control-sm",
						placeholder: "Quantity",
						onKeydown: _cache[16] || (_cache[16] = withKeys(withModifiers(($event) => addToCart(brg.value), ["prevent"]), ["enter"])),
						onKeypress: onlyNumber
					}, null, 544), [[vModelText, qty.value]])]),
					createBaseVNode("div", _hoisted_40, [_cache[41] || (_cache[41] = createBaseVNode("label", { for: "satuan" }, "SATUAN", -1)), withDirectives(createBaseVNode("input", {
						type: "text",
						"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => brg.value.satuanPersediaan = $event),
						class: "form-control form-control-sm"
					}, null, 512), [[vModelText, brg.value.satuanPersediaan]])]),
					createBaseVNode("div", _hoisted_41, [
						_cache[42] || (_cache[42] = createBaseVNode("label", { for: "inputZip" }, "TOTAL", -1)),
						_cache[43] || (_cache[43] = createBaseVNode("br", null, null, -1)),
						withDirectives(createBaseVNode("input", {
							type: "text",
							"onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => tot.value = $event),
							class: "form-control form-control-sm",
							placeholder: "Quantity",
							onKeypress: onlyNumber
						}, null, 544), [[vModelText, tot.value]])
					]),
					createBaseVNode("div", _hoisted_42, [_cache[44] || (_cache[44] = createBaseVNode("label", { for: "aksi" }, "Aksi", -1)), createBaseVNode("button", {
						onClick: _cache[19] || (_cache[19] = ($event) => addToCart(brg.value)),
						class: "btn btn-primary btn-sm"
					}, " + ")])
				])]),
				createBaseVNode("div", _hoisted_43, [createBaseVNode("div", _hoisted_44, [createBaseVNode("div", _hoisted_45, [createBaseVNode("table", _hoisted_46, [_cache[46] || (_cache[46] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "Nama Barang"),
					createBaseVNode("th", null, "Harga"),
					createBaseVNode("th", null, "Qty"),
					createBaseVNode("th", null, "Satuan"),
					createBaseVNode("th", null, "Total"),
					createBaseVNode("th", null, "Aksi")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(cartItems.value, (item) => {
					return openBlock(), createElementBlock("tr", { key: item.kdBarang }, [
						createBaseVNode("td", _hoisted_47, [createTextVNode(toDisplayString(item.nmBarang) + " ", 1), item.serial_enabled ? withDirectives((openBlock(), createElementBlock("textarea", {
							key: 0,
							"onUpdate:modelValue": ($event) => item.serial_text = $event,
							onInput: ($event) => saveSerialText(item),
							class: "form-control form-control-sm mt-1",
							rows: "3",
							placeholder: "Satu serial number per baris"
						}, null, 40, _hoisted_48)), [[vModelText, item.serial_text]]) : createCommentVNode("", true)]),
						createBaseVNode("td", _hoisted_49, toDisplayString(new Intl.NumberFormat().format(item.hrgPokok)), 1),
						createBaseVNode("td", _hoisted_50, [withDirectives(createBaseVNode("input", {
							type: "number",
							"onUpdate:modelValue": ($event) => item.qty = $event,
							style: { "min-width": "50px" },
							onKeypress: onlyNumber,
							onKeyup: ($event) => updateItemQty(item.kdBarang, item.qty)
						}, null, 40, _hoisted_51), [[vModelText, item.qty]])]),
						createBaseVNode("td", _hoisted_52, toDisplayString(item.satuan), 1),
						createBaseVNode("td", _hoisted_53, toDisplayString(new Intl.NumberFormat().format(item.total)), 1),
						createBaseVNode("td", _hoisted_54, [createBaseVNode("a", {
							href: "javascript:;",
							onClick: ($event) => removeItem(_ctx.id = item.kdBarang)
						}, _cache[45] || (_cache[45] = [createStaticVNode("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-trash-2\" data-v-4bacc3be><polyline points=\"3 6 5 6 21 6\" data-v-4bacc3be></polyline><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" data-v-4bacc3be></path><line x1=\"10\" y1=\"11\" x2=\"10\" y2=\"17\" data-v-4bacc3be></line><line x1=\"14\" y1=\"11\" x2=\"14\" y2=\"17\" data-v-4bacc3be></line></svg>", 1)]), 8, _hoisted_55)])
					]);
				}), 128))])])])])]),
				createBaseVNode("div", _hoisted_56, [createBaseVNode("div", _hoisted_57, [
					createBaseVNode("div", _hoisted_58, [createBaseVNode("div", _hoisted_59, [createBaseVNode("div", _hoisted_60, [createBaseVNode("div", _hoisted_61, [createBaseVNode("div", _hoisted_62, [createBaseVNode("a", {
						href: "javascript:;",
						onClick: _cache[20] || (_cache[20] = ($event) => openModal()),
						class: "btn btn-success btn-download txn-payment-btn"
					}, "PAYMENT")])])])])]),
					createBaseVNode("div", _hoisted_63, [createBaseVNode("div", _hoisted_64, [createBaseVNode("div", _hoisted_65, [
						_cache[48] || (_cache[48] = createBaseVNode("div", { class: "modal-header" }, [createBaseVNode("h5", {
							class: "modal-title",
							id: "modalPayment"
						}, "Vertically Aligned"), createBaseVNode("button", {
							type: "button",
							"data-dismiss": "modal",
							"data-bs-dismiss": "modal",
							"aria-label": "Close",
							class: "btn-close"
						})], -1)),
						createBaseVNode("div", _hoisted_66, [_cache[47] || (_cache[47] = createBaseVNode("h4", { class: "modal-heading mb-4 mt-2" }, "Aligned Center", -1)), createVNode(unref(import_vue3_multiselect_umd_min.default), {
							modelValue: paramsacc.value,
							"onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => paramsacc.value = $event),
							options: pembelian.value.accs,
							searchable: true,
							"track-by": "name",
							label: "name",
							"open-direction": "top",
							placeholder: "Choose...",
							"selected-label": "",
							"select-label": ""
						}, null, 8, ["modelValue", "options"])]),
						_cache[49] || (_cache[49] = createBaseVNode("div", { class: "modal-footer" }, [createBaseVNode("button", {
							type: "button",
							class: "btn",
							"data-dismiss": "modal",
							"data-bs-dismiss": "modal"
						}, [createBaseVNode("i", { class: "flaticon-cancel-12" }), createTextVNode(" Discard")]), createBaseVNode("button", {
							type: "button",
							class: "btn btn-primary"
						}, "Save")], -1))
					])])]),
					createBaseVNode("div", _hoisted_67, [createBaseVNode("div", _hoisted_68, [
						createBaseVNode("div", _hoisted_69, [
							_cache[51] || (_cache[51] = createBaseVNode("div", { class: "invoice-summary-label" }, "Sub Total", -1)),
							_cache[52] || (_cache[52] = createBaseVNode("div", { class: "invoice-summary-label" }, null, -1)),
							createBaseVNode("div", _hoisted_70, [createBaseVNode("div", _hoisted_71, [_cache[50] || (_cache[50] = createBaseVNode("span", { class: "currency" }, null, -1)), createBaseVNode("span", _hoisted_72, toDisplayString(new Intl.NumberFormat().format(subtotal.value)), 1)])])
						]),
						createBaseVNode("div", _hoisted_73, [
							_cache[54] || (_cache[54] = createBaseVNode("div", { class: "invoice-summary-label" }, "Disc", -1)),
							withDirectives(createBaseVNode("input", {
								type: "text",
								"onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => params.value.disc = $event),
								class: "form-control form-control-sm"
							}, null, 512), [[vModelText, params.value.disc]]),
							_cache[55] || (_cache[55] = createTextVNode("% ")),
							createBaseVNode("div", _hoisted_74, [createBaseVNode("div", _hoisted_75, [_cache[53] || (_cache[53] = createBaseVNode("span", { class: "currency" }, null, -1)), createBaseVNode("span", null, toDisplayString(new Intl.NumberFormat().format(Math.floor(subtotal.value * disc.value / 100))), 1)])])
						]),
						withDirectives(createBaseVNode("div", null, [createBaseVNode("div", _hoisted_76, [_cache[57] || (_cache[57] = createBaseVNode("div", { class: "invoice-summary-label" }, "Pajak", -1)), createBaseVNode("div", _hoisted_77, [createBaseVNode("div", _hoisted_78, [_cache[56] || (_cache[56] = createBaseVNode("span", { class: "currency" }, null, -1)), createBaseVNode("span", null, toDisplayString(new Intl.NumberFormat().format(Math.floor((subtotal.value - subtotal.value * disc.value / 100) * pembelian.value.pajak / 100))), 1)])])])], 512), [[vShow, divpajak.value]]),
						createBaseVNode("div", _hoisted_79, [_cache[58] || (_cache[58] = createBaseVNode("div", null, "Total", -1)), createBaseVNode("div", _hoisted_80, [createBaseVNode("div", _hoisted_81, [createBaseVNode("span", null, toDisplayString(new Intl.NumberFormat().format(Math.floor(total.value))), 1)])])])
					])])
				])]),
				createVNode(unref(D), {
					visible: isVisible.value,
					"onUpdate:visible": _cache[24] || (_cache[24] = ($event) => isVisible.value = $event),
					draggable: true,
					title: "PEMBAYARAN NOTA",
					showCancelButton: false,
					cancelButton: {
						text: "cancel",
						onclick: () => {
							isVisible.value = false;
						},
						loading: false
					},
					okButton: {
						text: "SAVE",
						onclick: () => {
							simpanPembelian();
						},
						loading: false
					},
					width: "94%"
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_82, [createBaseVNode("div", _hoisted_83, [createBaseVNode("div", _hoisted_84, [createBaseVNode("div", _hoisted_85, [params.value.term === "0" ? (openBlock(), createElementBlock("div", _hoisted_86, "Cash")) : params.value.term === "1" ? (openBlock(), createElementBlock("div", _hoisted_87, "Kredit")) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_88, [createBaseVNode("div", _hoisted_89, [createBaseVNode("span", _hoisted_90, toDisplayString(new Intl.NumberFormat().format(Math.floor(total.value))), 1)])])])])]), params.value.term === "0" ? (openBlock(), createElementBlock("div", _hoisted_91, [createBaseVNode("div", _hoisted_92, [createBaseVNode("div", _hoisted_93, [_cache[60] || (_cache[60] = createBaseVNode("div", { style: { "font-size": "20px" } }, "Method", -1)), createBaseVNode("div", _hoisted_94, [createBaseVNode("div", _hoisted_95, [withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => paramsbayar.value.metodeBayar = $event),
						class: "form-select form-select-sm"
					}, _cache[59] || (_cache[59] = [
						createBaseVNode("option", {
							value: "cash",
							selected: ""
						}, "Cash", -1),
						createBaseVNode("option", { value: "credit_card" }, "Credit Card", -1),
						createBaseVNode("option", { value: "bank_transfer" }, "Bank Transfer", -1),
						createBaseVNode("option", { value: "ewallet" }, "E-Wallet", -1)
					]), 512), [[vModelSelect, paramsbayar.value.metodeBayar]])])])])])])) : createCommentVNode("", true)]),
					_: 1
				}, 8, [
					"visible",
					"cancelButton",
					"okButton"
				]),
				createBaseVNode("div", _hoisted_96, [createBaseVNode("div", _hoisted_97, [createBaseVNode("div", _hoisted_98, [createBaseVNode("div", _hoisted_99, [_cache[61] || (_cache[61] = createBaseVNode("label", {
					for: "invoice-detail-notes",
					class: "col-sm-12 col-form-label col-form-label-sm"
				}, "Notes:", -1)), createBaseVNode("div", _hoisted_100, [withDirectives(createBaseVNode("textarea", {
					"onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => params.value.notes = $event),
					rows: "3",
					id: "invoice-detail-notes",
					class: "form-control",
					placeholder: "Notes - For example, \"Thank you for doing business with us\""
				}, null, 512), [[vModelText, params.value.notes]])])])])])])
			])])])])])])])]);
		};
	}
}, [["__scopeId", "data-v-4bacc3be"]]);
//#endregion
export { pembelian_default as default };
