import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Coupons/Index.jsx
function CouponsIndex({ coupons, q }) {
	const [search, setSearch] = useState(q || "");
	const [selected, setSelected] = useState([]);
	const [bulkAction, setBulkAction] = useState("");
	const handleFilter = () => router.get("/admin/coupons", { q: search }, { preserveState: true });
	const toggleSelect = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const toggleAll = (e) => setSelected(e.target.checked ? (coupons?.data || []).map((c) => c.id) : []);
	const handleBulk = () => {
		if (!bulkAction || selected.length === 0) return;
		if (bulkAction === "delete") {
			window.showConfirm(`Delete ${selected.length} coupon(s)?`, () => {
				router.post("/admin/" + window.location.pathname.split("/")[2] + "/bulk", {
					ids: selected,
					bulk_action: bulkAction
				}, { onSuccess: () => {
					setSelected([]);
					setBulkAction("");
				} });
			});
			return;
		}
		router.post("/admin/coupons/bulk", {
			ids: selected,
			bulk_action: bulkAction
		}, { onSuccess: () => {
			setSelected([]);
			setBulkAction("");
		} });
	};
	const handleDelete = (coupon) => {
		window.showConfirm(`Delete coupon "${coupon.code}"?`, () => {
			router.delete(`/admin/coupons/${coupon.id}`);
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Coupons" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Coupons",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("div", {}), /* @__PURE__ */ jsxs("a", {
					href: "/admin/coupons/create",
					className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
					}), "Add Coupon"]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: [
					/* @__PURE__ */ jsxs("form", {
						onSubmit: (e) => {
							e.preventDefault();
							handleFilter();
						},
						className: "p-4 border-b border-gray-50 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("input", {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search coupon code…",
							className: "flex-1 min-w-[200px] border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-xl",
							children: "Search"
						})]
					}),
					selected.length > 0 && /* @__PURE__ */ jsxs("div", {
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
					}),
					/* @__PURE__ */ jsx("div", {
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
										checked: selected.length === (coupons?.data || []).length && (coupons?.data || []).length > 0,
										className: "h-4 w-4 accent-orange-500"
									})
								}), [
									"Code",
									"Type",
									"Value",
									"Min Order",
									"Max Discount",
									"Uses",
									"Dates",
									"Status",
									"Actions"
								].map((h) => /* @__PURE__ */ jsx("th", {
									className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "Actions" ? "text-right" : ""}`,
									children: h
								}, h))]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: (coupons?.data || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: "10",
									className: "px-5 py-12 text-center text-gray-400",
									children: "No coupons found."
								}) }) : (coupons?.data || []).map((coupon) => /* @__PURE__ */ jsxs("tr", {
									className: `hover:bg-gray-50/50 transition-colors ${selected.includes(coupon.id) ? "bg-orange-50/30" : ""}`,
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsx("input", {
												type: "checkbox",
												checked: selected.includes(coupon.id),
												onChange: () => toggleSelect(coupon.id),
												className: "h-4 w-4 accent-orange-500"
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 font-mono font-semibold text-gray-800",
											children: coupon.code
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500 capitalize",
											children: coupon.type
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-800 font-medium",
											children: coupon.type === "percentage" ? `${coupon.value}%` : `৳${Number(coupon.value).toLocaleString()}`
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500",
											children: coupon.min_order_amount ? `৳${Number(coupon.min_order_amount).toLocaleString()}` : "—"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500",
											children: coupon.max_discount ? `৳${Number(coupon.max_discount).toLocaleString()}` : "—"
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3.5 text-gray-500",
											children: [coupon.used_count ?? 0, coupon.max_uses ? `/${coupon.max_uses}` : ""]
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3.5 text-xs text-gray-400",
											children: [
												coupon.starts_at ? new Date(coupon.starts_at).toLocaleDateString("en-GB", {
													day: "2-digit",
													month: "short"
												}) : "—",
												" → ",
												coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString("en-GB", {
													day: "2-digit",
													month: "short"
												}) : "—"
											]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsx("span", {
												className: `px-2.5 py-1 text-xs font-medium rounded-full ${coupon.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`,
												children: coupon.is_active ? "Active" : "Inactive"
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-right",
											children: /* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-end gap-1.5",
												children: [/* @__PURE__ */ jsx("a", {
													href: `/admin/coupons/${coupon.id}/edit`,
													className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
													children: "Edit"
												}), /* @__PURE__ */ jsx("button", {
													onClick: () => handleDelete(coupon),
													className: "px-2.5 py-1 text-xs bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-medium transition-colors",
													children: "Delete"
												})]
											})
										})
									]
								}, coupon.id))
							})]
						})
					}),
					coupons?.links && coupons.links.length > 3 && /* @__PURE__ */ jsx("div", {
						className: "p-4 border-t border-gray-50 flex flex-wrap gap-1.5 items-center justify-center",
						children: coupons.links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
							onClick: () => router.get(link.url),
							className: `min-w-[36px] h-9 px-3 rounded-xl text-sm font-medium transition-colors ${link.active ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`,
							dangerouslySetInnerHTML: { __html: link.label }
						}, i) : /* @__PURE__ */ jsx("span", {
							className: "min-w-[36px] h-9 px-3 flex items-center justify-center text-sm text-gray-300",
							dangerouslySetInnerHTML: { __html: link.label }
						}, i))
					})
				]
			})]
		})
	})] });
}
//#endregion
export { CouponsIndex as default };
