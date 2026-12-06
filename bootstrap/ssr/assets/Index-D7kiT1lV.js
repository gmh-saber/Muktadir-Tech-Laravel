import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/FlashSale/Index.jsx
function FlashSaleIndex({ flashProducts, available, q, endsAt }) {
	const [search, setSearch] = useState(q || "");
	const [endTime, setEndTime] = useState(endsAt ? endsAt.replace(" ", "T").slice(0, 16) : "");
	const handleSearch = () => router.get("/admin/flash-sale", { q: search }, { preserveState: true });
	const handleAdd = (productId) => router.post(`/admin/flash-sale/${productId}`);
	const handleRemove = (productId) => router.delete(`/admin/flash-sale/${productId}`);
	const handleSaveEndTime = () => router.put("/admin/flash-sale/ends-at", { flash_sale_ends_at: endTime });
	const primaryImage = (product) => {
		const img = (product.images || []).find((i) => i.is_primary) || (product.images || [])[0];
		return img?.path ? `/${img.path}` : null;
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Flash Sale" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Flash Sale",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-semibold text-gray-900 mb-3",
						children: "Flash Sale Timer"
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ jsx("input", {
								type: "datetime-local",
								value: endTime,
								onChange: (e) => setEndTime(e.target.value),
								className: "border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
							}),
							/* @__PURE__ */ jsx("button", {
								onClick: handleSaveEndTime,
								className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors",
								children: "Save"
							}),
							endTime && /* @__PURE__ */ jsx("button", {
								onClick: () => {
									setEndTime("");
									router.put("/admin/flash-sale/ends-at", { flash_sale_ends_at: "" });
								},
								className: "px-3 py-2 text-sm text-gray-500 hover:text-gray-700",
								children: "Clear"
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
					children: [/* @__PURE__ */ jsx("div", {
						className: "p-5 border-b border-gray-50",
						children: /* @__PURE__ */ jsxs("h3", {
							className: "font-semibold text-gray-900",
							children: [
								"Flash Sale Products (",
								(flashProducts || []).length,
								")"
							]
						})
					}), /* @__PURE__ */ jsx("div", {
						className: "divide-y divide-gray-50",
						children: (flashProducts || []).length === 0 ? /* @__PURE__ */ jsx("div", {
							className: "px-5 py-12 text-center text-gray-400",
							children: "No products in flash sale yet."
						}) : (flashProducts || []).map((product) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/50 transition-colors",
							children: [
								primaryImage(product) ? /* @__PURE__ */ jsx("img", {
									src: primaryImage(product),
									alt: "",
									className: "h-10 w-10 rounded-xl object-cover shrink-0 border border-gray-100"
								}) : /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-gray-100 shrink-0" }),
								/* @__PURE__ */ jsxs("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ jsx("p", {
										className: "font-semibold text-gray-800 truncate",
										children: product.name
									}), /* @__PURE__ */ jsxs("p", {
										className: "text-xs text-gray-400",
										children: [
											product.category?.name,
											" · ৳",
											Number(product.regular_price).toLocaleString(),
											product.sale_price ? ` → ৳${Number(product.sale_price).toLocaleString()}` : ""
										]
									})]
								}),
								/* @__PURE__ */ jsx("button", {
									onClick: () => handleRemove(product.id),
									className: "px-3 py-1.5 text-xs bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-medium transition-colors",
									children: "Remove"
								})
							]
						}, product.id))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "p-5 border-b border-gray-50",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-semibold text-gray-900 mb-3",
								children: "Add Products"
							}), /* @__PURE__ */ jsxs("form", {
								onSubmit: (e) => {
									e.preventDefault();
									handleSearch();
								},
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx("input", {
									value: search,
									onChange: (e) => setSearch(e.target.value),
									placeholder: "Search products to add…",
									className: "flex-1 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									className: "px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-xl",
									children: "Search"
								})]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "divide-y divide-gray-50",
							children: (available?.data || []).length === 0 ? /* @__PURE__ */ jsx("div", {
								className: "px-5 py-8 text-center text-gray-400 text-sm",
								children: "No available products found."
							}) : (available?.data || []).map((product) => /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/50 transition-colors",
								children: [
									primaryImage(product) ? /* @__PURE__ */ jsx("img", {
										src: primaryImage(product),
										alt: "",
										className: "h-10 w-10 rounded-xl object-cover shrink-0 border border-gray-100"
									}) : /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-gray-100 shrink-0" }),
									/* @__PURE__ */ jsxs("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ jsx("p", {
											className: "font-semibold text-gray-800 truncate",
											children: product.name
										}), /* @__PURE__ */ jsxs("p", {
											className: "text-xs text-gray-400",
											children: ["৳", Number(product.regular_price).toLocaleString()]
										})]
									}),
									/* @__PURE__ */ jsx("button", {
										onClick: () => handleAdd(product.id),
										className: "px-3 py-1.5 text-xs bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200 rounded-lg font-medium transition-colors",
										children: "+ Add"
									})
								]
							}, product.id))
						}),
						available?.links && available.links.length > 3 && /* @__PURE__ */ jsx("div", {
							className: "p-4 border-t border-gray-50 flex flex-wrap gap-1.5 items-center justify-center",
							children: available.links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
								onClick: () => router.get(link.url),
								className: `min-w-[36px] h-9 px-3 rounded-xl text-sm font-medium transition-colors ${link.active ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`,
								dangerouslySetInnerHTML: { __html: link.label }
							}, i) : /* @__PURE__ */ jsx("span", {
								className: "min-w-[36px] h-9 px-3 flex items-center justify-center text-sm text-gray-300",
								dangerouslySetInnerHTML: { __html: link.label }
							}, i))
						})
					]
				})
			]
		})
	})] });
}
//#endregion
export { FlashSaleIndex as default };
