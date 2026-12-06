import { r as imageUrl } from "./utils-B7t-WX31.js";
import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Storefront/Account/Show.jsx
function AccountShow({ order }) {
	if (!order) return null;
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [/* @__PURE__ */ jsx(Head, { title: `Order #${order.order_number}` }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto px-4 py-8 md:py-12",
		children: [/* @__PURE__ */ jsxs(Link, {
			href: "/account?tab=orders",
			className: "inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 mb-6",
			children: [/* @__PURE__ */ jsx("svg", {
				className: "w-4 h-4",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				viewBox: "0 0 24 24",
				children: /* @__PURE__ */ jsx("path", {
					strokeLinecap: "round",
					strokeLinejoin: "round",
					d: "M10 19l-7-7m0 0l7-7m-7 7h18"
				})
			}), "Back to Orders"]
		}), /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "bg-gray-50 p-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h1", {
						className: "text-xl font-bold text-gray-900",
						children: ["Order #", order.order_number]
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-sm text-gray-500 mt-1",
						children: ["Placed on ", new Date(order.created_at).toLocaleString()]
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsxs("a", {
							href: `/order/${order.order_number}/invoice`,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm",
							children: [/* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4 text-gray-500",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
								})
							}), "প্রিন্ট / ডাউনলোড ইনভয়েস"]
						}), /* @__PURE__ */ jsx("span", {
							className: `px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider
                ${order.status === "delivered" ? "bg-green-100 text-green-700" : order.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}
              `,
							children: order.status
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide",
						children: "Shipping Information"
					}), /* @__PURE__ */ jsxs("div", {
						className: "text-sm text-gray-600 space-y-1",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "font-bold text-gray-800",
								children: order.customer_name
							}),
							/* @__PURE__ */ jsx("p", { children: order.customer_phone }),
							order.customer_email && /* @__PURE__ */ jsx("p", { children: order.customer_email }),
							/* @__PURE__ */ jsx("p", { children: order.shipping_address }),
							order.city && /* @__PURE__ */ jsxs("p", { children: [
								order.city,
								" ",
								order.shipping_zone ? `(${order.shipping_zone.replace("_", " ")})` : ""
							] }),
							order.delivery_note && /* @__PURE__ */ jsxs("div", {
								className: "mt-3 p-3 bg-amber-50 rounded-xl border border-amber-100 text-amber-950",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "font-bold text-xs text-amber-800 mb-1 flex items-center gap-1",
									children: [/* @__PURE__ */ jsx("span", { children: "📝" }), " Delivery Note (ডেলিভারি নোট):"]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs font-medium whitespace-pre-wrap",
									children: order.delivery_note
								})]
							})
						]
					})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide",
						children: "Payment Summary"
					}), /* @__PURE__ */ jsxs("div", {
						className: "text-sm text-gray-600 space-y-2",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "Payment Method" }), /* @__PURE__ */ jsx("span", {
									className: "font-semibold text-gray-900 uppercase text-xs bg-gray-100 px-2 py-0.5 rounded",
									children: order.payment_method_label || order.payment_method
								})]
							}),
							order.payment_txn_id && /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "TrxID" }), /* @__PURE__ */ jsx("span", {
									className: "font-mono font-bold text-gray-900 text-xs",
									children: order.payment_txn_id
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "Subtotal" }), /* @__PURE__ */ jsxs("span", { children: ["৳", Number(order.subtotal || 0).toLocaleString()] })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "Shipping Charge" }), /* @__PURE__ */ jsx("span", { children: Number(order.shipping_charge || 0) === 0 ? /* @__PURE__ */ jsx("span", {
									className: "text-green-600 font-semibold",
									children: "Free"
								}) : `৳${Number(order.shipping_charge).toLocaleString()}` })]
							}),
							Number(order.discount_amount || 0) > 0 && /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-green-600 font-medium",
								children: [/* @__PURE__ */ jsxs("span", { children: ["Discount ", order.coupon_code ? `(${order.coupon_code})` : ""] }), /* @__PURE__ */ jsxs("span", { children: ["-৳", Number(order.discount_amount).toLocaleString()] })]
							}),
							Number(order.tax || 0) > 0 && /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-gray-600",
								children: [/* @__PURE__ */ jsx("span", { children: "Tax" }), /* @__PURE__ */ jsxs("span", { children: ["৳", Number(order.tax).toLocaleString()] })]
							}),
							/* @__PURE__ */ jsx("hr", { className: "border-gray-100 my-2" }),
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-base font-bold text-gray-900",
								children: [/* @__PURE__ */ jsx("span", { children: "Total Amount" }), /* @__PURE__ */ jsxs("span", {
									className: "text-[#f15a24]",
									children: ["৳", Number(order.total).toLocaleString()]
								})]
							})
						]
					})] })]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "border-t border-gray-100 p-6 md:p-8",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "text-base font-bold text-gray-900 mb-6",
						children: "Items in this order"
					}), /* @__PURE__ */ jsx("div", {
						className: "space-y-4",
						children: order.items?.map((item) => {
							const thumb = item.image_url || (item.image ? imageUrl(item.image, item.product_name) : item.product?.images?.[0]?.path ? imageUrl(item.product.images[0].path, item.product_name) : null);
							return /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-4 p-4 rounded-xl border border-gray-100",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100 overflow-hidden",
										children: thumb ? /* @__PURE__ */ jsx("img", {
											src: thumb,
											className: "w-full h-full object-cover",
											alt: item.product_name
										}) : /* @__PURE__ */ jsx("span", {
											className: "text-2xl",
											children: "📦"
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex-1 min-w-0",
										children: [
											/* @__PURE__ */ jsx(Link, {
												href: `/product/${item.product?.slug || ""}`,
												className: "text-sm font-bold text-gray-800 hover:text-[#f15a24] truncate block",
												children: item.product_name
											}),
											item.variant && /* @__PURE__ */ jsx("p", {
												className: "text-xs text-gray-500 mt-0.5",
												children: item.variant
											}),
											/* @__PURE__ */ jsxs("p", {
												className: "text-xs text-gray-500 mt-1",
												children: [
													"Qty: ",
													item.quantity,
													" × ৳",
													Number(item.unit_price).toLocaleString()
												]
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "font-bold text-sm text-gray-900 text-right",
										children: ["৳", Number(item.line_total || item.quantity * item.unit_price).toLocaleString()]
									})
								]
							}, item.id);
						})
					})]
				})
			]
		})]
	})] });
}
//#endregion
export { AccountShow as default };
