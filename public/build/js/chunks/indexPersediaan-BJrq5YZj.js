import { B as openBlock, E as createVNode, K as resolveComponent, L as onMounted, Nt as toDisplayString, Q as withDirectives, S as createElementBlock, T as createTextVNode, Z as withCtx, a as init_runtime_dom_esm_bundler, b as createBlock, d as vModelText, g as Teleport, h as Fragment, ht as init_shared_esm_bundler, it as ref, j as init_runtime_core_esm_bundler, m as withModifiers, st as unref, t as useMeta, tt as init_reactivity_esm_bundler, v as computed, x as createCommentVNode, y as createBaseVNode } from "./use-meta-CmUwIrPP.js";
import { i as axios } from "../../assets/main-CV1RBejC.js";
import { n as E, r as init_jspdf_es_min, t as require_jspdf_plugin_autotable } from "./jspdf.plugin.autotable-BxxvfLl7.js";
import { t as hooks } from "./moment-DHGdmE-4.js";
//#region resources/js/src/views/master/indexPersediaan.vue
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
init_jspdf_es_min();
require_jspdf_plugin_autotable();
var _hoisted_1 = { class: "layout-px-spacing" };
var _hoisted_2 = { class: "row layout-top-spacing" };
var _hoisted_3 = { class: "col-12 layout-spacing" };
var _hoisted_4 = { class: "panel br-6" };
var _hoisted_5 = { class: "custom-table panel-body p-0" };
var _hoisted_6 = { class: "d-flex flex-wrap justify-content-center justify-content-sm-start px-3 pt-3 pb-0" };
var _hoisted_7 = ["disabled"];
var _hoisted_8 = ["disabled"];
var _hoisted_9 = { class: "px-3 py-3" };
var _hoisted_10 = { class: "mb-3" };
var _hoisted_11 = ["disabled"];
var _hoisted_12 = {
	key: 0,
	class: "alert alert-danger",
	role: "alert"
};
var _hoisted_13 = { class: "mb-1" };
var _hoisted_14 = {
	key: 0,
	class: "mb-1 text-warning"
};
var _hoisted_15 = {
	key: 1,
	class: "mb-1 text-danger"
};
var _hoisted_16 = {
	key: 2,
	class: "mb-1 text-warning"
};
var _hoisted_17 = ["max", "disabled"];
var _hoisted_18 = ["disabled"];
var _hoisted_19 = {
	key: 0,
	class: "alert alert-danger mt-2",
	role: "alert"
};
var _hoisted_20 = { class: "mb-1" };
var _hoisted_21 = {
	key: 0,
	class: "alert alert-warning mb-0",
	role: "alert"
};
var _hoisted_22 = { key: 0 };
var _hoisted_23 = { key: 1 };
var _hoisted_24 = {
	key: 0,
	class: "px-3 py-2"
};
var _hoisted_25 = {
	key: 1,
	class: "alert alert-danger mx-3",
	role: "alert"
};
var _hoisted_26 = { style: {
	"white-space": "pre-line",
	"overflow-wrap": "anywhere"
} };
var _hoisted_27 = { class: "custom-dropdown dropdown btn-group" };
var _hoisted_28 = { class: "dropdown-menu dropdown-menu-end" };
var _hoisted_29 = ["onClick"];
var _hoisted_30 = ["onClick"];
var _sfc_main = {
	__name: "indexPersediaan",
	setup(__props) {
		useMeta({ title: "Persediaan" });
		const columns = ref([
			"kdPersediaan",
			"nmPersediaan",
			"stokPersediaan",
			"satuanPersediaan",
			"namaKtg",
			"lastPrice",
			"salePrice",
			"nilai_tersedia",
			"nilai_fifo",
			"serial_list",
			"action"
		]);
		const items = ref([]);
		const loading = ref(false);
		const loadError = ref("");
		const currentValuation = ref(null);
		const currentLoading = ref(false);
		const currentError = ref("");
		const today = hooks().format("YYYY-MM-DD");
		const valuationDate = ref(today);
		const valuation = ref(null);
		const valuationLoading = ref(false);
		const valuationError = ref("");
		const currentStockChanged = computed(() => {
			if (!currentValuation.value || loading.value || loadError.value) return false;
			const quantities = new Map(currentValuation.value.data.map((item) => [item.kdPersediaan, item.quantity]));
			return quantities.size !== items.value.length || items.value.some((item) => !quantities.has(item.kdPersediaan) || Math.abs(Number(item.stokPersediaan) - quantities.get(item.kdPersediaan)) > 1e-5);
		});
		const valuedItems = computed(() => {
			const values = new Map((valuation.value?.data || []).map((item) => [item.kdPersediaan, item.fifo_value]));
			const current = new Map((currentValuation.value?.data || []).map((item) => [item.kdPersediaan, item]));
			return items.value.map((item) => ({
				...item,
				stokPersediaan: current.get(item.kdPersediaan)?.quantity ?? item.stokPersediaan,
				current_value: current.get(item.kdPersediaan) || null,
				nilai_fifo: values.has(item.kdPersediaan) ? values.get(item.kdPersediaan) : null
			}));
		});
		const formatMoney = (value) => Number(value).toLocaleString("id-ID", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		});
		const currentItemLabel = (item) => {
			if (!item) return "Belum dihitung";
			if (item.value === null) return `Tidak dapat dihitung (${{
				invalid_stock: "Stok negatif",
				invalid_fifo_date: "Tanggal FIFO tidak valid",
				invalid_fifo_price: "Harga FIFO tidak valid",
				missing_price: "Harga beli terakhir belum tersedia"
			}[item.status] || "data FIFO tidak valid"})`;
			return `${formatMoney(item.value)}${item.status === "estimated" ? " (estimasi)" : ""}`;
		};
		const table_option = ref({
			perPage: 10,
			perPageValues: [
				5,
				10,
				20,
				50
			],
			skin: "table table-hover",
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
			headings: {
				nilai_tersedia: "Nilai Stok Tersedia Saat Ini",
				nilai_fifo: "Nilai FIFO per Tanggal",
				serial_list: "Serial Number Tersedia Saat Ini"
			},
			sortable: [
				"kdPersediaan",
				"nmPersediaan",
				"stokPersediaan",
				"satuanPersediaan",
				"namaKtg",
				"lastPrice",
				"salePrice"
			],
			sortIcon: {
				base: "sort-icon-none",
				up: "sort-icon-asc",
				down: "sort-icon-desc"
			},
			resizableColumns: true
		});
		onMounted(() => {
			refreshCurrentStock();
			loadValuation();
		});
		const refreshCurrentStock = async () => {
			currentLoading.value = true;
			currentError.value = "";
			currentValuation.value = null;
			try {
				await bind_data();
				const response = await axios.get("/api/stok/nilai-tersedia");
				currentValuation.value = response.data;
			} catch (error) {
				currentError.value = error.response?.data?.message || "Gagal menghitung nilai stok tersedia.";
			} finally {
				currentLoading.value = false;
			}
		};
		const loadValuation = async () => {
			valuationLoading.value = true;
			valuationError.value = "";
			valuation.value = null;
			try {
				const response = await axios.get("/api/stok/nilai-fifo", { params: { date: valuationDate.value } });
				valuation.value = response.data;
			} catch (error) {
				valuationError.value = error.response?.data?.message || "Gagal menghitung nilai FIFO.";
			} finally {
				valuationLoading.value = false;
			}
		};
		const bind_data = async () => {
			loading.value = true;
			loadError.value = "";
			try {
				const response = await axios.get("/api/stok/serial");
				items.value = response.data.data.map((item) => ({
					...item,
					serial_list: item.serial_numbers.length ? item.serial_numbers.join("\n") : Number(item.serial_enabled) === 1 ? "Tidak ada serial tersedia" : "Tidak menggunakan serial"
				}));
			} catch (error) {
				loadError.value = error.response?.data?.message || "Gagal memuat persediaan dan serial number.";
			} finally {
				loading.value = false;
			}
		};
		const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
		const export_table = (type) => {
			let cols = columns.value.filter((d) => d != "profile" && d != "action");
			let records = valuedItems.value.map((item) => ({
				...item,
				nilai_tersedia: currentItemLabel(item.current_value),
				nilai_fifo: item.nilai_fifo === null ? "Tidak dapat dihitung" : formatMoney(item.nilai_fifo)
			}));
			if (type == "csv") {
				let coldelimiter = ",";
				let linedelimiter = "\n";
				let result = cols.map((d) => {
					return capitalize(d);
				}).join(coldelimiter);
				result += linedelimiter;
				records.map((item) => {
					cols.map((d, index) => {
						if (index > 0) result += coldelimiter;
						let val = item[d] ? item[d] : "";
						result += val;
					});
					result += linedelimiter;
				});
				if (result == null) return;
				if (!result.match(/^data:text\/csv/i) && !window.navigator.msSaveOrOpenBlob) {
					var data = "data:application/csv;charset=utf-8," + encodeURIComponent(result);
					var link = document.createElement("a");
					link.setAttribute("href", data);
					link.setAttribute("download", "table.csv");
					link.click();
				} else {
					var blob = new Blob([result]);
					if (window.navigator.msSaveOrOpenBlob) window.navigator.msSaveBlob(blob, "table.csv");
				}
			} else if (type == "print") {
				var rowhtml = "<p>table</p>";
				rowhtml += "<p>" + escapeHtml(currentValuationLabel()) + "</p>";
				rowhtml += "<p>" + escapeHtml(valuationLabel()) + "</p>";
				rowhtml += "<table style=\"width: 100%; \" cellpadding=\"0\" cellcpacing=\"0\"><thead><tr style=\"color: #515365; background: #eff5ff; -webkit-print-color-adjust: exact; print-color-adjust: exact; \"> ";
				cols.map((d) => {
					rowhtml += "<th>" + capitalize(d) + "</th>";
				});
				rowhtml += "</tr></thead>";
				rowhtml += "<tbody>";
				records.map((item) => {
					rowhtml += "<tr>";
					cols.map((d) => {
						let val = item[d] ?? "";
						rowhtml += "<td>" + escapeHtml(val).replace(/\n/g, "<br>") + "</td>";
					});
					rowhtml += "</tr>";
				});
				rowhtml += "<style>body {font-family:Arial; color:#495057;}p{text-align:center;font-size:18px;font-weight:bold;margin:15px;}table{ border-collapse: collapse; border-spacing: 0; }th,td{font-size:12px;text-align:left;padding: 4px;}th{padding:8px 4px;}tr:nth-child(2n-1){background:#f7f7f7; }</style>";
				rowhtml += "</tbody></table>";
				var winPrint = window.open("", "", "left=0,top=0,width=1000,height=600,toolbar=0,scrollbars=0,status=0");
				winPrint.document.write("<title>Print</title>" + rowhtml);
				winPrint.document.close();
				winPrint.focus();
				winPrint.print();
			} else if (type == "pdf") {
				cols = cols.map((d) => {
					return {
						header: capitalize(d),
						dataKey: d
					};
				});
				const doc = new E("l", "pt", cols.length > 10 ? "a3" : "a4");
				doc.setFontSize(10);
				const summaryLines = doc.splitTextToSize(`${currentValuationLabel()}\n${valuationLabel()}`, doc.internal.pageSize.getWidth() - 80);
				doc.text(summaryLines, 40, 45);
				doc.autoTable({
					headStyles: {
						fillColor: "#eff5ff",
						textColor: "#515365"
					},
					columns: cols,
					body: records,
					styles: { overflow: "linebreak" },
					pageBreak: "auto",
					margin: { top: 55 + summaryLines.length * 12 },
					didDrawPage: () => {
						doc.text("Export Table", cols.length > 10 ? 535 : 365, 30);
					}
				});
				doc.save("table.pdf");
			}
		};
		const capitalize = (text) => {
			if (text === "serial_list") return "Serial Number Tersedia";
			if (text === "nilai_tersedia") return "Nilai Stok Tersedia Saat Ini";
			if (text === "nilai_fifo") return "Nilai FIFO per Tanggal";
			return text.replace("_", " ").replace("-", " ").toLowerCase().split(" ").map((s) => s.charAt(0).toUpperCase() + s.substring(1)).join(" ");
		};
		const currentValuationLabel = () => {
			if (!currentValuation.value) return "Nilai stok tersedia belum dihitung";
			return `${currentValuation.value.complete ? "Total nilai stok tersedia saat ini" : "Subtotal stok tersedia (belum lengkap)"}: Rp ${formatMoney(currentValuation.value.subtotal)}. Barang estimasi: ${currentValuation.value.estimated_count}; belum dapat dinilai: ${currentValuation.value.incomplete_count}.`;
		};
		const valuationLabel = () => {
			if (!valuation.value) return "Nilai FIFO belum tersedia";
			return `${valuation.value.complete ? "Total nilai FIFO" : "Subtotal FIFO yang dapat dihitung (belum lengkap)"} per ${valuation.value.date}: Rp ${formatMoney(valuation.value.subtotal)}. Rekonstruksi dari data yang tersedia.`;
		};
		const view_row = (item) => {
			alert("ID: " + item.kdBarang + ", Name: " + item.nmBarang);
		};
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			const _component_v_client_table = resolveComponent("v-client-table");
			return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createBlock(Teleport, { to: "#breadcrumb" }, [_cache[3] || (_cache[3] = createBaseVNode("ul", { class: "navbar-nav flex-row" }, [createBaseVNode("li", null, [createBaseVNode("div", { class: "page-header" }, [createBaseVNode("nav", {
				class: "breadcrumb-one",
				"aria-label": "breadcrumb"
			}, [createBaseVNode("ol", { class: "breadcrumb" }, [createBaseVNode("li", { class: "breadcrumb-item" }, "Master"), createBaseVNode("li", {
				class: "breadcrumb-item active",
				"aria-current": "page"
			}, [createBaseVNode("span", null, "Persediaan")])])])])])], -1))])), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [
				createBaseVNode("div", _hoisted_6, [
					createBaseVNode("button", {
						variant: "primary",
						class: "btn m-1 btn-primary",
						disabled: loading.value || !!loadError.value,
						onClick: _cache[0] || (_cache[0] = ($event) => export_table("print"))
					}, "Print", 8, _hoisted_7),
					createBaseVNode("button", {
						variant: "primary",
						class: "btn m-1 btn-primary",
						disabled: loading.value || !!loadError.value,
						onClick: _cache[1] || (_cache[1] = ($event) => export_table("pdf"))
					}, "PDF", 8, _hoisted_8),
					createVNode(_component_router_link, {
						class: "btn m-1 btn-outline-primary",
						to: "/tracking-serial"
					}, {
						default: withCtx(() => _cache[4] || (_cache[4] = [createTextVNode("Tracking Serial")])),
						_: 1
					})
				]),
				createBaseVNode("div", _hoisted_9, [
					createBaseVNode("div", _hoisted_10, [createBaseVNode("button", {
						class: "btn btn-outline-primary btn-sm mb-2",
						type: "button",
						disabled: currentLoading.value,
						onClick: refreshCurrentStock
					}, toDisplayString(currentLoading.value ? "Menghitung..." : "Perbarui stok tersedia"), 9, _hoisted_11), currentError.value ? (openBlock(), createElementBlock("div", _hoisted_12, toDisplayString(currentError.value), 1)) : currentValuation.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
						createBaseVNode("p", _hoisted_13, [createBaseVNode("strong", null, toDisplayString(currentValuation.value.complete ? "Total nilai stok tersedia saat ini" : "Subtotal nilai stok tersedia (belum lengkap)") + ": Rp " + toDisplayString(formatMoney(currentValuation.value.subtotal)), 1)]),
						currentValuation.value.estimated_count ? (openBlock(), createElementBlock("p", _hoisted_14, toDisplayString(currentValuation.value.estimated_count) + " barang ditaksir karena jumlah FIFO berbeda dari stok tersedia.", 1)) : createCommentVNode("", true),
						currentValuation.value.incomplete_count ? (openBlock(), createElementBlock("p", _hoisted_15, toDisplayString(currentValuation.value.incomplete_count) + " barang belum dapat dinilai karena harga atau data stok FIFO bermasalah.", 1)) : createCommentVNode("", true),
						currentStockChanged.value ? (openBlock(), createElementBlock("p", _hoisted_16, "Persediaan berubah saat data dimuat. Perbarui stok tersedia untuk menyamakan daftar dan serial.")) : createCommentVNode("", true),
						_cache[5] || (_cache[5] = createBaseVNode("small", null, "Selisih tanpa FIFO ditaksir dengan harga beli terakhir. Jika FIFO berlebih, digunakan lapisan terbaru. Nilai estimasi bukan saldo jurnal.", -1))
					], 64)) : createCommentVNode("", true)]),
					createBaseVNode("form", {
						class: "d-flex flex-wrap align-items-end gap-2",
						onSubmit: withModifiers(loadValuation, ["prevent"])
					}, [createBaseVNode("div", null, [_cache[6] || (_cache[6] = createBaseVNode("label", {
						for: "valuation-date",
						class: "form-label"
					}, "Tanggal nilai FIFO", -1)), withDirectives(createBaseVNode("input", {
						id: "valuation-date",
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => valuationDate.value = $event),
						type: "date",
						class: "form-control",
						max: unref(today),
						required: "",
						disabled: valuationLoading.value
					}, null, 8, _hoisted_17), [[vModelText, valuationDate.value]])]), createBaseVNode("button", {
						class: "btn btn-primary",
						type: "submit",
						disabled: valuationLoading.value
					}, toDisplayString(valuationLoading.value ? "Menghitung..." : "Hitung nilai"), 9, _hoisted_18)], 32),
					_cache[8] || (_cache[8] = createBaseVNode("p", { class: "mt-2 mb-1" }, "Nilai FIFO adalah rekonstruksi dari data yang masih tersedia, bukan saldo jurnal. Transaksi yang telah diubah atau dihapus tidak dapat dipastikan. Stok dan serial pada tabel menunjukkan kondisi saat ini.", -1)),
					valuationError.value ? (openBlock(), createElementBlock("div", _hoisted_19, toDisplayString(valuationError.value), 1)) : valuation.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("p", _hoisted_20, [createBaseVNode("strong", null, toDisplayString(valuation.value.complete ? "Total nilai FIFO" : "Subtotal FIFO yang dapat dihitung") + " per " + toDisplayString(valuation.value.date) + ": Rp " + toDisplayString(formatMoney(valuation.value.subtotal)), 1)]), !valuation.value.complete ? (openBlock(), createElementBlock("div", _hoisted_21, [
						createTextVNode(" Nilai belum lengkap: " + toDisplayString(valuation.value.incomplete_count) + " barang memiliki stok atau riwayat FIFO yang tidak cocok atau tidak dapat dipastikan. ", 1),
						valuation.value.orphan_layers ? (openBlock(), createElementBlock("span", _hoisted_22, " Ada lapisan FIFO tanpa barang persediaan.")) : createCommentVNode("", true),
						valuation.value.orphan_movements ? (openBlock(), createElementBlock("span", _hoisted_23, " Ada mutasi tanpa lapisan FIFO.")) : createCommentVNode("", true),
						_cache[7] || (_cache[7] = createTextVNode(" Periksa data sebelum membandingkan dengan neraca. "))
					])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
				]),
				loading.value ? (openBlock(), createElementBlock("div", _hoisted_24, "Memuat persediaan...")) : loadError.value ? (openBlock(), createElementBlock("div", _hoisted_25, [createTextVNode(toDisplayString(loadError.value) + " ", 1), createBaseVNode("button", {
					class: "btn btn-sm btn-outline-danger",
					onClick: bind_data
				}, "Coba lagi")])) : (openBlock(), createBlock(_component_v_client_table, {
					key: 2,
					data: valuedItems.value,
					columns: columns.value,
					options: table_option.value
				}, {
					lastPrice: withCtx((props) => [createTextVNode(toDisplayString(Number(props.row.lastPrice).toLocaleString()), 1)]),
					salePrice: withCtx((props) => [createTextVNode(toDisplayString(Number(props.row.salePrice).toLocaleString()), 1)]),
					nilai_tersedia: withCtx((props) => [createTextVNode(toDisplayString(currentItemLabel(props.row.current_value)), 1)]),
					nilai_fifo: withCtx((props) => [createTextVNode(toDisplayString(props.row.nilai_fifo === null ? "Tidak dapat dihitung" : formatMoney(props.row.nilai_fifo)), 1)]),
					serial_list: withCtx((props) => [createBaseVNode("span", _hoisted_26, toDisplayString(props.row.serial_list), 1)]),
					action: withCtx((props) => [createBaseVNode("div", _hoisted_27, [_cache[9] || (_cache[9] = createBaseVNode("div", {
						class: "btn-group",
						href: "#",
						role: "button",
						id: "pendingTask",
						"data-bs-toggle": "dropdown",
						"aria-haspopup": "true",
						"aria-expanded": "false"
					}, [createBaseVNode("div", {
						role: "group",
						class: "btn-group"
					}, [createBaseVNode("div", { class: "dropdown b-dropdown custom-dropdown show btn-group" }, [createBaseVNode("a", { class: "btn dropdown-toggle btn-dark" }, [createBaseVNode("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						width: "24",
						height: "24",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						class: "feather feather-chevron-down"
					}, [createBaseVNode("polyline", { points: "6 9 12 15 18 9" })])])])])], -1)), createBaseVNode("ul", _hoisted_28, [createBaseVNode("li", null, [createBaseVNode("a", {
						href: "javascript:void(0);",
						class: "dropdown-item",
						onClick: ($event) => view_row(props.row)
					}, " Edit ", 8, _hoisted_29)]), createBaseVNode("li", null, [createBaseVNode("a", {
						href: "javascript:void(0);",
						class: "dropdown-item",
						onClick: ($event) => view_row(props.row)
					}, " Delete ", 8, _hoisted_30)])])])]),
					_: 1
				}, 8, [
					"data",
					"columns",
					"options"
				]))
			])])])])]);
		};
	}
};
//#endregion
export { _sfc_main as default };
