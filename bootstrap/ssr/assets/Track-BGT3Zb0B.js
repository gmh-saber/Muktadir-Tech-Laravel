import { r as imageUrl } from "./utils-B7t-WX31.js";
import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, useForm, usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Storefront/Track.jsx
function TrackPage({ order }) {
	const { app } = usePage().props;
	const { data, setData, post, processing, errors } = useForm({
		order_number: "",
		phone: ""
	});
	const submit = (e) => {
		e.preventDefault();
		post("/track");
	};
	const getStatusColor = (status) => {
		switch (status) {
			case "pending": return "bg-yellow-500";
			case "processing": return "bg-blue-500";
			case "shipped": return "bg-indigo-500";
			case "delivered": return "bg-green-500";
			case "cancelled": return "bg-red-500";
			default: return "bg-gray-300";
		}
	};
	const steps = [
		"pending",
		"processing",
		"shipped",
		"delivered"
	];
	const currentStepIndex = order ? steps.indexOf(order.status) : -1;
	const getItemImage = (item) => {
		if (item.image_url) return item.image_url;
		if (item.image) return imageUrl(item.image, item.product_name);
		if (item.product?.images?.[0]?.path) return imageUrl(item.product.images[0].path, item.product_name);
		return null;
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Track Order" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-3xl mx-auto px-4 py-12",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "text-center mb-8",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-3xl font-extrabold text-gray-900 tracking-tight",
				children: "Track Your Order"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-2 text-gray-500",
				children: "Enter your order details below to check the current status."
			})]
		}), !order ? /* @__PURE__ */ jsx("div", {
			className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 max-w-lg mx-auto",
			children: /* @__PURE__ */ jsxs("form", {
				onSubmit: submit,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							className: "block text-sm font-semibold text-gray-700 mb-1",
							children: "Order Number"
						}),
						/* @__PURE__ */ jsx("input", {
							type: "text",
							value: data.order_number,
							onChange: (e) => setData("order_number", e.target.value),
							className: "w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#f15a24] focus:ring focus:ring-[#f15a24]/20 transition-all outline-none",
							placeholder: "e.g. #32 or 32",
							required: true
						}),
						errors.order_number && /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-red-500",
							children: errors.order_number
						})
					] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							className: "block text-sm font-semibold text-gray-700 mb-1",
							children: "Phone Number"
						}),
						/* @__PURE__ */ jsx("input", {
							type: "text",
							value: data.phone,
							onChange: (e) => setData("phone", e.target.value),
							className: "w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#f15a24] focus:ring focus:ring-[#f15a24]/20 transition-all outline-none",
							placeholder: "Billing Phone Number",
							required: true
						}),
						errors.phone && /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-red-500",
							children: errors.phone
						})
					] }),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: processing,
						className: "w-full h-11 bg-[#f15a24] hover:bg-[#d94b1a] text-white rounded-xl font-bold transition-colors disabled:opacity-70",
						children: processing ? "Searching..." : "Track Order"
					})
				]
			})
		}) : /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "bg-gray-50 p-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-gray-500 font-semibold mb-1",
						children: ["Order ", /* @__PURE__ */ jsxs("span", {
							className: "text-gray-900 font-bold",
							children: ["#", order.order_number]
						})]
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-xs text-gray-400",
						children: ["Placed on ", new Date(order.created_at).toLocaleDateString()]
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("span", { className: `w-2.5 h-2.5 rounded-full ${getStatusColor(order.status)}` }), /* @__PURE__ */ jsx("span", {
							className: "text-sm font-bold text-gray-700 capitalize",
							children: order.status
						})]
					})]
				}),
				order.status !== "cancelled" && /* @__PURE__ */ jsx("div", {
					className: "p-8 border-b border-gray-100",
					children: /* @__PURE__ */ jsxs("div", {
						className: "relative flex justify-between items-center max-w-lg mx-auto",
						children: [
							/* @__PURE__ */ jsx("div", { className: "absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0" }),
							/* @__PURE__ */ jsx("div", {
								className: "absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#f15a24] rounded-full z-0 transition-all duration-500",
								style: { width: `${Math.max(0, currentStepIndex) / (steps.length - 1) * 100}%` }
							}),
							steps.map((step, index) => {
								const isCompleted = index <= currentStepIndex;
								return /* @__PURE__ */ jsxs("div", {
									className: "relative z-10 flex flex-col items-center gap-2",
									children: [/* @__PURE__ */ jsx("div", {
										className: `w-8 h-8 rounded-full flex items-center justify-center border-2 bg-white transition-colors
                          ${isCompleted ? "border-[#f15a24] text-[#f15a24]" : "border-gray-200 text-gray-300"}
                          ${index === currentStepIndex ? "ring-4 ring-[#f15a24]/20" : ""}
                        `,
										children: isCompleted ? /* @__PURE__ */ jsx("svg", {
											className: "w-4 h-4",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "3",
											viewBox: "0 0 24 24",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M5 13l4 4L19 7"
											})
										}) : /* @__PURE__ */ jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-gray-200" })
									}), /* @__PURE__ */ jsx("span", {
										className: `text-[11px] font-bold uppercase tracking-wide absolute top-10 whitespace-nowrap ${isCompleted ? "text-gray-800" : "text-gray-400"}`,
										children: step
									})]
								}, step);
							})
						]
					})
				}),
				order.status === "cancelled" && /* @__PURE__ */ jsx("div", {
					className: "p-8 border-b border-gray-100 text-center text-red-500 font-bold text-lg",
					children: "This order has been cancelled."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "p-6",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "text-sm font-bold text-gray-900 mb-4",
							children: "Order Summary"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "space-y-4",
							children: order.items?.map((item) => {
								const thumb = getItemImage(item);
								return /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-4",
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
												/* @__PURE__ */ jsx("p", {
													className: "text-sm font-bold text-gray-800 truncate",
													children: item.product_name
												}),
												item.variant && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-gray-500",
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
											className: "font-bold text-sm text-gray-900",
											children: ["৳", Number(item.line_total || item.quantity * item.unit_price).toLocaleString()]
										})
									]
								}, item.id);
							})
						}),
						/* @__PURE__ */ jsx("hr", { className: "my-6 border-gray-100" }),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-2 text-sm text-gray-600",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Subtotal" }), /* @__PURE__ */ jsxs("span", {
										className: "font-semibold text-gray-900",
										children: ["৳", Number(order.subtotal || 0).toLocaleString()]
									})]
								}),
								Number(order.discount_amount || 0) > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-green-600 font-medium",
									children: [/* @__PURE__ */ jsxs("span", { children: ["Discount ", order.coupon_code ? `(${order.coupon_code})` : ""] }), /* @__PURE__ */ jsxs("span", { children: ["-৳", Number(order.discount_amount).toLocaleString()] })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Delivery Fee" }), /* @__PURE__ */ jsx("span", {
										className: "font-semibold text-gray-900",
										children: Number(order.shipping_charge || 0) === 0 ? "Free" : `৳${Number(order.shipping_charge).toLocaleString()}`
									})]
								}),
								/* @__PURE__ */ jsx("hr", { className: "my-2 border-gray-100" }),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between items-center font-extrabold text-lg text-gray-900",
									children: [/* @__PURE__ */ jsx("span", { children: "Total" }), /* @__PURE__ */ jsxs("span", {
										className: "text-[#f15a24]",
										children: ["৳", Number(order.total).toLocaleString()]
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "bg-gray-50 p-6 border-t border-gray-100 text-center",
					children: /* @__PURE__ */ jsx("button", {
						onClick: () => window.location.href = "/track",
						className: "text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors",
						children: "Track Another Order"
					})
				})
			]
		})]
	})] });
}
//#endregion
export { TrackPage as default };
