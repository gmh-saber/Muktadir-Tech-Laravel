import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Features/Index.jsx
function FeatureIcon({ icon }) {
	if (!icon) return null;
	const str = icon.trim();
	if (str.startsWith("<svg")) return /* @__PURE__ */ jsx("div", {
		className: "w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5",
		dangerouslySetInnerHTML: { __html: str }
	});
	if (str.startsWith("M") || str.startsWith("m") || str.length > 5 && /[0-9]/.test(str)) return /* @__PURE__ */ jsx("div", {
		className: "w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-xs",
		children: /* @__PURE__ */ jsx("svg", {
			className: "w-5 h-5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			viewBox: "0 0 24 24",
			children: /* @__PURE__ */ jsx("path", {
				strokeLinecap: "round",
				strokeLinejoin: "round",
				d: str
			})
		})
	});
	return /* @__PURE__ */ jsx("div", {
		className: "w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-lg shrink-0 shadow-xs",
		children: str
	});
}
function FeaturesIndex({ features }) {
	const [selected, setSelected] = useState([]);
	const [bulkAction, setBulkAction] = useState("");
	const toggleSelect = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const toggleAll = (e) => setSelected(e.target.checked ? (features || []).map((f) => f.id) : []);
	const handleBulk = () => {
		if (!bulkAction || selected.length === 0) return;
		if (bulkAction === "delete") {
			window.showConfirm(`Delete ${selected.length} feature(s)?`, () => {
				router.post("/admin/features/bulk", {
					ids: selected,
					bulk_action: bulkAction
				}, { onSuccess: () => {
					setSelected([]);
					setBulkAction("");
				} });
			});
			return;
		}
		router.post("/admin/features/bulk", {
			ids: selected,
			bulk_action: bulkAction
		}, { onSuccess: () => {
			setSelected([]);
			setBulkAction("");
		} });
	};
	const handleDelete = (feature) => {
		window.showConfirm(`Delete "${feature.title}"?`, () => {
			router.delete(`/admin/features/${feature.id}`);
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Features & Badges" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Features & Badges",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm text-gray-500",
					children: "Homepage feature badges displayed below the hero section."
				}), /* @__PURE__ */ jsxs("a", {
					href: "/admin/features/create",
					className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 shadow-xs",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
					}), "Add Feature"]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: [selected.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "px-5 py-3 border-b border-gray-50 bg-orange-50 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "text-sm font-medium text-orange-700",
							children: [selected.length, " selected"]
						}),
						/* @__PURE__ */ jsxs("select", {
							value: bulkAction,
							onChange: (e) => setBulkAction(e.target.value),
							className: "border border-orange-200 rounded-xl px-3 py-1.5 text-sm bg-white focus:outline-none",
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "",
									children: "Choose action…"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "activate",
									children: "Activate"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "deactivate",
									children: "Deactivate"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "delete",
									children: "Delete"
								})
							]
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: handleBulk,
							disabled: !bulkAction,
							className: "px-4 py-1.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white text-sm font-medium rounded-xl",
							children: "Apply"
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => setSelected([]),
							className: "text-sm text-gray-500 ml-auto",
							children: "Clear"
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "bg-gray-50/50",
							children: [/* @__PURE__ */ jsx("th", {
								className: "px-5 py-3 w-10",
								children: /* @__PURE__ */ jsx("input", {
									type: "checkbox",
									onChange: toggleAll,
									checked: selected.length === (features || []).length && (features || []).length > 0,
									className: "h-4 w-4 accent-orange-500"
								})
							}), [
								"Feature",
								"Position",
								"Status",
								"Actions"
							].map((h) => /* @__PURE__ */ jsx("th", {
								className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "Actions" ? "text-right" : ""}`,
								children: h
							}, h))]
						}) }), /* @__PURE__ */ jsx("tbody", {
							className: "divide-y divide-gray-50",
							children: (features || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: "5",
								className: "px-5 py-12 text-center text-gray-400",
								children: "No features found."
							}) }) : (features || []).map((feature) => /* @__PURE__ */ jsxs("tr", {
								className: `hover:bg-gray-50/50 transition-colors ${selected.includes(feature.id) ? "bg-orange-50/30" : ""}`,
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsx("input", {
											type: "checkbox",
											checked: selected.includes(feature.id),
											onChange: () => toggleSelect(feature.id),
											className: "h-4 w-4 accent-orange-500"
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ jsx(FeatureIcon, { icon: feature.icon }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
												className: "font-semibold text-gray-800",
												children: feature.title
											}), feature.subtitle && /* @__PURE__ */ jsx("p", {
												className: "text-xs text-gray-400",
												children: feature.subtitle
											})] })]
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5 text-gray-500",
										children: feature.position ?? 0
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsx("span", {
											className: `px-2.5 py-1 text-xs font-medium rounded-full ${feature.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`,
											children: feature.is_active ? "Active" : "Hidden"
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5 text-right",
										children: /* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-end gap-1.5",
											children: [/* @__PURE__ */ jsx("a", {
												href: `/admin/features/${feature.id}/edit`,
												className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
												children: "Edit"
											}), /* @__PURE__ */ jsx("button", {
												onClick: () => handleDelete(feature),
												className: "px-2.5 py-1 text-xs bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-medium transition-colors",
												children: "Delete"
											})]
										})
									})
								]
							}, feature.id))
						})]
					})
				})]
			})]
		})
	})] });
}
//#endregion
export { FeaturesIndex as default };
