import { a as money, r as imageUrl } from "./utils-B7t-WX31.js";
import { r as trackInitiateCheckout, t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link, router } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Storefront/Cart.jsx
function CartPage({ items, subtotal }) {
	const [updatingKey, setUpdatingKey] = useState(null);
	const handleUpdate = (key, qty) => {
		setUpdatingKey(key);
		router.post("/cart/update", {
			key,
			qty
		}, {
			preserveScroll: true,
			onFinish: () => setUpdatingKey(null)
		});
	};
	const handleRemove = (key) => {
		if (confirm("Are you sure you want to remove this item?")) router.post("/cart/remove", { key }, { preserveScroll: true });
	};
	const itemsList = Object.values(items || {});
	const isEmpty = itemsList.length === 0;
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Shopping Cart" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-[1440px] mx-auto px-4 sm:px-5 py-6 sm:py-10",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between mb-6 sm:mb-8",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight",
				children: "Shopping Cart"
			}), !isEmpty && /* @__PURE__ */ jsxs("span", {
				className: "text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full",
				children: [itemsList.reduce((acc, item) => acc + item.qty, 0), " Items"]
			})]
		}), isEmpty ? /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-2xl border border-dashed border-gray-200 p-16 sm:p-24 text-center flex flex-col items-center shadow-sm",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-5",
					children: /* @__PURE__ */ jsx("svg", {
						className: "w-10 h-10 text-gray-300",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "1.5",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
						})
					})
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-bold text-gray-900 mb-2",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-500 mb-8 max-w-sm mx-auto",
					children: "Looks like you haven't added anything to your cart yet."
				}),
				/* @__PURE__ */ jsx(Link, {
					href: "/shop",
					className: "inline-flex items-center justify-center bg-[#f15a24] hover:bg-[#d94a1a] text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md shadow-[#f15a24]/20 hover:-translate-y-0.5",
					children: "Start Shopping"
				})
			]
		}) : /* @__PURE__ */ jsxs("div", {
			className: "grid lg:grid-cols-12 gap-6 lg:gap-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "lg:col-span-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "hidden sm:grid grid-cols-12 gap-4 p-4 bg-gray-50/50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "col-span-6",
								children: "Product"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "col-span-3 text-center",
								children: "Quantity"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "col-span-2 text-right",
								children: "Total"
							}),
							/* @__PURE__ */ jsx("div", { className: "col-span-1" })
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "divide-y divide-gray-50",
						children: itemsList.map((item) => /* @__PURE__ */ jsxs("article", {
							className: `p-4 sm:p-5 transition-opacity ${updatingKey === item.key ? "opacity-50" : ""}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "sm:hidden",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex gap-4",
									children: [/* @__PURE__ */ jsx(Link, {
										href: `/product/${item.slug}`,
										className: "shrink-0 group",
										children: /* @__PURE__ */ jsx("div", {
											className: "w-20 h-20 rounded-xl overflow-hidden bg-gray-50 border border-gray-100",
											children: /* @__PURE__ */ jsx("img", {
												src: imageUrl(item.image, item.name),
												className: "w-full h-full object-contain p-1 group-hover:scale-105 transition-transform",
												alt: item.name
											})
										})
									}), /* @__PURE__ */ jsxs("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ jsx(Link, {
													href: `/product/${item.slug}`,
													className: "font-bold text-sm text-gray-900 leading-snug hover:text-[#f15a24] line-clamp-2 transition-colors",
													children: item.name
												}), /* @__PURE__ */ jsx("button", {
													onClick: () => handleRemove(item.key),
													className: "p-1.5 -mr-1.5 -mt-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors",
													"aria-label": "Remove",
													children: /* @__PURE__ */ jsx("svg", {
														className: "w-4 h-4",
														viewBox: "0 0 24 24",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "2",
														children: /* @__PURE__ */ jsx("path", { d: "M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2l1 -12M9 7V4h6v3" })
													})
												})]
											}),
											item.variant && /* @__PURE__ */ jsx("p", {
												className: "text-xs font-medium text-gray-500 mt-1 bg-gray-100 inline-block px-2 py-0.5 rounded-md truncate max-w-full",
												children: item.variant
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-[#f15a24] font-black text-sm mt-1.5",
												children: money(item.price)
											})
										]
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-4 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center border-2 border-gray-100 rounded-xl overflow-hidden bg-gray-50 h-10 w-28",
										children: [
											/* @__PURE__ */ jsx("button", {
												onClick: () => handleUpdate(item.key, Math.max(0, item.qty - 1)),
												className: "w-8 h-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors",
												"aria-label": "Decrease",
												children: "−"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "flex-1 text-center text-sm font-bold text-gray-900",
												children: item.qty
											}),
											/* @__PURE__ */ jsx("button", {
												onClick: () => handleUpdate(item.key, item.qty + 1),
												className: "w-8 h-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors",
												"aria-label": "Increase",
												children: "+"
											})
										]
									}), /* @__PURE__ */ jsx("div", {
										className: "font-black text-base text-gray-900",
										children: money(item.line_total)
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "hidden sm:grid grid-cols-12 gap-4 items-center",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "col-span-6 flex items-center gap-4",
										children: [/* @__PURE__ */ jsx(Link, {
											href: `/product/${item.slug}`,
											className: "shrink-0 group",
											children: /* @__PURE__ */ jsx("div", {
												className: "w-20 h-20 rounded-xl overflow-hidden bg-gray-50 border border-gray-100",
												children: /* @__PURE__ */ jsx("img", {
													src: imageUrl(item.image, item.name),
													className: "w-full h-full object-contain p-1 group-hover:scale-105 transition-transform",
													alt: item.name
												})
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ jsx(Link, {
													href: `/product/${item.slug}`,
													className: "font-bold text-gray-900 hover:text-[#f15a24] transition-colors line-clamp-2",
													children: item.name
												}),
												item.variant && /* @__PURE__ */ jsx("p", {
													className: "text-xs font-medium text-gray-500 mt-1.5 bg-gray-100 inline-block px-2 py-0.5 rounded-md truncate max-w-full",
													children: item.variant
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-[#f15a24] font-black mt-1",
													children: money(item.price)
												})
											]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-3 flex justify-center",
										children: /* @__PURE__ */ jsxs("div", {
											className: "flex items-center border-2 border-gray-100 rounded-xl overflow-hidden bg-gray-50 h-10 w-28",
											children: [
												/* @__PURE__ */ jsx("button", {
													onClick: () => handleUpdate(item.key, Math.max(0, item.qty - 1)),
													className: "w-8 h-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors",
													"aria-label": "Decrease",
													children: "−"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "flex-1 text-center text-sm font-bold text-gray-900",
													children: item.qty
												}),
												/* @__PURE__ */ jsx("button", {
													onClick: () => handleUpdate(item.key, item.qty + 1),
													className: "w-8 h-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors",
													"aria-label": "Increase",
													children: "+"
												})
											]
										})
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-2 text-right font-black text-gray-900 text-base",
										children: money(item.line_total)
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-1 flex justify-end",
										children: /* @__PURE__ */ jsx("button", {
											onClick: () => handleRemove(item.key),
											className: "p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors",
											"aria-label": "Remove",
											children: /* @__PURE__ */ jsx("svg", {
												className: "w-5 h-5",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", { d: "M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2l1 -12M9 7V4h6v3" })
											})
										})
									})
								]
							})]
						}, item.key))
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-6 sm:mt-8",
					children: /* @__PURE__ */ jsxs(Link, {
						href: "/shop",
						className: "inline-flex items-center gap-2 text-gray-500 hover:text-[#f15a24] font-bold text-sm transition-colors",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.5",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M10 19l-7-7m0 0l7-7m-7 7h18"
							})
						}), "Continue shopping"]
					})
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "lg:col-span-4 mt-6 lg:mt-0",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 p-5 sm:p-7 shadow-sm sticky top-24",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-extrabold text-xl text-gray-900 mb-5 pb-4 border-b border-gray-100",
							children: "Order Summary"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-4 mb-6",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-gray-600 font-medium",
								children: [/* @__PURE__ */ jsx("span", { children: "Subtotal" }), /* @__PURE__ */ jsx("span", {
									className: "text-gray-900",
									children: money(subtotal)
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-gray-600 font-medium",
								children: [/* @__PURE__ */ jsx("span", { children: "Shipping" }), /* @__PURE__ */ jsx("span", {
									className: "text-sm text-gray-500",
									children: "Calculated at checkout"
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex justify-between items-end border-t border-gray-100 pt-5 mb-8",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-extrabold text-gray-900 text-lg",
								children: "Total"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[#f15a24] font-black text-2xl",
								children: money(subtotal)
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => {
								trackInitiateCheckout(itemsList, subtotal);
								router.visit("/checkout");
							},
							className: "block w-full text-center bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl shadow-md shadow-gray-900/20 transition-all hover:-translate-y-0.5 cursor-pointer",
							children: "Proceed to Checkout"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-6 flex items-center justify-center gap-4 grayscale opacity-50",
							children: [/* @__PURE__ */ jsx("svg", {
								className: "w-8 h-5",
								viewBox: "0 0 24 24",
								fill: "currentColor",
								children: /* @__PURE__ */ jsx("path", { d: "M21.5 5.5h-19C1.67 5.5 1 6.17 1 7v10c0 .83.67 1.5 1.5 1.5h19c.83 0 1.5-.67 1.5-1.5V7c0-.83-.67-1.5-1.5-1.5zm-19 2h19v2h-19v-2zm19 8h-19v-4h19v4z" })
							}), /* @__PURE__ */ jsx("svg", {
								className: "w-8 h-5",
								viewBox: "0 0 24 24",
								fill: "currentColor",
								children: /* @__PURE__ */ jsx("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" })
							})]
						})
					]
				})
			})]
		})]
	})] });
}
//#endregion
export { CartPage as default };
