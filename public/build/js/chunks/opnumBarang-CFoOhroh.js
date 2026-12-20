import { o as __toESM } from "./rolldown-runtime-D1cXj70v.js";
import { B as openBlock, E as createVNode, K as resolveComponent, L as onMounted, Nt as toDisplayString, Ot as normalizeClass, Q as withDirectives, S as createElementBlock, T as createTextVNode, Z as withCtx, a as init_runtime_dom_esm_bundler, b as createBlock, d as vModelText, g as Teleport, ht as init_shared_esm_bundler, it as ref, j as init_runtime_core_esm_bundler, st as unref, t as useMeta, tt as init_reactivity_esm_bundler, v as computed, w as createStaticVNode, y as createBaseVNode } from "./use-meta-DFhji9Q7.js";
import { c as useStore, l as _plugin_vue_export_helper_default } from "../../assets/main-DACvKRcb.js";
/* empty css                      */
import { t as hooks } from "./moment-DHGdmE-4.js";
import { t as require_vue_flatpickr_min } from "./custom-flatpickr-D2kvrASu.js";
/* empty css                     */
//#region resources/js/src/views/transaksi/opnumBarang.vue?vue&type=style&index=0&scoped=94515a8f&lang.css
var import_vue_flatpickr_min = /* @__PURE__ */ __toESM(require_vue_flatpickr_min());
//#endregion
//#region resources/js/src/views/transaksi/opnumBarang.vue
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { class: "layout-px-spacing" };
var _hoisted_2 = { class: "opnum-page" };
var _hoisted_3 = { class: "row g-3 mb-3" };
var _hoisted_4 = { class: "col-sm-4" };
var _hoisted_5 = { class: "summary-card" };
var _hoisted_6 = { class: "col-sm-4" };
var _hoisted_7 = { class: "summary-card shortage" };
var _hoisted_8 = { class: "col-sm-4" };
var _hoisted_9 = { class: "summary-card excess" };
var _hoisted_10 = {
	id: "tableHover",
	class: "layout-spacing"
};
var _hoisted_11 = { class: "statbox panel box box-shadow opnum-card" };
var _hoisted_12 = { class: "opnum-toolbar" };
var _hoisted_13 = { class: "document-fields" };
var _hoisted_14 = { class: "field-group" };
var _hoisted_15 = { class: "field-group" };
var _hoisted_16 = ["disabled"];
var _hoisted_17 = { class: "panel-body opnum-table-body" };
var _hoisted_18 = { class: "product-code" };
var _hoisted_19 = { class: "product-name" };
var _hoisted_20 = { class: "stock-value" };
var _hoisted_21 = { class: "category-badge" };
var _hoisted_22 = {
	key: 0,
	class: "serial-input"
};
var _hoisted_23 = ["onUpdate:modelValue", "onInput"];
var _hoisted_24 = { class: "serial-meta" };
var _hoisted_25 = ["onUpdate:modelValue"];
var _hoisted_26 = ["onUpdate:modelValue"];
var _hoisted_27 = ["onUpdate:modelValue"];
var opnumBarang_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "opnumBarang",
	setup(__props) {
		useMeta({ title: "Opnum Barang" });
		const store = useStore();
		const table_1 = ref([]);
		const item_now = ref({});
		const serial_count = ref({});
		const keterangan = ref({});
		const noopnum = ref("");
		const total = ref(0);
		ref(80);
		const columns = ref([
			"kdBarang",
			"nmBarang",
			"stokPersediaan",
			"namaKtg",
			"qty",
			"keterangan",
			"selisih"
		]);
		const table_option = ref({
			perPage: 10,
			perPageValues: [
				5,
				10,
				20,
				50
			],
			perPageSelect: true,
			skin: "table table-hover align-middle opnum-table",
			columnsClasses: { action: "actions text-center" },
			pagination: {
				nav: "scroll",
				chunk: 5
			},
			texts: {
				count: "Showing {from} to {to} of {count}",
				filter: "",
				filterPlaceholder: "Search...",
				limit: "Results:"
			},
			sortable: [
				"kdBarang",
				"nmBarang",
				"stokPersediaan",
				"namaKtg"
			],
			sortIcon: {
				base: "sort-icon-none",
				up: "sort-icon-asc",
				down: "sort-icon-desc"
			},
			resizableColumns: true
		});
		const headopnum = ref({
			kdOpnum: "",
			tglOpnum: hooks().format("D-M-YYYY"),
			userOpnum: "1",
			totalOpnum: 0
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
			return {
				shortage,
				excess
			};
		});
		const getDifference = (row) => Number(row.stokPersediaan || 0) - Number(item_now.value[row.kdBarang] || 0);
		const formatDifference = (row) => {
			const difference = getDifference(row);
			if (difference === 0) return "0";
			return difference > 0 ? `-${difference.toLocaleString()}` : `+${Math.abs(difference).toLocaleString()}`;
		};
		const differenceClass = (row) => {
			const difference = getDifference(row);
			if (difference > 0) return "difference-badge difference-short";
			if (difference < 0) return "difference-badge difference-excess";
			return "difference-badge difference-none";
		};
		onMounted(() => {
			bind_data();
			getNoOpnum();
		});
		const getNoOpnum = async () => {
			await store.dispatch("GetNoOpnum");
			noopnum.value = store.getters.NoOpnum;
			headopnum.value.kdOpnum = noopnum.value;
		};
		const bind_data = async () => {
			await store.dispatch("GetBarang");
			table_1.value = store.getters.StateBarang || [];
			item_now.value = {};
			serial_count.value = {};
			keterangan.value = {};
			table_1.value.forEach((item) => {
				item_now.value[item.kdBarang] = item.qty ?? "";
				keterangan.value[item.kdBarang] = item.keterangan ?? "";
			});
		};
		const serialRows = (code) => (serial_count.value[code] || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
			const parts = line.split("|");
			return {
				serial: parts[0].trim(),
				cost: parts.length === 2 ? parts[1].trim() : ""
			};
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
				const selisih = Number(dataArr[i].stokPersediaan || 0) - qty;
				const subtotal = Number(dataArr[i].hrgPokok || 0) * selisih;
				const ket = keterangan.value[rowId] || "-";
				const isFilled = inputValue !== "" && inputValue !== null && inputValue !== void 0;
				if (!Number.isNaN(subtotal) && isFilled) {
					const serials = dataArr[i].serial_enabled ? serialRows(rowId) : [];
					arr.push({
						kdBarang: dataArr[i].kdBarang,
						nmBarang: dataArr[i].nmBarang,
						accid_persediaan: dataArr[i].accid_persediaan,
						accid_biaya: dataArr[i].accid_biaya,
						keterangan: ket,
						qty,
						selisih,
						total: subtotal,
						serial_numbers: dataArr[i].serial_enabled ? serials.map((row) => row.serial) : void 0,
						serial_costs: dataArr[i].serial_enabled ? Object.fromEntries(serials.filter((row) => row.cost !== "").map((row) => [row.serial, row.cost])) : void 0
					});
					tota += subtotal;
				}
			}
			if (!arr.length) return;
			total.value = tota;
			headopnum.value.totalOpnum = tota;
			await store.dispatch("CreateOpnum", [headopnum.value, arr]);
			await getNoOpnum();
			await bind_data();
		};
		function onlyNumber($event) {
			let keyCode = $event.keyCode ? $event.keyCode : $event.which;
			if ((keyCode < 48 || keyCode > 57) && keyCode !== 46) $event.preventDefault();
		}
		return (_ctx, _cache) => {
			const _component_v_client_table = resolveComponent("v-client-table");
			return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createBlock(Teleport, { to: "#breadcrumb" }, [_cache[3] || (_cache[3] = createBaseVNode("ul", { class: "navbar-nav flex-row" }, [createBaseVNode("li", null, [createBaseVNode("div", { class: "page-header" }, [createBaseVNode("nav", {
				class: "breadcrumb-one",
				"aria-label": "breadcrumb"
			}, [createBaseVNode("ol", { class: "breadcrumb" }, [createBaseVNode("li", { class: "breadcrumb-item" }, [createBaseVNode("a", { href: "javascript:;" }, "Transaksi")]), createBaseVNode("li", {
				class: "breadcrumb-item active",
				"aria-current": "page"
			}, [createBaseVNode("span", null, "OPNUM Barang")])])])])])], -1))])), createBaseVNode("div", _hoisted_2, [
				_cache[10] || (_cache[10] = createStaticVNode("<div class=\"opnum-hero mb-3\" data-v-94515a8f><div class=\"d-flex align-items-center gap-3\" data-v-94515a8f><div class=\"hero-icon\" data-v-94515a8f><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-v-94515a8f><path d=\"M9 11l3 3L22 4\" data-v-94515a8f></path><path d=\"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11\" data-v-94515a8f></path></svg></div><div data-v-94515a8f><h4 class=\"mb-1\" data-v-94515a8f>Stok Opname Barang</h4><p class=\"mb-0\" data-v-94515a8f>Sesuaikan stok fisik dan simpan penyesuaian secara otomatis.</p></div></div></div>", 1)),
				createBaseVNode("div", _hoisted_3, [
					createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [_cache[4] || (_cache[4] = createBaseVNode("span", { class: "summary-label" }, "Total Barang", -1)), createBaseVNode("strong", null, toDisplayString(table_1.value.length), 1)])]),
					createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: "summary-label" }, "Kekurangan", -1)), createBaseVNode("strong", null, toDisplayString(summary.value.shortage), 1)])]),
					createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [_cache[6] || (_cache[6] = createBaseVNode("span", { class: "summary-label" }, "Kelebihan", -1)), createBaseVNode("strong", null, toDisplayString(summary.value.excess), 1)])])
				]),
				createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, [_cache[7] || (_cache[7] = createBaseVNode("label", null, "Nomor OPNUM", -1)), withDirectives(createBaseVNode("input", {
					type: "text",
					class: "form-control",
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => headopnum.value.kdOpnum = $event),
					disabled: ""
				}, null, 512), [[vModelText, headopnum.value.kdOpnum]])]), createBaseVNode("div", _hoisted_15, [_cache[8] || (_cache[8] = createBaseVNode("label", null, "Tanggal", -1)), createVNode(unref(import_vue_flatpickr_min.default), {
					modelValue: headopnum.value.tglOpnum,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => headopnum.value.tglOpnum = $event),
					config: { dateFormat: "d-m-Y" },
					class: "form-control"
				}, null, 8, ["modelValue"])])]), createBaseVNode("button", {
					type: "button",
					class: "btn btn-primary save-opnum",
					onClick: _cache[2] || (_cache[2] = ($event) => simpanOpnum()),
					disabled: !table_1.value.length
				}, _cache[9] || (_cache[9] = [createBaseVNode("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					width: "18",
					height: "18",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, [
					createBaseVNode("path", { d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" }),
					createBaseVNode("polyline", { points: "17 21 17 13 7 13 7 21" }),
					createBaseVNode("polyline", { points: "7 3 7 8 15 8" })
				], -1), createTextVNode(" Simpan OPNUM ")]), 8, _hoisted_16)]), createBaseVNode("div", _hoisted_17, [createVNode(_component_v_client_table, {
					data: table_1.value,
					columns: columns.value,
					options: table_option.value
				}, {
					kdBarang: withCtx((props) => [createBaseVNode("span", _hoisted_18, toDisplayString(props.row.kdBarang), 1)]),
					nmBarang: withCtx((props) => [createBaseVNode("div", _hoisted_19, toDisplayString(props.row.nmBarang), 1)]),
					stokPersediaan: withCtx((props) => [createBaseVNode("span", _hoisted_20, toDisplayString(Number(props.row.stokPersediaan || 0).toLocaleString()), 1)]),
					namaKtg: withCtx((props) => [createBaseVNode("span", _hoisted_21, toDisplayString(props.row.namaKtg || "-"), 1)]),
					qty: withCtx((props) => [props.row.serial_enabled ? (openBlock(), createElementBlock("div", _hoisted_22, [
						withDirectives(createBaseVNode("textarea", {
							"onUpdate:modelValue": ($event) => serial_count.value[props.row.kdBarang] = $event,
							onInput: ($event) => updateSerialQty(props.row.kdBarang),
							class: "form-control",
							rows: "3",
							placeholder: "serial1\nserial2\nserial baru|harga pokok"
						}, null, 40, _hoisted_23), [[vModelText, serial_count.value[props.row.kdBarang]]]),
						createBaseVNode("div", _hoisted_24, "Jumlah: " + toDisplayString(item_now.value[props.row.kdBarang] || 0), 1),
						withDirectives(createBaseVNode("input", {
							type: "number",
							min: "0",
							"onUpdate:modelValue": ($event) => item_now.value[props.row.kdBarang] = $event,
							class: "form-control qty-input",
							placeholder: "Jumlah fisik"
						}, null, 8, _hoisted_25), [[vModelText, item_now.value[props.row.kdBarang]]])
					])) : withDirectives((openBlock(), createElementBlock("input", {
						key: 1,
						type: "text",
						class: "form-control qty-input",
						"onUpdate:modelValue": ($event) => item_now.value[props.row.kdBarang] = $event,
						onKeypress: onlyNumber
					}, null, 40, _hoisted_26)), [[vModelText, item_now.value[props.row.kdBarang]]])]),
					keterangan: withCtx((props) => [withDirectives(createBaseVNode("input", {
						type: "text",
						class: "form-control note-input",
						"onUpdate:modelValue": ($event) => keterangan.value[props.row.kdBarang] = $event,
						placeholder: "Catatan..."
					}, null, 8, _hoisted_27), [[vModelText, keterangan.value[props.row.kdBarang]]])]),
					selisih: withCtx((props) => [createBaseVNode("span", { class: normalizeClass(differenceClass(props.row)) }, toDisplayString(formatDifference(props.row)), 3)]),
					_: 1
				}, 8, [
					"data",
					"columns",
					"options"
				])])])])
			])]);
		};
	}
}, [["__scopeId", "data-v-94515a8f"]]);
//#endregion
export { opnumBarang_default as default };
