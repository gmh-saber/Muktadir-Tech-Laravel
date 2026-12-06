import { a as money } from "./utils-B7t-WX31.js";
import { i as trackPurchase, t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
//#region resources/js/Pages/Storefront/OrderConfirmation.jsx
function OrderConfirmationPage({ order, trackingOrder }) {
	const { app } = usePage().props;
	const showDeliveryUpfront = app.settings?.cod_delivery_upfront !== false;
	const isCod = order.payment_method === "cod";
	const isMobileBanking = [
		"bkash",
		"nagad",
		"rocket"
	].includes(order.payment_method);
	const paymentMethodLabel = isCod ? "Cash on Delivery" : order.payment_method === "bkash" ? "bKash" : order.payment_method === "nagad" ? "Nagad" : order.payment_method === "rocket" ? "Rocket" : order.payment_method;
	const shippingZoneLabel = order.shipping_zone === "inside_dhaka" ? "Inside Dhaka" : "Outside Dhaka";
	const { width, height } = useWindowSize();
	const [showConfetti, setShowConfetti] = useState(true);
	useEffect(() => {
		const timer = setTimeout(() => setShowConfetti(false), 6e3);
		return () => clearTimeout(timer);
	}, []);
	useEffect(() => {
		if (trackingOrder) trackPurchase(trackingOrder);
	}, [trackingOrder]);
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		/* @__PURE__ */ jsx(Head, { title: "Order Confirmed" }),
		showConfetti && /* @__PURE__ */ jsx("div", {
			className: "fixed inset-0 z-50 pointer-events-none",
			children: /* @__PURE__ */ jsx(Confetti, {
				width,
				height,
				numberOfPieces: 400,
				recycle: false
			})
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 relative z-10",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-green-600 shadow-sm",
							children: /* @__PURE__ */ jsx("svg", {
								className: "h-10 w-10",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.5",
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M5 13l4 4L19 7"
								})
							})
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "mt-6 text-3xl sm:text-4xl font-black text-gray-900 tracking-tight",
							children: "আপনার অর্ডারের জন্য ধন্যবাদ!"
						}),
						isCod ? /* @__PURE__ */ jsxs("p", {
							className: "mt-3 text-lg text-gray-600 font-medium",
							children: [
								"আপনার অর্ডার ",
								/* @__PURE__ */ jsx("b", {
									className: "text-gray-900",
									children: order.order_number
								}),
								" গ্রহণ করা হয়েছে। প্রোডাক্ট ডেলিভারি নেওয়ার সময় পেমেন্ট করবেন।"
							]
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("p", {
							className: "mt-3 text-lg text-gray-600 font-medium",
							children: [
								"আপনার অর্ডার ",
								/* @__PURE__ */ jsx("b", {
									className: "text-gray-900",
									children: order.order_number
								}),
								" গ্রহণ করা হয়েছে এবং বর্তমানে ",
								/* @__PURE__ */ jsx("b", {
									className: "text-orange-600",
									children: "ভেরিফিকেশনের জন্য অপেক্ষমান"
								}),
								"।"
							]
						}), isMobileBanking && /* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-sm text-gray-500 font-medium",
							children: [
								"আমরা শীঘ্রই আপনার ",
								paymentMethodLabel,
								" পেমেন্ট ভেরিফাই করবো।"
							]
						})] }),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 bg-blue-50/80 border border-blue-100 rounded-2xl p-6 text-left max-w-2xl mx-auto shadow-sm",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-blue-900 text-lg mb-2 flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("svg", {
									className: "w-5 h-5 text-blue-600",
									fill: "none",
									viewBox: "0 0 24 24",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									})
								}), "এরপর কী হবে?"]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-blue-800/80 leading-relaxed text-sm md:text-base font-medium",
								children: "আমাদের একজন প্রতিনিধি শীঘ্রই আপনার অর্ডারটি কনফার্ম করার জন্য কল করবেন। কনফার্ম হওয়ার পর, আমরা কুরিয়ারের মাধ্যমে আপনার প্রোডাক্টটি পাঠিয়ে দিবো। কোনো জরুরি প্রশ্ন থাকলে আমাদের সাপোর্ট টিমে কল করতে পারেন।"
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-12 rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-xl font-extrabold text-gray-900",
								children: "Order summary"
							}), /* @__PURE__ */ jsx("span", {
								className: `text-xs px-3 py-1.5 rounded-full font-black uppercase tracking-wider ${isCod ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`,
								children: order.status
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "divide-y divide-gray-100",
							children: order.items.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-5 p-6",
								children: [
									/* @__PURE__ */ jsx("img", {
										src: item.image_url || "",
										className: "h-16 w-16 object-contain bg-gray-50 p-1 border border-gray-100 rounded-xl",
										alt: item.product_name
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ jsx("p", {
											className: "font-bold text-gray-900 text-base",
											children: item.product_name
										}), /* @__PURE__ */ jsxs("p", {
											className: "text-sm font-medium text-gray-500 mt-1",
											children: [
												item.variant && `${item.variant} · `,
												money(item.unit_price),
												" × ",
												item.quantity
											]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "font-black text-gray-900",
										children: money(item.line_total)
									})
								]
							}, item.id))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "p-6 border-t border-gray-100 space-y-3 bg-gray-50/50",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-gray-600 font-medium",
									children: [/* @__PURE__ */ jsx("span", { children: "Subtotal" }), /* @__PURE__ */ jsx("span", {
										className: "text-gray-900 font-bold",
										children: money(order.subtotal)
									})]
								}),
								order.discount_amount > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-green-600 font-medium",
									children: [/* @__PURE__ */ jsxs("span", { children: ["Coupon ", order.coupon_code && `(${order.coupon_code})`] }), /* @__PURE__ */ jsxs("span", {
										className: "font-bold",
										children: ["−", money(order.discount_amount)]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-gray-600 font-medium",
									children: [/* @__PURE__ */ jsxs("span", { children: [
										"Shipping (",
										shippingZoneLabel,
										")"
									] }), /* @__PURE__ */ jsx("span", {
										className: "text-gray-900 font-bold",
										children: money(order.shipping_charge)
									})]
								}),
								order.tax > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-gray-600 font-medium",
									children: [/* @__PURE__ */ jsx("span", { children: "Tax" }), /* @__PURE__ */ jsx("span", {
										className: "text-gray-900 font-bold",
										children: money(order.tax)
									})]
								}),
								isCod && showDeliveryUpfront && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between font-bold text-gray-900 pt-4 border-t border-gray-200 mt-4",
									children: [/* @__PURE__ */ jsxs("span", { children: ["Pay now ", /* @__PURE__ */ jsx("span", {
										className: "text-gray-500 font-medium text-xs ml-1",
										children: "(delivery)"
									})] }), /* @__PURE__ */ jsx("span", {
										className: "text-[#f15a24]",
										children: money(order.shipping_charge)
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between font-bold text-orange-900 pt-3",
									children: [/* @__PURE__ */ jsx("span", { children: "Pay after delivery" }), /* @__PURE__ */ jsx("span", { children: money(Math.max(0, order.total - order.shipping_charge)) })]
								})] }),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between font-black text-lg pt-4 border-t border-gray-200 mt-4",
									children: [/* @__PURE__ */ jsx("span", {
										className: "text-gray-900",
										children: "Order total"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[#f15a24] text-xl",
										children: money(order.total)
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 grid sm:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-gray-100 bg-white p-6 shadow-sm",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-sm text-gray-400 uppercase tracking-wider mb-4",
								children: "Delivery to"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "font-extrabold text-gray-900 text-lg",
								children: order.customer_name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-gray-600 font-medium mt-1",
								children: order.customer_phone
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-gray-600 font-medium mt-1 leading-relaxed",
								children: [
									order.shipping_address,
									/* @__PURE__ */ jsx("br", {}),
									order.city,
									" ",
									order.postal_code
								]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-gray-100 bg-white p-6 shadow-sm",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-sm text-gray-400 uppercase tracking-wider mb-4",
								children: "Payment"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "font-extrabold text-gray-900 text-lg",
								children: paymentMethodLabel
							}),
							isCod ? /* @__PURE__ */ jsx("div", {
								className: "mt-2 space-y-1",
								children: showDeliveryUpfront ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("p", {
									className: "text-gray-600 font-medium",
									children: [
										"Pay now: ",
										/* @__PURE__ */ jsx("span", {
											className: "font-bold text-gray-900",
											children: money(order.shipping_charge)
										}),
										" (delivery)"
									]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-gray-600 font-medium",
									children: ["Pay after delivery: ", /* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: money(Math.max(0, order.total - order.shipping_charge))
									})]
								})] }) : /* @__PURE__ */ jsxs("p", {
									className: "text-gray-600 font-medium",
									children: [
										"সম্পূর্ণ ",
										/* @__PURE__ */ jsx("span", {
											className: "font-bold text-gray-900",
											children: money(order.total)
										}),
										" ডেলিভারির সময় পরিশোধ করবেন।"
									]
								})
							}) : isMobileBanking ? /* @__PURE__ */ jsxs("div", {
								className: "mt-2 space-y-1",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "text-gray-600 font-medium",
									children: ["Sender: ", /* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: order.payment_sender_number
									})]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-gray-600 font-medium",
									children: ["Txn: ", /* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: order.payment_txn_id
									})]
								})]
							}) : null,
							/* @__PURE__ */ jsxs("p", {
								className: "text-gray-600 font-medium mt-4 pt-4 border-t border-gray-100",
								children: ["Status: ", /* @__PURE__ */ jsx("span", {
									className: `font-black uppercase tracking-wide text-sm ${order.payment_status === "verified" ? "text-green-600" : "text-orange-600"}`,
									children: order.payment_status
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-3",
					children: [/* @__PURE__ */ jsxs("a", {
						href: `/order/${order.order_number}/invoice?token=${order.confirmation_token}`,
						target: "_blank",
						rel: "noreferrer",
						className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white border-2 border-gray-200 text-gray-800 font-extrabold px-7 py-3.5 shadow-sm hover:bg-gray-50 transition-colors",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5 text-gray-600",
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
					}), /* @__PURE__ */ jsx(Link, {
						href: "/shop",
						className: "w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gray-900 text-white font-extrabold px-8 py-3.5 shadow-md shadow-gray-900/20 hover:bg-black transition-transform hover:-translate-y-0.5",
						children: "Continue Shopping"
					})]
				})
			]
		})
	] });
}
//#endregion
export { OrderConfirmationPage as default };
