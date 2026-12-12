import { B as openBlock, E as createVNode, K as resolveComponent, L as onMounted, Nt as toDisplayString, Q as withDirectives, S as createElementBlock, T as createTextVNode, Z as withCtx, a as init_runtime_dom_esm_bundler, b as createBlock, d as vModelText, g as Teleport, h as Fragment, ht as init_shared_esm_bundler, it as ref, j as init_runtime_core_esm_bundler, st as unref, t as useMeta, tt as init_reactivity_esm_bundler, u as vModelSelect, v as computed, x as createCommentVNode, y as createBaseVNode } from "./use-meta-CmUwIrPP.js";
import { c as useStore, i as axios, o as useRouter } from "../../assets/main-BLbOU_35.js";
import { t as hooks } from "./moment-DHGdmE-4.js";
//#region resources/js/src/views/master/trackingSerial.vue
init_runtime_core_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { class: "layout-px-spacing" };
var _hoisted_2 = { class: "row layout-top-spacing" };
var _hoisted_3 = { class: "col-12 layout-spacing" };
var _hoisted_4 = { class: "panel br-6" };
var _hoisted_5 = { class: "panel-body" };
var _hoisted_6 = { class: "row mb-3" };
var _hoisted_7 = { class: "col-md-5" };
var _hoisted_8 = { class: "col-md-3" };
var _hoisted_9 = { key: 0 };
var _hoisted_10 = {
	key: 1,
	class: "alert alert-danger",
	role: "alert"
};
var _hoisted_11 = { key: 0 };
var _hoisted_12 = { class: "table-responsive" };
var _hoisted_13 = { key: 0 };
var _hoisted_14 = { key: 1 };
var _hoisted_15 = { key: 2 };
var _hoisted_16 = ["onClick"];
var _hoisted_17 = { key: 1 };
var _hoisted_18 = { key: 2 };
var _sfc_main = {
	__name: "trackingSerial",
	setup(__props) {
		useMeta({ title: "Tracking Serial" });
		const router = useRouter();
		const store = useStore();
		const serials = ref([]);
		const search = ref("");
		const statusFilter = ref("all");
		const loading = ref(false);
		const loadError = ref("");
		const columns = [
			"serial_number",
			"kd_barang",
			"nmBarang",
			"serial_status",
			"origin_ref",
			"purchase_date",
			"purchase_supplier",
			"purchase_order",
			"out_ref",
			"tglPenjualan",
			"nmPelanggan"
		];
		const tableOptions = {
			perPage: 10,
			perPageValues: [
				10,
				20,
				50,
				100
			],
			skin: "table table-hover",
			filterable: false,
			sortable: columns,
			headings: {
				serial_number: "Serial Number",
				kd_barang: "Kode Barang",
				nmBarang: "Nama Barang",
				serial_status: "Status",
				origin_ref: "Asal Stok",
				purchase_date: "Tanggal Pembelian / Penerimaan",
				purchase_supplier: "Pemasok",
				purchase_order: "No. PO",
				out_ref: "Transaksi Keluar",
				tglPenjualan: "Tanggal Penjualan",
				nmPelanggan: "Pelanggan"
			},
			texts: {
				count: "Showing {from} to {to} of {count}",
				limit: "Results:"
			}
		};
		const filteredSerials = computed(() => {
			const query = search.value.toLocaleLowerCase();
			return serials.value.filter((row) => {
				const status = row.out_type || "available";
				return (statusFilter.value === "all" || statusFilter.value === status) && (!query || columns.some((column) => String(row[column] ?? "").toLocaleLowerCase().includes(query)));
			});
		});
		const loadSerials = async () => {
			loading.value = true;
			loadError.value = "";
			try {
				const response = await axios.get("/api/stok/serial-tracking");
				serials.value = response.data.data.map((row) => ({
					...row,
					serial_status: !row.out_type ? "Tersedia" : row.out_type === "sale" ? "Terjual" : row.out_type === "stocktake" ? "Keluar karena opname" : `Keluar (${row.out_type})`
				}));
			} catch (error) {
				loadError.value = error.response?.data?.message || "Gagal memuat tracking serial.";
			} finally {
				loading.value = false;
			}
		};
		const viewInvoice = (number) => {
			store.commit("setIdnota", number);
			router.push({ name: store.state.auth.user === "root" ? "invoice-penjualan-max" : "invoice-penjualan" });
		};
		onMounted(loadSerials);
		return (_ctx, _cache) => {
			const _component_v_client_table = resolveComponent("v-client-table");
			return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createBlock(Teleport, { to: "#breadcrumb" }, [_cache[2] || (_cache[2] = createBaseVNode("ul", { class: "navbar-nav flex-row" }, [createBaseVNode("li", null, [createBaseVNode("div", { class: "page-header" }, [createBaseVNode("nav", {
				class: "breadcrumb-one",
				"aria-label": "breadcrumb"
			}, [createBaseVNode("ol", { class: "breadcrumb" }, [createBaseVNode("li", { class: "breadcrumb-item" }, "Master"), createBaseVNode("li", {
				class: "breadcrumb-item active",
				"aria-current": "page"
			}, [createBaseVNode("span", null, "Tracking Serial")])])])])])], -1))])), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [
				_cache[6] || (_cache[6] = createBaseVNode("h5", null, "Tracking Serial", -1)),
				_cache[7] || (_cache[7] = createBaseVNode("p", null, "Menampilkan asal stok dan status serial sejak fitur serial diaktifkan.", -1)),
				createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [_cache[3] || (_cache[3] = createBaseVNode("label", {
					for: "serial-search",
					class: "form-label"
				}, "Cari serial, barang, nota, pemasok, atau pelanggan", -1)), withDirectives(createBaseVNode("input", {
					id: "serial-search",
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
					class: "form-control",
					type: "search",
					placeholder: "Cari..."
				}, null, 512), [[
					vModelText,
					search.value,
					void 0,
					{ trim: true }
				]])]), createBaseVNode("div", _hoisted_8, [_cache[5] || (_cache[5] = createBaseVNode("label", {
					for: "serial-status",
					class: "form-label"
				}, "Status", -1)), withDirectives(createBaseVNode("select", {
					id: "serial-status",
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => statusFilter.value = $event),
					class: "form-select"
				}, _cache[4] || (_cache[4] = [
					createBaseVNode("option", { value: "all" }, "Semua", -1),
					createBaseVNode("option", { value: "available" }, "Tersedia", -1),
					createBaseVNode("option", { value: "sale" }, "Terjual", -1),
					createBaseVNode("option", { value: "stocktake" }, "Keluar karena opname", -1)
				]), 512), [[vModelSelect, statusFilter.value]])])]),
				loading.value ? (openBlock(), createElementBlock("div", _hoisted_9, "Memuat tracking serial...")) : loadError.value ? (openBlock(), createElementBlock("div", _hoisted_10, [createTextVNode(toDisplayString(loadError.value) + " ", 1), createBaseVNode("button", {
					class: "btn btn-sm btn-outline-danger",
					onClick: loadSerials
				}, "Coba lagi")])) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [!filteredSerials.value.length ? (openBlock(), createElementBlock("p", _hoisted_11, "Tidak ada serial yang cocok.")) : createCommentVNode("", true), createBaseVNode("div", _hoisted_12, [createVNode(_component_v_client_table, {
					data: filteredSerials.value,
					columns,
					options: tableOptions
				}, {
					origin_ref: withCtx((props) => [props.row.purchase_status === "found" ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(props.row.purchase_type === "purchase" ? "Pembelian" : "Penerimaan") + ": " + toDisplayString(props.row.origin_ref), 1)) : props.row.purchase_status === "stocktake" ? (openBlock(), createElementBlock("span", _hoisted_14, "Opname: " + toDisplayString(props.row.origin_ref), 1)) : (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(props.row.origin_ref) + " (" + toDisplayString(props.row.purchase_status === "ambiguous" ? "asal tidak dapat dipastikan" : "asal tidak ditemukan") + ")", 1))]),
					purchase_date: withCtx((props) => [createTextVNode(toDisplayString(props.row.purchase_date ? unref(hooks)(props.row.purchase_date).format("DD-MM-YYYY") : "-"), 1)]),
					purchase_supplier: withCtx((props) => [createTextVNode(toDisplayString(props.row.purchase_supplier || "-"), 1)]),
					purchase_order: withCtx((props) => [createTextVNode(toDisplayString(props.row.purchase_order || "-"), 1)]),
					out_ref: withCtx((props) => [props.row.out_type === "sale" && props.row.tglPenjualan ? (openBlock(), createElementBlock("a", {
						key: 0,
						href: "javascript:void(0);",
						onClick: ($event) => viewInvoice(props.row.out_ref)
					}, toDisplayString(props.row.out_ref), 9, _hoisted_16)) : props.row.out_type === "sale" ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(props.row.out_ref) + " (nota tidak ditemukan)", 1)) : (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(props.row.out_ref || "-"), 1))]),
					tglPenjualan: withCtx((props) => [createTextVNode(toDisplayString(props.row.tglPenjualan ? unref(hooks)(props.row.tglPenjualan).format("DD-MM-YYYY") : "-"), 1)]),
					nmBarang: withCtx((props) => [createTextVNode(toDisplayString(props.row.nmBarang || "-"), 1)]),
					nmPelanggan: withCtx((props) => [createTextVNode(toDisplayString(props.row.customer_count > 1 ? "Data pelanggan tidak dapat dipastikan" : props.row.nmPelanggan || "-"), 1)]),
					_: 1
				}, 8, ["data"])])], 64))
			])])])])]);
		};
	}
};
//#endregion
export { _sfc_main as default };
