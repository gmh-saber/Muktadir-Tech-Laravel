import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { t as ProductCard } from "./ProductCard-4A66QWB9.js";
import { Head, Link, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Storefront/Shop.jsx
function ShopPage({ products, activeCategory, shopCategories, categories, allProductsCount, brands, sort, minRating, q, priceCeiling, pageTitle, pageSubtitle, pageType, formAction: customAction, app }) {
	const sidebarCategories = shopCategories ?? categories ?? [];
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const title = pageTitle ? pageTitle : activeCategory ? activeCategory.name : q ? `Search: ${q}` : "Shop All Products";
	const maxPrice = Math.max(1e3, parseInt(priceCeiling || 1e5));
	const urlParams = new URLSearchParams(window.location.search);
	const minVal = urlParams.get("min") || "";
	const maxVal = urlParams.get("max") || "";
	const activeBrand = urlParams.get("brand") || "";
	const onSale = urlParams.get("on_sale") === "1" || urlParams.get("flash") === "1";
	const inStock = urlParams.get("in_stock") === "1";
	const formAction = customAction || (activeCategory ? `/category/${activeCategory.slug}` : "/shop");
	const handleFilterSubmit = (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const data = Object.fromEntries(formData.entries());
		Object.keys(data).forEach((key) => {
			if (!data[key]) delete data[key];
		});
		router.get(formAction, data, { preserveState: true });
		setIsFilterOpen(false);
	};
	const handleSortChange = (e) => {
		const newSort = e.target.value;
		const currentParams = new URLSearchParams(window.location.search);
		currentParams.delete("page");
		if (newSort) currentParams.set("sort", newSort);
		else currentParams.delete("sort");
		router.get(`${formAction}?${currentParams.toString()}`, {}, { preserveState: true });
	};
	const buildFilterUrl = (key, value) => {
		const currentParams = new URLSearchParams(window.location.search);
		currentParams.delete("page");
		if (value === null) currentParams.delete(key);
		else currentParams.set(key, value);
		return `${formAction}?${currentParams.toString()}`;
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, {
		activeCategory,
		children: [/* @__PURE__ */ jsx(Head, { title }), /* @__PURE__ */ jsx("div", {
			className: "max-w-[1440px] mx-auto px-4 sm:px-5 py-5 sm:py-6",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col lg:flex-row gap-5 lg:gap-6",
				children: [
					isFilterOpen && /* @__PURE__ */ jsx("div", {
						className: "fixed inset-0 bg-black/50 z-[70] lg:hidden",
						onClick: () => setIsFilterOpen(false)
					}),
					/* @__PURE__ */ jsx("aside", {
						className: `fixed inset-y-0 left-0 z-[80] w-[300px] max-w-[90%] bg-white p-4 shadow-2xl transition-transform duration-300 overflow-y-auto lg:static lg:z-auto lg:w-[270px] lg:shrink-0 lg:translate-x-0 lg:overflow-visible lg:p-0 lg:shadow-none lg:bg-transparent lg:transition-none ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}`,
						children: /* @__PURE__ */ jsxs("form", {
							onSubmit: handleFilterSubmit,
							className: "bg-white rounded-xl border border-gray-100 p-5 space-y-6 lg:sticky lg:top-24",
							children: [
								minRating && /* @__PURE__ */ jsx("input", {
									type: "hidden",
									name: "min_rating",
									value: minRating
								}),
								q && /* @__PURE__ */ jsx("input", {
									type: "hidden",
									name: "q",
									value: q
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between lg:hidden border-b border-gray-100 pb-3 -mt-1",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-extrabold text-gray-900 text-lg",
										children: "Filters"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setIsFilterOpen(false),
										"aria-label": "Close filters",
										className: "grid h-8 w-8 place-items-center rounded-md bg-gray-50 text-gray-600 hover:bg-gray-100",
										children: /* @__PURE__ */ jsx("svg", {
											"aria-hidden": "true",
											className: "h-5 w-5",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											viewBox: "0 0 24 24",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M6 6l12 12M18 6 6 18"
											})
										})
									})]
								}),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider",
									children: "Categories"
								}), /* @__PURE__ */ jsxs("ul", {
									className: "space-y-2 text-sm max-h-96 overflow-y-auto pr-1",
									children: [/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
										href: "/shop",
										className: `flex items-center justify-between group ${!activeCategory ? "text-[#f15a24] font-bold" : "text-gray-600 hover:text-[#f15a24]"}`,
										children: [/* @__PURE__ */ jsx("span", {
											className: "truncate",
											children: "All Products"
										}), /* @__PURE__ */ jsx("span", {
											className: `text-xs px-2 py-0.5 rounded-full ${!activeCategory ? "bg-[#f15a24]/10 text-[#f15a24]" : "bg-gray-100 text-gray-500 group-hover:bg-[#f15a24]/10 group-hover:text-[#f15a24]"}`,
											children: allProductsCount || sidebarCategories.reduce((acc, cat) => acc + (cat.products_count || 0), 0)
										})]
									}) }), sidebarCategories.map((cat) => {
										const children = Array.isArray(cat.children) ? cat.children : [];
										const isBranchActive = Boolean(cat.is_active_branch || activeCategory?.id === cat.id || children.some((ch) => ch.id === activeCategory?.id || (ch.children || []).some((g) => g.id === activeCategory?.id)));
										return /* @__PURE__ */ jsxs("li", {
											className: "space-y-1",
											children: [/* @__PURE__ */ jsxs(Link, {
												href: `/category/${cat.slug}`,
												className: `flex items-center justify-between gap-2 group ${activeCategory?.id === cat.id ? "text-[#f15a24] font-bold" : "text-gray-600 hover:text-[#f15a24]"}`,
												children: [/* @__PURE__ */ jsx("span", {
													className: "truncate",
													children: cat.name
												}), /* @__PURE__ */ jsx("span", {
													className: `text-xs px-2 py-0.5 rounded-full shrink-0 ${activeCategory?.id === cat.id ? "bg-[#f15a24]/10 text-[#f15a24]" : "bg-gray-100 text-gray-500 group-hover:bg-[#f15a24]/10 group-hover:text-[#f15a24]"}`,
													children: cat.products_count ?? 0
												})]
											}), isBranchActive && children.length > 0 && /* @__PURE__ */ jsx("ul", {
												className: "pl-3 space-y-1 border-l border-gray-100 ml-1",
												children: children.map((child) => {
													const grandChildren = Array.isArray(child.children) ? child.children : [];
													const isChildActive = activeCategory?.id === child.id || grandChildren.some((g) => g.id === activeCategory?.id);
													return /* @__PURE__ */ jsxs("li", {
														className: "space-y-1",
														children: [/* @__PURE__ */ jsxs(Link, {
															href: `/category/${child.slug}`,
															className: `flex items-center justify-between gap-2 text-xs py-0.5 group ${activeCategory?.id === child.id ? "text-[#f15a24] font-bold" : "text-gray-600 hover:text-[#f15a24]"}`,
															children: [/* @__PURE__ */ jsx("span", {
																className: "truncate",
																children: child.name
															}), /* @__PURE__ */ jsx("span", {
																className: "text-[11px] text-gray-600 shrink-0",
																children: child.products_count ?? 0
															})]
														}), isChildActive && grandChildren.length > 0 && /* @__PURE__ */ jsx("ul", {
															className: "pl-2.5 space-y-1 border-l border-gray-100 ml-1",
															children: grandChildren.map((leaf) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
																href: `/category/${leaf.slug}`,
																className: `flex items-center justify-between gap-2 text-[11px] py-0.5 ${activeCategory?.id === leaf.id ? "text-[#f15a24] font-bold" : "text-gray-600 hover:text-[#f15a24]"}`,
																children: [/* @__PURE__ */ jsx("span", {
																	className: "truncate",
																	children: leaf.name
																}), /* @__PURE__ */ jsx("span", {
																	className: "text-[10px] text-gray-600 shrink-0",
																	children: leaf.products_count ?? 0
																})]
															}) }, leaf.id))
														})]
													}, child.id);
												})
											})]
										}, cat.id);
									})]
								})] }),
								/* @__PURE__ */ jsx("div", { className: "h-px bg-gray-100" }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider",
									children: "Price Range"
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center flex-1 border border-gray-200 rounded-lg overflow-hidden focus-within:border-[#f15a24] focus-within:ring-1 focus-within:ring-[#f15a24] transition-all",
											children: [/* @__PURE__ */ jsx("span", {
												className: "pl-3 text-xs text-gray-600 font-medium",
												children: "৳"
											}), /* @__PURE__ */ jsx("input", {
												type: "number",
												name: "min",
												min: "0",
												max: maxPrice,
												defaultValue: minVal,
												"aria-label": "Minimum price",
												placeholder: "Min",
												className: "w-full min-w-0 px-2 py-2 text-sm focus:outline-none bg-transparent"
											})]
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-gray-600 shrink-0",
											children: "–"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center flex-1 border border-gray-200 rounded-lg overflow-hidden focus-within:border-[#f15a24] focus-within:ring-1 focus-within:ring-[#f15a24] transition-all",
											children: [/* @__PURE__ */ jsx("span", {
												className: "pl-3 text-xs text-gray-600 font-medium",
												children: "৳"
											}), /* @__PURE__ */ jsx("input", {
												type: "number",
												name: "max",
												min: "0",
												max: maxPrice,
												defaultValue: maxVal,
												"aria-label": "Maximum price",
												placeholder: "Max",
												className: "w-full min-w-0 px-2 py-2 text-sm focus:outline-none bg-transparent"
											})]
										})
									]
								})] }),
								/* @__PURE__ */ jsx("div", { className: "h-px bg-gray-100" }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider",
									children: "Average Rating"
								}), /* @__PURE__ */ jsxs("ul", {
									className: "space-y-2.5 text-sm",
									children: [[
										5,
										4,
										3,
										2,
										1
									].map((stars) => {
										const isActive = minRating == stars;
										return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
											href: buildFilterUrl("min_rating", stars),
											className: `flex items-center gap-2 text-gray-600 hover:text-[#f15a24] ${isActive ? "font-bold text-[#f15a24]" : ""}`,
											children: [
												/* @__PURE__ */ jsx("div", {
													className: `w-4 h-4 rounded border flex items-center justify-center transition-colors ${isActive ? "bg-[#f15a24] border-[#f15a24]" : "border-gray-300"}`,
													children: isActive && /* @__PURE__ */ jsx("svg", {
														className: "w-3 h-3 text-white",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "3",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M5 13l4 4L19 7"
														})
													})
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-0.5",
													children: [/* @__PURE__ */ jsx("span", {
														className: "text-amber-400 tracking-tight leading-none text-base",
														children: "★".repeat(stars)
													}), /* @__PURE__ */ jsx("span", {
														className: "text-gray-200 tracking-tight leading-none text-base",
														children: "★".repeat(5 - stars)
													})]
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-xs text-gray-500",
													children: "& Up"
												})
											]
										}) }, stars);
									}), minRating && /* @__PURE__ */ jsx("li", {
										className: "pt-1",
										children: /* @__PURE__ */ jsx(Link, {
											href: buildFilterUrl("min_rating", null),
											className: "text-xs font-semibold text-[#f15a24] hover:underline pl-6",
											children: "Clear rating"
										})
									})]
								})] }),
								brands?.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", { className: "h-px bg-gray-100" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider",
									children: "Brands"
								}), /* @__PURE__ */ jsx("ul", {
									className: "space-y-2 max-h-48 overflow-y-auto text-sm pr-2 custom-scrollbar",
									children: brands.map((brand) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("label", {
										className: "flex items-center gap-2.5 cursor-pointer text-gray-600 hover:text-[#f15a24] group",
										children: [/* @__PURE__ */ jsx("input", {
											type: "radio",
											name: "brand",
											value: brand,
											defaultChecked: activeBrand === brand,
											className: "w-4 h-4 text-[#f15a24] border-gray-300 focus:ring-[#f15a24]"
										}), /* @__PURE__ */ jsx("span", {
											className: "truncate group-hover:font-medium",
											children: brand
										})]
									}) }, brand))
								})] })] }),
								/* @__PURE__ */ jsx("div", { className: "h-px bg-gray-100" }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider",
									children: "Availability"
								}), /* @__PURE__ */ jsxs("ul", {
									className: "space-y-2.5 text-sm",
									children: [/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("label", {
										className: "flex items-center gap-2.5 cursor-pointer text-gray-600 hover:text-[#f15a24] group",
										children: [/* @__PURE__ */ jsx("input", {
											type: "checkbox",
											name: "on_sale",
											value: "1",
											defaultChecked: onSale,
											className: "w-4 h-4 rounded text-[#f15a24] border-gray-300 focus:ring-[#f15a24]"
										}), /* @__PURE__ */ jsx("span", {
											className: "group-hover:font-medium",
											children: "On Sale"
										})]
									}) }), /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("label", {
										className: "flex items-center gap-2.5 cursor-pointer text-gray-600 hover:text-[#f15a24] group",
										children: [/* @__PURE__ */ jsx("input", {
											type: "checkbox",
											name: "in_stock",
											value: "1",
											defaultChecked: inStock,
											className: "w-4 h-4 rounded text-[#f15a24] border-gray-300 focus:ring-[#f15a24]"
										}), /* @__PURE__ */ jsx("span", {
											className: "group-hover:font-medium",
											children: "In Stock"
										})]
									}) })]
								})] }),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 space-y-3 sticky bottom-0 bg-white border-t border-gray-50 -mx-5 px-5 pt-4 mt-6",
									children: [/* @__PURE__ */ jsx("button", {
										type: "submit",
										className: "w-full rounded-full bg-[#f15a24] text-white text-sm font-bold py-3 hover:bg-[#d94a1a] transition shadow-md shadow-[#f15a24]/20",
										children: "Apply Filters"
									}), /* @__PURE__ */ jsx(Link, {
										href: formAction,
										className: "block w-full text-center text-sm font-semibold text-gray-500 hover:text-gray-900 transition py-1",
										children: "Reset All"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex-1 min-w-0",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between mb-4 lg:hidden",
								children: [/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setIsFilterOpen(true),
									className: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "h-4 w-4 text-[#f15a24]",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
										})
									}), "Filters"]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-sm text-gray-500",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: products.total
									}), " items"]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-2xl border border-gray-100 p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									pageType === "best_selling" && /* @__PURE__ */ jsxs("div", {
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200/80 mb-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-amber-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "currentColor",
											children: /* @__PURE__ */ jsx("path", { d: "M12 2c.5 2.5 2 4.5 4 6 2.5 2 3 5 2 8a7 7 0 1 1-13.8-3.5C4.5 11 6 8.5 7.5 7c.5 1.5 1.5 2.5 2.5 3 0-2.5 1-5.5 2-8z" })
										}), "Top Customer Favorites"]
									}),
									pageType === "new_arrivals" && /* @__PURE__ */ jsxs("div", {
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200/80 mb-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-blue-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											children: /* @__PURE__ */ jsx("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" })
										}), "Fresh Additions"]
									}),
									/* @__PURE__ */ jsx("h1", {
										className: "text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight truncate",
										children: title
									}),
									/* @__PURE__ */ jsxs("p", {
										className: "text-sm text-gray-500 mt-1",
										children: [
											pageSubtitle ? `${pageSubtitle} • ` : "",
											/* @__PURE__ */ jsx("span", {
												className: "font-bold text-gray-900",
												children: products.total
											}),
											" products found"
										]
									})
								] }), /* @__PURE__ */ jsx("div", {
									className: "shrink-0 w-full sm:w-auto",
									children: /* @__PURE__ */ jsxs("select", {
										"aria-label": "Sort products",
										value: sort || "",
										onChange: handleSortChange,
										className: "w-full sm:w-48 border-gray-200 rounded-lg text-sm px-3 py-2 focus:ring-[#f15a24] focus:border-[#f15a24] bg-gray-50 cursor-pointer font-medium text-gray-700",
										children: [
											/* @__PURE__ */ jsx("option", {
												value: "",
												children: "Sort: Popular"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "newest",
												children: "Newest First"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "price_low",
												children: "Price: Low to High"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "price_high",
												children: "Price: High to Low"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "rating",
												children: "Top Rated"
											})
										]
									})
								})]
							}),
							products.data.length === 0 ? /* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-xl border border-dashed border-gray-200 p-12 sm:p-20 text-center text-gray-600 flex flex-col items-center",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4",
										children: /* @__PURE__ */ jsx("svg", {
											"aria-hidden": "true",
											className: "w-8 h-8 text-gray-500",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												strokeWidth: "1.5",
												d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
											})
										})
									}),
									/* @__PURE__ */ jsx("h2", {
										className: "text-lg font-bold text-gray-900 mb-1",
										children: "No products found"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm mb-6",
										children: "Try adjusting your filters or search term to find what you're looking for."
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/shop",
										className: "inline-flex bg-[#f15a24]/10 text-[#f15a24] font-bold text-sm px-6 py-2.5 rounded-full hover:bg-[#f15a24] hover:text-white transition-colors",
										children: "Clear all filters"
									})
								]
							}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5",
								children: products.data.map((product, idx) => /* @__PURE__ */ jsx(ProductCard, {
									product,
									priority: idx < 2
								}, product.id))
							}), products.last_page > 1 && /* @__PURE__ */ jsx("nav", {
								className: "mt-10 flex justify-center",
								"aria-label": "Pagination",
								children: /* @__PURE__ */ jsx("ul", {
									className: "flex items-center gap-1 sm:gap-2",
									children: products.links.map((link, idx) => {
										const isPrevOrNext = link.label.includes("Previous") || link.label.includes("Next");
										const label = link.label.replace("&laquo; Previous", "Prev").replace("Next &raquo;", "Next");
										if (!link.url) return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("span", {
											className: `px-3 sm:px-4 py-2 border border-gray-200 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium ${!isPrevOrNext ? "hidden sm:inline-block" : ""}`,
											children: label
										}) }, idx);
										return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
											href: link.url,
											className: `px-3 sm:px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${link.active ? "bg-[#f15a24] border-[#f15a24] text-white shadow-sm shadow-[#f15a24]/20" : "border-gray-200 bg-white text-gray-700 hover:border-[#f15a24] hover:text-[#f15a24]"} ${!isPrevOrNext && !link.active ? "hidden sm:inline-flex" : "inline-flex"}`,
											children: label
										}) }, idx);
									})
								})
							})] })
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { ShopPage as default };
