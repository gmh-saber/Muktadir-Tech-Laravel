import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Fragment as Fragment$1, useState } from "react";
//#region resources/js/Pages/Admin/Inventory/Index.jsx
function Icon({ d, size = 15, className = "" }) {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: `shrink-0 ${className}`,
		children: /* @__PURE__ */ jsx("path", { d })
	});
}
function SummaryCard({ label, value, color, iconD }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3",
		children: [/* @__PURE__ */ jsx("div", {
			className: "p-2.5 rounded-xl shrink-0",
			style: { background: `${color}18` },
			children: /* @__PURE__ */ jsx("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: color,
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ jsx("path", { d: iconD })
			})
		}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
			className: "text-xl font-bold text-gray-900",
			children: value
		}), /* @__PURE__ */ jsx("p", {
			className: "text-[11px] text-gray-400 uppercase tracking-wide font-medium",
			children: label
		})] })]
	});
}
function StockAlert({ qty }) {
	if (qty <= 0) return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-full bg-red-50 text-red-600 border border-red-200",
		children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-red-500" }), "OUT OF STOCK"]
	});
	if (qty <= 5) return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-full bg-amber-50 text-amber-600 border border-amber-200",
		children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400" }), "LOW STOCK"]
	});
	return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-full bg-green-50 text-green-700 border border-green-200",
		children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-green-500" }), "IN STOCK"]
	});
}
function StockEditor({ product }) {
	const [editing, setEditing] = useState(false);
	const [val, setVal] = useState(String(product.stock_quantity ?? 0));
	const save = () => {
		router.patch(`/admin/inventory/${product.id}/stock`, { stock_quantity: parseInt(val, 10) }, {
			preserveScroll: true,
			onSuccess: () => setEditing(false)
		});
	};
	if (editing) return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center gap-1.5",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "number",
				value: val,
				onChange: (e) => setVal(e.target.value),
				min: "0",
				className: "w-20 border border-orange-300 rounded-lg px-2 py-1 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-orange-300 text-center",
				onKeyDown: (e) => {
					if (e.key === "Enter") save();
					if (e.key === "Escape") setEditing(false);
				},
				autoFocus: true
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: save,
				className: "p-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors",
				title: "Save",
				children: /* @__PURE__ */ jsx(Icon, {
					d: "M5 13l4 4L19 7",
					size: 12
				})
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: () => setEditing(false),
				className: "p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-lg transition-colors",
				title: "Cancel",
				children: /* @__PURE__ */ jsx(Icon, {
					d: "M6 18L18 6M6 6l12 12",
					size: 12
				})
			})
		]
	});
	return /* @__PURE__ */ jsxs("button", {
		onClick: () => setEditing(true),
		className: "text-sm font-bold text-gray-800 hover:text-orange-600 flex items-center gap-1.5 group transition-colors",
		children: [product.stock_quantity ?? 0, /* @__PURE__ */ jsx(Icon, {
			d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",
			size: 11,
			className: "text-gray-300 group-hover:text-orange-400 transition-colors"
		})]
	});
}
function VariantStockEditor({ variant }) {
	const [editing, setEditing] = useState(false);
	const [val, setVal] = useState(String(variant.stock ?? 0));
	const save = () => {
		router.patch(`/admin/inventory/variant/${variant.id}/stock`, { stock: parseInt(val, 10) }, {
			preserveScroll: true,
			onSuccess: () => setEditing(false)
		});
	};
	if (editing) return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center gap-1.5",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "number",
				value: val,
				onChange: (e) => setVal(e.target.value),
				min: "0",
				className: "w-18 border border-orange-300 rounded-lg px-2 py-1 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-300 text-center bg-white",
				onKeyDown: (e) => {
					if (e.key === "Enter") save();
					if (e.key === "Escape") setEditing(false);
				},
				autoFocus: true
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: save,
				className: "p-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors cursor-pointer",
				title: "Save",
				children: /* @__PURE__ */ jsx(Icon, {
					d: "M5 13l4 4L19 7",
					size: 11
				})
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: () => setEditing(false),
				className: "p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-lg transition-colors cursor-pointer",
				title: "Cancel",
				children: /* @__PURE__ */ jsx(Icon, {
					d: "M6 18L18 6M6 6l12 12",
					size: 11
				})
			})
		]
	});
	return /* @__PURE__ */ jsxs("button", {
		onClick: () => setEditing(true),
		className: "text-xs font-bold text-gray-800 hover:text-orange-600 flex items-center gap-1.5 group transition-colors cursor-pointer",
		children: [variant.stock ?? 0, /* @__PURE__ */ jsx(Icon, {
			d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",
			size: 10,
			className: "text-gray-300 group-hover:text-orange-400 transition-colors"
		})]
	});
}
function InventoryIndex({ products, categories, q, category, stock_level, summary }) {
	const { props } = usePage();
	const sym = props.app?.currency_symbol || "৳";
	const [search, setSearch] = useState(q || "");
	const [catFilter, setCatFilter] = useState(category || "");
	const [levelFilter, setLevelFilter] = useState(stock_level || "");
	const [expanded, setExpanded] = useState({});
	const toggleExpand = (id) => setExpanded((prev) => ({
		...prev,
		[id]: !prev[id]
	}));
	const handleFilter = (overrides = {}) => {
		router.get("/admin/inventory", {
			q: search,
			category: catFilter,
			stock_level: levelFilter,
			...overrides
		}, { preserveState: true });
	};
	const outCount = summary?.out_stock ?? (products.data || []).filter((p) => (p.stock_quantity ?? 0) <= 0).length;
	const lowCount = summary?.low_stock ?? (products.data || []).filter((p) => (p.stock_quantity ?? 0) > 0 && (p.stock_quantity ?? 0) <= 5).length;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Stock & Inventory Master" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-xl font-bold text-gray-900",
						children: "Stock & Inventory Master"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-sm text-gray-400 mt-0.5",
						children: "Monitor, filter, and quick-edit product stock levels."
					})] }), /* @__PURE__ */ jsxs("a", {
						href: "/admin/products/create",
						className: "px-3.5 py-2 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-xl transition-colors flex items-center gap-1.5 shadow-sm shadow-orange-200 self-start sm:self-auto",
						children: [/* @__PURE__ */ jsx("svg", {
							width: "14",
							height: "14",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
						}), "Add Product"]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ jsx(SummaryCard, {
							label: "Total Products",
							value: (summary?.total ?? 0).toLocaleString(),
							color: "#6366f1",
							iconD: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
						}),
						/* @__PURE__ */ jsx(SummaryCard, {
							label: "In Stock",
							value: (summary?.in_stock ?? 0).toLocaleString(),
							color: "#10b981",
							iconD: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"
						}),
						/* @__PURE__ */ jsx(SummaryCard, {
							label: "Low Stock",
							value: lowCount.toLocaleString(),
							color: "#f59e0b",
							iconD: "M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
						}),
						/* @__PURE__ */ jsx(SummaryCard, {
							label: "Out of Stock",
							value: outCount.toLocaleString(),
							color: "#ef4444",
							iconD: "M18 6L6 18M6 6l12 12"
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm p-4",
					children: /* @__PURE__ */ jsx("form", {
						onSubmit: (e) => {
							e.preventDefault();
							handleFilter();
						},
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-2.5 items-center",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "relative flex-1 min-w-[200px]",
									children: [/* @__PURE__ */ jsx(Icon, {
										d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
										size: 13,
										className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
									}), /* @__PURE__ */ jsx("input", {
										value: search,
										onChange: (e) => setSearch(e.target.value),
										placeholder: "Search by name, code or SKU...",
										className: "w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
									})]
								}),
								/* @__PURE__ */ jsxs("select", {
									value: catFilter,
									onChange: (e) => {
										setCatFilter(e.target.value);
										handleFilter({ category: e.target.value });
									},
									className: "border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white text-gray-600 min-w-[150px]",
									children: [/* @__PURE__ */ jsx("option", {
										value: "",
										children: "All Categories"
									}), (categories || []).map((c) => /* @__PURE__ */ jsx("option", {
										value: c.id,
										children: c.name
									}, c.id))]
								}),
								/* @__PURE__ */ jsxs("select", {
									value: levelFilter,
									onChange: (e) => {
										setLevelFilter(e.target.value);
										handleFilter({ stock_level: e.target.value });
									},
									className: "border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white text-gray-600 min-w-[160px]",
									children: [
										/* @__PURE__ */ jsx("option", {
											value: "",
											children: "All Stock Levels"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "out",
											children: "Out of Stock"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "low",
											children: "Low Stock (≤5)"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "in",
											children: "In Stock (>5)"
										})
									]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "submit",
									className: "flex items-center gap-1.5 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-orange-200",
									children: [/* @__PURE__ */ jsx(Icon, {
										d: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z",
										size: 13
									}), "Filter"]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
					children: [/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
								className: "bg-gray-50/70 border-b border-gray-100",
								children: [
									"PRODUCT INFO",
									"CATEGORY",
									"SKU",
									"TYPE",
									"BASE PRICE",
									"CURRENT STOCK",
									"STATUS ALERT",
									"ACTIONS"
								].map((h) => /* @__PURE__ */ jsx("th", {
									className: `px-4 py-3.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-left ${h === "ACTIONS" ? "text-right" : ""}`,
									children: h
								}, h))
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: (products.data || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: "8",
									className: "px-5 py-16 text-center",
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex flex-col items-center gap-3 text-gray-300",
										children: [/* @__PURE__ */ jsx(Icon, {
											d: "M9 17H5a2 2 0 00-2 2M9 17h6M9 17V5a2 2 0 012-2h2a2 2 0 012 2v12m0 0h4a2 2 0 012 2",
											size: 40
										}), /* @__PURE__ */ jsx("p", {
											className: "text-gray-400 text-sm",
											children: "No products match your filter."
										})]
									})
								}) }) : (products.data || []).map((product) => {
									const isVariable = product.has_variants || product.product_type === "variable";
									const qty = product.stock_quantity ?? 0;
									const isExpanded = !!expanded[product.id];
									const variantCount = product.variants?.length || 0;
									return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("tr", {
										className: `hover:bg-gray-50/50 transition-colors ${qty <= 0 ? "bg-red-50/20" : qty <= 5 ? "bg-amber-50/20" : ""}`,
										children: [
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5",
												children: /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-3",
													children: [product.primary_image ? /* @__PURE__ */ jsx("img", {
														src: product.primary_image.startsWith("http") ? product.primary_image : `/${product.primary_image}`,
														alt: "",
														className: "h-10 w-10 rounded-xl object-cover border border-gray-100 shrink-0"
													}) : /* @__PURE__ */ jsx("div", {
														className: "h-10 w-10 rounded-xl bg-gray-100 shrink-0 flex items-center justify-center",
														children: /* @__PURE__ */ jsx(Icon, {
															d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
															size: 14,
															className: "text-gray-300"
														})
													}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
														className: "font-semibold text-gray-800 text-sm leading-tight",
														children: product.name
													}), product.is_published ? /* @__PURE__ */ jsx("span", {
														className: "text-[10px] text-green-600 font-semibold",
														children: "● Published"
													}) : /* @__PURE__ */ jsx("span", {
														className: "text-[10px] text-gray-400 font-semibold",
														children: "○ Draft"
													})] })]
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5 text-xs text-gray-500",
												children: product.category?.name || "—"
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5",
												children: /* @__PURE__ */ jsx("span", {
													className: "text-xs font-mono text-gray-600 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-lg",
													children: product.sku || "—"
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5",
												children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
													className: `text-[11px] font-bold uppercase px-2 py-0.5 rounded-lg ${isVariable ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-500"}`,
													children: isVariable ? "VARIABLE" : "SIMPLE"
												}), isVariable && variantCount > 0 && /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => toggleExpand(product.id),
													className: "mt-1 flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer",
													children: [
														/* @__PURE__ */ jsx(Icon, {
															d: isExpanded ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7",
															size: 11
														}),
														isExpanded ? "Hide" : "Variants",
														" (",
														variantCount,
														")"
													]
												})] })
											}),
											/* @__PURE__ */ jsxs("td", {
												className: "px-4 py-3.5 font-bold text-gray-900 text-sm",
												children: [sym, Number(product.regular_price).toLocaleString()]
											}),
											/* @__PURE__ */ jsxs("td", {
												className: "px-4 py-3.5",
												children: [/* @__PURE__ */ jsx(StockEditor, { product }), isVariable && variantCount > 0 && /* @__PURE__ */ jsx("span", {
													className: "block text-[10px] text-gray-400 mt-0.5",
													children: "Total stock"
												})]
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5",
												children: /* @__PURE__ */ jsx(StockAlert, { qty })
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3.5 text-right",
												children: /* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-end gap-1.5",
													children: [/* @__PURE__ */ jsx("a", {
														href: `/admin/products/${product.id}/edit`,
														className: "p-1.5 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors",
														title: "Edit Product",
														children: /* @__PURE__ */ jsx(Icon, {
															d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",
															size: 14
														})
													}), /* @__PURE__ */ jsx("a", {
														href: `/products/${product.slug || product.id}`,
														target: "_blank",
														className: "p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors",
														title: "View on Storefront",
														children: /* @__PURE__ */ jsx(Icon, {
															d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
															size: 14
														})
													})]
												})
											})
										]
									}), isVariable && variantCount > 0 && isExpanded && /* @__PURE__ */ jsx("tr", {
										className: "bg-blue-50/20 border-b border-gray-100",
										children: /* @__PURE__ */ jsx("td", {
											colSpan: "8",
											className: "px-6 py-4",
											children: /* @__PURE__ */ jsxs("div", {
												className: "bg-white rounded-xl border border-blue-100 p-4 shadow-xs",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-blue-500" }), /* @__PURE__ */ jsxs("h4", {
															className: "text-xs font-bold text-gray-800 uppercase tracking-wider",
															children: [
																product.name,
																" — Variant Stock Breakdown (",
																variantCount,
																" options)"
															]
														})]
													}), /* @__PURE__ */ jsx("span", {
														className: "text-[11px] text-gray-400 font-medium",
														children: "Click any variant's stock number to edit live"
													})]
												}), /* @__PURE__ */ jsx("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5",
													children: product.variants.map((variant) => /* @__PURE__ */ jsxs("div", {
														className: `p-2.5 rounded-xl border flex items-center justify-between gap-2.5 transition-all ${(variant.stock ?? 0) <= 0 ? "bg-red-50/40 border-red-200/80" : (variant.stock ?? 0) <= 5 ? "bg-amber-50/40 border-amber-200/80" : "bg-gray-50/60 border-gray-100 hover:border-gray-200"}`,
														children: [/* @__PURE__ */ jsxs("div", {
															className: "flex items-center gap-2 min-w-0",
															children: [variant.color_code ? /* @__PURE__ */ jsx("span", {
																className: "w-4 h-4 rounded-full border border-black/10 shrink-0 shadow-xs",
																style: { backgroundColor: variant.color_code }
															}) : /* @__PURE__ */ jsx("span", {
																className: "w-4 h-4 rounded-full bg-gray-200 text-[9px] font-bold text-gray-500 flex items-center justify-center shrink-0",
																children: variant.type?.[0] || "V"
															}), /* @__PURE__ */ jsxs("div", {
																className: "truncate",
																children: [/* @__PURE__ */ jsx("p", {
																	className: "text-xs font-bold text-gray-800 truncate",
																	children: variant.value
																}), /* @__PURE__ */ jsxs("p", {
																	className: "text-[10px] text-gray-500 font-medium",
																	children: [variant.type, variant.sale_price ? /* @__PURE__ */ jsxs("span", {
																		className: "ml-1 font-bold text-emerald-600",
																		children: [
																			sym,
																			variant.sale_price,
																			variant.regular_price && /* @__PURE__ */ jsxs("span", {
																				className: "line-through text-gray-400 ml-1 font-normal",
																				children: [sym, variant.regular_price]
																			})
																		]
																	}) : variant.regular_price ? /* @__PURE__ */ jsxs("span", {
																		className: "ml-1 font-bold text-gray-700",
																		children: [sym, variant.regular_price]
																	}) : variant.price_delta ? /* @__PURE__ */ jsxs("span", {
																		className: "ml-1 text-orange-600 font-medium",
																		children: [
																			"(",
																			variant.price_delta > 0 ? "+" : "",
																			sym,
																			variant.price_delta,
																			")"
																		]
																	}) : null]
																})]
															})]
														}), /* @__PURE__ */ jsxs("div", {
															className: "flex items-center gap-2 shrink-0",
															children: [/* @__PURE__ */ jsx(StockAlert, { qty: variant.stock ?? 0 }), /* @__PURE__ */ jsx("div", {
																className: "bg-white px-2 py-0.5 rounded-lg border border-gray-200 shadow-xs",
																children: /* @__PURE__ */ jsx(VariantStockEditor, { variant })
															})]
														})]
													}, variant.id))
												})]
											})
										})
									})] }, product.id);
								})
							})]
						})
					}), products.links && products.links.length > 3 && /* @__PURE__ */ jsxs("div", {
						className: "p-4 border-t border-gray-50 flex flex-wrap gap-1.5 items-center justify-between",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-400",
							children: products.from && `Showing ${products.from}–${products.to} of ${products.total} products`
						}), /* @__PURE__ */ jsx("div", {
							className: "flex gap-1.5",
							children: products.links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
								onClick: () => router.get(link.url),
								className: `min-w-[34px] h-8 px-2.5 rounded-xl text-xs font-semibold transition-colors ${link.active ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`,
								dangerouslySetInnerHTML: { __html: link.label }
							}, i) : /* @__PURE__ */ jsx("span", {
								className: "min-w-[34px] h-8 px-2.5 flex items-center justify-center text-xs text-gray-300",
								dangerouslySetInnerHTML: { __html: link.label }
							}, i))
						})]
					})]
				})
			]
		})
	})] });
}
//#endregion
export { InventoryIndex as default };
