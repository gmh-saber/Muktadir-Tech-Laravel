import { a as money } from "./utils-B7t-WX31.js";
import { r as trackInitiateCheckout, t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
//#region resources/js/Pages/Storefront/Checkout.jsx
function CheckoutPage({ items, subtotal, shipInside, shipOutside, taxPercent, user, couponCode, discount, paySettings, isFreeShipping }) {
	const { app } = usePage().props;
	const [couponForm, setCouponForm] = useState({ code: "" });
	const { data, setData, post, processing, errors } = useForm({
		customer_name: user?.name || "",
		customer_phone: user?.phone || "",
		customer_email: user?.email || "",
		shipping_address: user?.address || "",
		city: user?.city || "",
		postal_code: user?.postal_code || "",
		shipping_zone: "inside_dhaka",
		payment_method: paySettings?.cod_enabled ? "cod" : paySettings?.bkash_enabled && paySettings?.bkash_number ? "bkash" : "",
		payment_sender_number: "",
		payment_txn_id: "",
		delivery_note: ""
	});
	const itemsList = Object.values(items || {});
	const { fee, tax, total, payLater } = useMemo(() => {
		const fee = data.shipping_zone === "inside_dhaka" ? shipInside : shipOutside;
		const taxable = Math.max(0, subtotal - discount);
		const tax = Math.round(taxable * taxPercent / 100);
		const total = taxable + fee + tax;
		return {
			fee,
			tax,
			total,
			payLater: Math.max(0, total - fee),
			taxable
		};
	}, [
		data.shipping_zone,
		subtotal,
		discount,
		shipInside,
		shipOutside,
		taxPercent
	]);
	const isCod = data.payment_method === "cod";
	useEffect(() => {
		const hasValidPhone = data.customer_phone && data.customer_phone.trim().length >= 6;
		const hasValidEmail = data.customer_email && data.customer_email.includes("@");
		if (!hasValidPhone && !hasValidEmail) return;
		const timer = setTimeout(() => {
			fetch("/checkout/ping", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-CSRF-TOKEN": document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content")
				},
				body: JSON.stringify({
					...data,
					cart_total: total,
					cart_items: itemsList
				})
			}).catch((e) => console.error("Tracking ping failed", e));
		}, 2500);
		return () => clearTimeout(timer);
	}, [
		data.customer_name,
		data.customer_phone,
		data.customer_email,
		data.shipping_address,
		total
	]);
	useEffect(() => {
		const dedupKey = "checkout_tracked";
		if (sessionStorage.getItem(dedupKey)) return;
		sessionStorage.setItem(dedupKey, "1");
		trackInitiateCheckout(itemsList, subtotal);
	}, []);
	const applyCoupon = (e) => {
		e.preventDefault();
		router.post("/checkout/coupon", { code: couponForm.code }, { preserveScroll: true });
	};
	const removeCoupon = () => {
		router.post("/checkout/coupon/remove", {}, { preserveScroll: true });
	};
	const submitOrder = (e) => {
		e.preventDefault();
		post("/checkout", { preserveScroll: true });
	};
	paySettings?.bkash_enabled || paySettings?.nagad_enabled || paySettings?.rocket_enabled;
	const payNumbers = {
		bkash: paySettings?.bkash_number,
		nagad: paySettings?.nagad_number,
		rocket: paySettings?.rocket_number
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		/* @__PURE__ */ jsx(Head, { title: "Checkout" }),
		/* @__PURE__ */ jsx("header", {
			className: "bg-white border-b border-gray-100",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between",
				children: [/* @__PURE__ */ jsxs(Link, {
					href: "/",
					className: "flex items-center gap-2 group",
					children: [app?.logo_url ? /* @__PURE__ */ jsx("img", {
						src: app.logo_url,
						alt: app?.name,
						className: "h-9 w-auto max-w-[140px] object-contain"
					}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
						className: "w-9 h-9 rounded-xl bg-gradient-to-br from-[#f15a24] to-[#d94a1a] flex items-center justify-center text-white shadow-md shadow-[#f15a24]/20 group-hover:shadow-[#f15a24]/40 transition-all",
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.5",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M13 10V3L4 14h7v7l9-11h-7z"
							})
						})
					}), /* @__PURE__ */ jsxs("span", {
						className: "text-xl font-black text-gray-900 tracking-tight",
						children: [app?.name || "Projoss", /* @__PURE__ */ jsx("span", {
							className: "text-[#f15a24]",
							children: "."
						})]
					})] }), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-widest ml-2 border-l border-gray-200 pl-3",
						children: "Official Checkout"
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-sm font-bold text-gray-500",
					children: [/* @__PURE__ */ jsx("svg", {
						className: "h-5 w-5 text-[#f15a24]",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
						})
					}), "Secure Checkout"]
				})]
			})
		}),
		/* @__PURE__ */ jsxs("main", {
			className: "bg-gray-50 min-h-screen pb-16",
			children: [/* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-4",
				children: /* @__PURE__ */ jsxs("ol", {
					className: "flex items-center gap-3 text-sm font-bold",
					children: [
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2 text-[#f15a24]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "grid h-7 w-7 place-items-center rounded-full bg-[#f15a24] text-white text-xs shadow-md shadow-[#f15a24]/20",
								children: "1"
							}), /* @__PURE__ */ jsx(Link, {
								href: "/cart",
								className: "hover:underline",
								children: "Cart"
							})]
						}),
						/* @__PURE__ */ jsx("li", { className: "h-px w-8 bg-[#f15a24]/30" }),
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2 text-[#f15a24]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "grid h-7 w-7 place-items-center rounded-full bg-[#f15a24] text-white text-xs shadow-md shadow-[#f15a24]/20",
								children: "2"
							}), "Delivery"]
						}),
						/* @__PURE__ */ jsx("li", { className: "h-px w-8 bg-gray-200" }),
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2 text-gray-400",
							children: [/* @__PURE__ */ jsx("span", {
								className: "grid h-7 w-7 place-items-center rounded-full bg-gray-200 text-gray-500 text-xs",
								children: "3"
							}), "Payment"]
						})
					]
				})
			}), /* @__PURE__ */ jsxs("section", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-12",
				children: [Object.keys(errors).length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "mb-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm p-4 shadow-sm",
					children: [/* @__PURE__ */ jsxs("p", {
						className: "font-bold flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5 text-red-500",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
							})
						}), "Please fix the following:"]
					}), /* @__PURE__ */ jsx("ul", {
						className: "list-disc list-inside mt-2 font-medium",
						children: Object.values(errors).map((err, idx) => /* @__PURE__ */ jsx("li", { children: err }, idx))
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:grid lg:grid-cols-[1fr_400px] lg:gap-8 lg:items-start",
					children: [/* @__PURE__ */ jsxs("form", {
						onSubmit: submitOrder,
						className: "space-y-6",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 shadow-sm",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "text-xl font-extrabold text-gray-900 mb-5",
									children: "Delivery Information"
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid sm:grid-cols-2 gap-5",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-bold text-gray-900 mb-2",
												children: "Full name"
											}), /* @__PURE__ */ jsx("input", {
												required: true,
												value: data.customer_name,
												onChange: (e) => setData("customer_name", e.target.value),
												className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "sm:col-span-2",
											children: [
												/* @__PURE__ */ jsxs("label", {
													className: "block text-sm font-bold text-gray-900 mb-2",
													children: ["Phone number", /* @__PURE__ */ jsx("span", {
														className: "text-xs font-normal text-gray-400 ml-2",
														children: "BD number (01X-XXXXXXXX)"
													})]
												}),
												/* @__PURE__ */ jsx("input", {
													required: true,
													placeholder: "e.g. 01712345678",
													value: data.customer_phone,
													onChange: (e) => setData("customer_phone", e.target.value),
													className: `w-full rounded-xl border px-4 py-3 text-sm font-medium placeholder-gray-400 focus:ring-2 outline-none transition-all ${errors.customer_phone ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-200" : "border-gray-300 bg-white focus:border-[#f15a24] focus:ring-[#f15a24]/20"}`
												}),
												errors.customer_phone && /* @__PURE__ */ jsxs("div", {
													className: "mt-2 flex items-start gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-3 py-2",
													children: [/* @__PURE__ */ jsx("svg", {
														className: "w-4 h-4 mt-0.5 flex-shrink-0 text-red-500",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: 2,
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
														})
													}), /* @__PURE__ */ jsx("span", {
														className: "font-medium",
														children: errors.customer_phone
													})]
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-bold text-gray-900 mb-2",
												children: "Full Address"
											}), /* @__PURE__ */ jsx("input", {
												required: true,
												placeholder: "House, road, area",
												value: data.shipping_address,
												onChange: (e) => setData("shipping_address", e.target.value),
												className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium placeholder-gray-400"
											})]
										}),
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
											className: "block text-sm font-bold text-gray-900 mb-2",
											children: "City"
										}), /* @__PURE__ */ jsx("input", {
											required: true,
											placeholder: "e.g. Dhaka",
											value: data.city,
											onChange: (e) => setData("city", e.target.value),
											className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium placeholder-gray-400"
										})] }),
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
											className: "block text-sm font-bold text-gray-900 mb-2",
											children: "Delivery zone"
										}), /* @__PURE__ */ jsxs("select", {
											value: data.shipping_zone,
											onChange: (e) => setData("shipping_zone", e.target.value),
											className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium",
											children: [/* @__PURE__ */ jsxs("option", {
												value: "inside_dhaka",
												children: [
													"Inside Dhaka (",
													isFreeShipping || shipInside === 0 ? "Free Delivery (৳0)" : `+${money(shipInside)}`,
													")"
												]
											}), /* @__PURE__ */ jsxs("option", {
												value: "outside_dhaka",
												children: [
													"Outside Dhaka (",
													isFreeShipping || shipOutside === 0 ? "Free Delivery (৳0)" : `+${money(shipOutside)}`,
													")"
												]
											})]
										})] }),
										app?.settings?.checkout_delivery_note_enabled !== false && app?.settings?.checkout_delivery_note_enabled !== "0" && /* @__PURE__ */ jsxs("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-bold text-gray-900 mb-2",
												children: app?.settings?.checkout_delivery_note_label || "ডেলিভারি সংক্রান্ত বিশেষ নোট (ঐচ্ছিক)"
											}), /* @__PURE__ */ jsx("textarea", {
												rows: 2,
												placeholder: "যেমন: বিকাল ৫টার পর ডেলিভারি দিন বা দারোয়ানের কাছে রাখুন...",
												value: data.delivery_note,
												onChange: (e) => setData("delivery_note", e.target.value),
												className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium placeholder-gray-400 resize-none"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 shadow-sm",
								children: [
									/* @__PURE__ */ jsx("h2", {
										className: "text-xl font-extrabold text-gray-900",
										children: "Payment method"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-5 space-y-3",
										children: [
											paySettings?.cod_enabled && /* @__PURE__ */ jsxs("label", {
												className: `flex items-center gap-4 rounded-xl border-2 px-4 py-4 cursor-pointer transition-colors ${data.payment_method === "cod" ? "border-[#f15a24] bg-[#f15a24]/5" : "border-gray-200 hover:border-[#f15a24]/50"}`,
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "radio",
														value: "cod",
														checked: data.payment_method === "cod",
														onChange: () => setData("payment_method", "cod"),
														className: "text-[#f15a24] focus:ring-[#f15a24] border-gray-300 w-5 h-5"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "font-bold text-gray-900",
														children: "Cash on Delivery"
													}),
													/* @__PURE__ */ jsxs("svg", {
														className: "ml-auto h-6 w-6 text-[#f15a24]",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "2",
														viewBox: "0 0 24 24",
														children: [/* @__PURE__ */ jsx("rect", {
															x: "2",
															y: "6",
															width: "20",
															height: "12",
															rx: "2"
														}), /* @__PURE__ */ jsx("circle", {
															cx: "12",
															cy: "12",
															r: "2.5"
														})]
													})
												]
											}),
											paySettings?.bkash_enabled && paySettings?.bkash_number && /* @__PURE__ */ jsxs("label", {
												className: `flex items-center gap-4 rounded-xl border-2 px-4 py-4 cursor-pointer transition-colors ${data.payment_method === "bkash" ? "border-[#e2136e] bg-[#e2136e]/5" : "border-gray-200 hover:border-[#e2136e]/50"}`,
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "radio",
														value: "bkash",
														checked: data.payment_method === "bkash",
														onChange: () => setData("payment_method", "bkash"),
														className: "text-[#e2136e] focus:ring-[#e2136e] border-gray-300 w-5 h-5"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "font-bold text-gray-900",
														children: "bKash"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "ml-auto rounded-md bg-[#e2136e]/10 text-[#e2136e] text-sm font-extrabold px-3 py-1.5",
														children: paySettings.bkash_number
													})
												]
											}),
											paySettings?.nagad_enabled && paySettings?.nagad_number && /* @__PURE__ */ jsxs("label", {
												className: `flex items-center gap-4 rounded-xl border-2 px-4 py-4 cursor-pointer transition-colors ${data.payment_method === "nagad" ? "border-[#f36b21] bg-[#f36b21]/5" : "border-gray-200 hover:border-[#f36b21]/50"}`,
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "radio",
														value: "nagad",
														checked: data.payment_method === "nagad",
														onChange: () => setData("payment_method", "nagad"),
														className: "text-[#f36b21] focus:ring-[#f36b21] border-gray-300 w-5 h-5"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "font-bold text-gray-900",
														children: "Nagad"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "ml-auto rounded-md bg-[#f36b21]/10 text-[#f36b21] text-sm font-extrabold px-3 py-1.5",
														children: paySettings.nagad_number
													})
												]
											}),
											paySettings?.rocket_enabled && paySettings?.rocket_number && /* @__PURE__ */ jsxs("label", {
												className: `flex items-center gap-4 rounded-xl border-2 px-4 py-4 cursor-pointer transition-colors ${data.payment_method === "rocket" ? "border-[#8c1561] bg-[#8c1561]/5" : "border-gray-200 hover:border-[#8c1561]/50"}`,
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "radio",
														value: "rocket",
														checked: data.payment_method === "rocket",
														onChange: () => setData("payment_method", "rocket"),
														className: "text-[#8c1561] focus:ring-[#8c1561] border-gray-300 w-5 h-5"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "font-bold text-gray-900",
														children: "Rocket"
													}),
													/* @__PURE__ */ jsx("span", {
														className: "ml-auto rounded-md bg-[#8c1561]/10 text-[#8c1561] text-sm font-extrabold px-3 py-1.5",
														children: paySettings.rocket_number
													})
												]
											})
										]
									}),
									!isCod && /* @__PURE__ */ jsxs("div", {
										className: "mt-5 grid sm:grid-cols-2 gap-5 p-5 bg-gray-50 rounded-xl border border-gray-100",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "sm:col-span-2 text-sm text-gray-600 font-medium",
												children: [
													"Send ",
													/* @__PURE__ */ jsx("b", {
														className: "text-gray-900 text-base",
														children: money(total)
													}),
													" to ",
													/* @__PURE__ */ jsx("b", {
														className: "text-gray-900 text-base",
														children: payNumbers[data.payment_method] || "—"
													}),
													", then enter your payment details below."
												]
											}),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-bold text-gray-900 mb-2",
												children: "Your sender number"
											}), /* @__PURE__ */ jsx("input", {
												required: true,
												value: data.payment_sender_number,
												onChange: (e) => setData("payment_sender_number", e.target.value),
												className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium bg-white"
											})] }),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-bold text-gray-900 mb-2",
												children: "Transaction ID"
											}), /* @__PURE__ */ jsx("input", {
												required: true,
												value: data.payment_txn_id,
												onChange: (e) => setData("payment_txn_id", e.target.value),
												className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium bg-white"
											})] })
										]
									})
								]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "submit",
								disabled: processing,
								className: "w-full rounded-xl bg-gray-900 text-white font-extrabold text-lg py-5 shadow-lg shadow-gray-900/30 hover:bg-black transition-all hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed disabled:transform-none",
								children: [
									/* @__PURE__ */ jsx("span", { children: "Place Order" }),
									/* @__PURE__ */ jsx("span", {
										className: "mx-3 opacity-50",
										children: "·"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "text-[#f15a24]",
										children: money(total)
									})
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-center text-sm font-medium text-gray-500",
								children: [
									"By placing your order you agree to our ",
									/* @__PURE__ */ jsx(Link, {
										href: "/terms",
										className: "underline hover:text-gray-900",
										children: "Terms"
									}),
									" & ",
									/* @__PURE__ */ jsx(Link, {
										href: "/privacy",
										className: "underline hover:text-gray-900",
										children: "Privacy Policy"
									}),
									"."
								]
							})
						]
					}), /* @__PURE__ */ jsxs("aside", {
						className: "mt-8 lg:mt-0 space-y-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 shadow-sm",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-xl font-extrabold text-gray-900",
								children: "Coupon code"
							}), couponCode ? /* @__PURE__ */ jsxs("div", {
								className: "mt-4 flex items-center justify-between gap-3 bg-green-50 border border-green-100 rounded-xl px-5 py-4",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
									className: "font-mono font-black text-green-700 text-lg",
									children: couponCode
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-sm font-bold text-green-600 mt-0.5",
									children: ["You save ", money(discount)]
								})] }), /* @__PURE__ */ jsx("button", {
									onClick: removeCoupon,
									type: "button",
									className: "text-sm font-extrabold text-gray-400 hover:text-red-600 transition-colors bg-white px-3 py-1.5 rounded-lg shadow-sm",
									children: "Remove"
								})]
							}) : /* @__PURE__ */ jsxs("form", {
								onSubmit: applyCoupon,
								className: "mt-4 flex gap-3",
								children: [/* @__PURE__ */ jsx("input", {
									required: true,
									value: couponForm.code,
									onChange: (e) => setCouponForm({
										...couponForm,
										code: e.target.value
									}),
									placeholder: "Promo code",
									className: "flex-1 rounded-xl border-gray-200 px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium"
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									className: "rounded-xl bg-gray-900 text-white font-bold px-6 shadow-md shadow-gray-900/20 hover:bg-black transition-colors",
									children: "Apply"
								})]
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 shadow-sm sticky top-8",
							children: [
								/* @__PURE__ */ jsx("h2", {
									className: "text-xl font-extrabold text-gray-900",
									children: "Your order"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-6 space-y-5",
									children: itemsList.map((item) => /* @__PURE__ */ jsxs("div", {
										className: "flex gap-4 items-center",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "relative shrink-0",
												children: [/* @__PURE__ */ jsx("img", {
													src: item.image || "",
													className: "h-16 w-16 rounded-xl object-contain border border-gray-100 bg-gray-50 p-1",
													alt: item.name
												}), /* @__PURE__ */ jsx("span", {
													className: "absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-gray-900 text-white text-xs font-black shadow-md shadow-gray-900/20",
													children: item.qty
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex-1 min-w-0",
												children: [/* @__PURE__ */ jsx("p", {
													className: "text-sm font-bold text-gray-900 truncate leading-snug",
													children: item.name
												}), item.variant && /* @__PURE__ */ jsx("p", {
													className: "text-xs font-medium text-gray-500 mt-1",
													children: item.variant
												})]
											}),
											/* @__PURE__ */ jsx("span", {
												className: "text-sm font-black text-gray-900",
												children: money(item.line_total)
											})
										]
									}, item.key))
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-6 space-y-3 text-sm border-t border-gray-100 pt-6",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex justify-between font-medium",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-gray-500",
												children: "Subtotal"
											}), /* @__PURE__ */ jsx("span", {
												className: "text-gray-900 font-bold",
												children: money(subtotal)
											})]
										}),
										discount > 0 && /* @__PURE__ */ jsxs("div", {
											className: "flex justify-between font-medium text-green-600",
											children: [/* @__PURE__ */ jsxs("span", { children: [
												"Discount (",
												couponCode,
												")"
											] }), /* @__PURE__ */ jsxs("span", {
												className: "font-bold",
												children: ["−", money(discount)]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex justify-between font-medium items-center",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-gray-500",
												children: "Delivery"
											}), fee === 0 || isFreeShipping ? /* @__PURE__ */ jsx("span", {
												className: "font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs",
												children: "Free (৳0)"
											}) : /* @__PURE__ */ jsx("span", {
												className: "text-gray-900 font-bold",
												children: money(fee)
											})]
										}),
										tax > 0 && /* @__PURE__ */ jsxs("div", {
											className: "flex justify-between font-medium",
											children: [/* @__PURE__ */ jsxs("span", {
												className: "text-gray-500",
												children: [
													"Tax (",
													taxPercent,
													"%)"
												]
											}), /* @__PURE__ */ jsx("span", {
												className: "text-gray-900 font-bold",
												children: money(tax)
											})]
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-5 pt-5 border-t border-gray-100 flex flex-col gap-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-extrabold text-gray-900 text-lg",
											children: "Total"
										}), /* @__PURE__ */ jsx("span", {
											className: "text-3xl font-black text-[#f15a24]",
											children: money(total)
										})]
									}), isCod && /* @__PURE__ */ jsx("p", {
										className: "text-sm font-bold text-gray-500 text-right",
										children: "Payable upon delivery"
									})]
								})
							]
						})]
					})]
				})]
			})]
		})
	] });
}
//#endregion
export { CheckoutPage as default };
