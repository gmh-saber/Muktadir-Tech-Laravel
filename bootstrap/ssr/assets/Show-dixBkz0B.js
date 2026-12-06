import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { t as CourierRatioBreakdown } from "./CourierRatioBreakdown-CbjfYnXU.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from "react";
//#region resources/js/Components/CourierShipModal.jsx
var COURIERS = [
	{
		value: "steadfast",
		label: "Steadfast Courier",
		color: "text-green-700"
	},
	{
		value: "pathao",
		label: "Pathao Courier",
		color: "text-blue-700"
	},
	{
		value: "redx",
		label: "RedX Courier",
		color: "text-red-700"
	}
];
function Spinner() {
	return /* @__PURE__ */ jsxs("svg", {
		className: "animate-spin w-4 h-4 text-white",
		fill: "none",
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ jsx("circle", {
			className: "opacity-25",
			cx: "12",
			cy: "12",
			r: "10",
			stroke: "currentColor",
			strokeWidth: "4"
		}), /* @__PURE__ */ jsx("path", {
			className: "opacity-75",
			fill: "currentColor",
			d: "M4 12a8 8 0 018-8v8z"
		})]
	});
}
function CourierShipModal({ order, onClose }) {
	const [courier, setCourier] = useState("steadfast");
	const [codAmount, setCodAmount] = useState(order.total ?? 0);
	const [weight, setWeight] = useState("0.5");
	const [note, setNote] = useState(order.note ?? "");
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setResult(null);
		try {
			const csrfToken = document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content") ?? "";
			const res = await fetch(`/admin/orders/${order.id}/send-to-courier`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-CSRF-TOKEN": csrfToken,
					"Accept": "application/json"
				},
				body: JSON.stringify({
					courier_provider: courier,
					cod_amount: parseFloat(codAmount),
					item_weight: parseFloat(weight),
					note
				})
			});
			const data = await res.json();
			if (res.ok && data.success) {
				setResult({
					success: true,
					message: data.message,
					tracking_code: data.tracking_code
				});
				setTimeout(() => {
					router.reload({ only: ["order"] });
				}, 2e3);
			} else setResult({
				success: false,
				message: data.message ?? "An error occurred. Please check your courier API credentials."
			});
		} catch (err) {
			setResult({
				success: false,
				message: err.message ?? "Network error. Please try again."
			});
		} finally {
			setLoading(false);
		}
	};
	const selectedCourier = COURIERS.find((c) => c.value === courier);
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute inset-0 bg-black/50 backdrop-blur-sm",
			onClick: onClose
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_.2s_ease]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/60",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "font-black text-gray-900 text-lg",
					children: "Ship via Courier"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-xs text-gray-500 mt-0.5",
					children: ["Order #", order.order_number]
				})] }), /* @__PURE__ */ jsx("button", {
					onClick: onClose,
					className: "p-2 rounded-xl hover:bg-gray-200 transition-colors text-gray-500",
					children: /* @__PURE__ */ jsx("svg", {
						className: "w-5 h-5",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M6 18L18 6M6 6l12 12"
						})
					})
				})]
			}), /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "p-6 space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2",
						children: "Courier Provider"
					}), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-3 gap-2",
						children: COURIERS.map((c) => /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setCourier(c.value),
							className: `p-3 rounded-xl border-2 text-sm font-semibold transition-all ${courier === c.value ? "border-orange-500 bg-orange-50 text-orange-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`,
							children: c.label
						}, c.value))
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-gray-50 rounded-xl p-4 space-y-2 text-sm",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1",
							children: "Delivery Details"
						}), /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-x-4 gap-y-1 text-gray-700",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-gray-400 text-xs",
									children: "Name: "
								}), order.customer_name] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-gray-400 text-xs",
									children: "Phone: "
								}), order.customer_phone] }),
								/* @__PURE__ */ jsxs("div", {
									className: "col-span-2",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-gray-400 text-xs",
											children: "Address: "
										}),
										order.shipping_address,
										", ",
										order.city
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
							children: "COD Amount (৳)"
						}), /* @__PURE__ */ jsx("input", {
							type: "number",
							min: "0",
							step: "0.01",
							required: true,
							value: codAmount,
							onChange: (e) => setCodAmount(e.target.value),
							className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
						})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
							children: "Item Weight (kg)"
						}), /* @__PURE__ */ jsx("input", {
							type: "number",
							min: "0.1",
							step: "0.1",
							value: weight,
							onChange: (e) => setWeight(e.target.value),
							className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
						children: "Delivery Note (optional)"
					}), /* @__PURE__ */ jsx("textarea", {
						rows: 2,
						value: note,
						onChange: (e) => setNote(e.target.value),
						placeholder: "e.g. Call before delivery",
						className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none resize-none"
					})] }),
					result && /* @__PURE__ */ jsxs("div", {
						className: `rounded-xl p-4 text-sm font-medium flex items-start gap-3 ${result.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`,
						children: [/* @__PURE__ */ jsx("div", {
							className: "shrink-0 mt-0.5",
							children: result.success ? /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5 text-green-600",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: "2",
									d: "M5 13l4 4L19 7"
								})
							}) : /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5 text-red-500",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: "2",
									d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								})
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", { children: result.message }), result.tracking_code && /* @__PURE__ */ jsxs("p", {
							className: "mt-1 font-mono text-xs bg-white/60 inline-block px-2 py-0.5 rounded",
							children: ["Parcel ID: ", result.tracking_code]
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex gap-3 pt-1",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: onClose,
							className: "flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors",
							children: "Cancel"
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: loading || result?.success,
							className: "flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2",
							children: loading ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Spinner, {}), " Shipping..."] }) : `Ship via ${selectedCourier?.label}`
						})]
					})
				]
			})]
		})]
	});
}
//#endregion
//#region resources/js/Pages/Admin/Orders/Show.jsx
function StatusBadge({ status }) {
	return /* @__PURE__ */ jsx("span", {
		className: `px-2.5 py-1 text-xs font-medium rounded-full capitalize ${{
			pending: "bg-amber-100 text-amber-700",
			confirmed: "bg-blue-100 text-blue-700",
			shipped: "bg-purple-100 text-purple-700",
			delivered: "bg-green-100 text-green-700",
			cancelled: "bg-red-100 text-red-700"
		}[status] || "bg-gray-100 text-gray-600"}`,
		children: status
	});
}
function PaymentBadge({ status }) {
	return /* @__PURE__ */ jsx("span", {
		className: `px-2.5 py-1 text-xs font-medium rounded-full capitalize ${{
			pending: "bg-amber-100 text-amber-700",
			verified: "bg-green-100 text-green-700",
			rejected: "bg-red-100 text-red-700",
			cod: "bg-gray-100 text-gray-600"
		}[status] || "bg-gray-100 text-gray-600"}`,
		children: status
	});
}
function getCsrfToken() {
	const meta = document.querySelector("meta[name=\"csrf-token\"]");
	return meta ? meta.content : "";
}
function FraudHistoryPanel({ order, initialFraudResult = null }) {
	const [activeTab, setActiveTab] = useState("fraud");
	const [fraudLoading, setFraudLoading] = useState(false);
	const [fraudResult, setFraudResult] = useState(initialFraudResult);
	const [fraudError, setFraudError] = useState(null);
	const runFraudCheck = async () => {
		if (!order.customer_phone) return;
		setFraudLoading(true);
		setFraudError(null);
		setFraudResult(null);
		try {
			const res = await fetch("/admin/orders/check-fraud", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-CSRF-TOKEN": getCsrfToken(),
					"Accept": "application/json"
				},
				body: JSON.stringify({ phone: order.customer_phone })
			});
			const json = await res.json();
			if (!res.ok) throw new Error(json.error || "Unknown error");
			setFraudResult(json);
		} catch (err) {
			setFraudError(err.message);
		} finally {
			setFraudLoading(false);
		}
	};
	const [histLoading, setHistLoading] = useState(false);
	const [histResult, setHistResult] = useState(null);
	const [histError, setHistError] = useState(null);
	const [histLoaded, setHistLoaded] = useState(false);
	const loadHistory = useCallback(async () => {
		if (histLoaded || !order.customer_phone) return;
		setHistLoading(true);
		setHistError(null);
		try {
			const params = new URLSearchParams({
				phone: order.customer_phone,
				order_id: order.id
			});
			const res = await fetch(`/admin/orders/customer-history?${params}`, { headers: { "Accept": "application/json" } });
			const json = await res.json();
			if (!res.ok) throw new Error(json.error || "Failed to load history");
			setHistResult(json);
			setHistLoaded(true);
		} catch (err) {
			setHistError(err.message);
		} finally {
			setHistLoading(false);
		}
	}, [
		histLoaded,
		order.customer_phone,
		order.id
	]);
	useEffect(() => {
		if (activeTab === "history") loadHistory();
	}, [activeTab, loadHistory]);
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "p-5 border-b border-gray-100 flex items-center gap-3",
				children: [
					/* @__PURE__ */ jsx("svg", {
						className: "w-4 h-4 text-violet-500 shrink-0",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: 2,
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
						})
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "font-semibold text-gray-900 text-sm",
						children: "Fraud & History"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "text-xs text-gray-400 font-mono bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-100",
						children: order.customer_phone
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex border-b border-gray-100",
				children: [{
					key: "fraud",
					label: "🛡 Fraud Check"
				}, {
					key: "history",
					label: "📋 Order History"
				}].map((t) => /* @__PURE__ */ jsx("button", {
					onClick: () => setActiveTab(t.key),
					className: `flex-1 py-2.5 text-xs font-semibold transition-all ${activeTab === t.key ? "text-violet-600 border-b-2 border-violet-500 bg-violet-50/40" : "text-gray-400 hover:text-gray-600"}`,
					children: t.label
				}, t.key))
			}),
			activeTab === "fraud" && /* @__PURE__ */ jsxs("div", {
				className: "p-5 space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("div", {
							className: "flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-700 font-mono",
							children: order.customer_phone || "—"
						}), /* @__PURE__ */ jsx("button", {
							onClick: runFraudCheck,
							disabled: fraudLoading || !order.customer_phone,
							className: "shrink-0 px-4 py-2.5 bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2",
							children: fraudLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
								className: "animate-spin w-3.5 h-3.5",
								fill: "none",
								viewBox: "0 0 24 24",
								children: [/* @__PURE__ */ jsx("circle", {
									className: "opacity-25",
									cx: "12",
									cy: "12",
									r: "10",
									stroke: "currentColor",
									strokeWidth: "4"
								}), /* @__PURE__ */ jsx("path", {
									className: "opacity-75",
									fill: "currentColor",
									d: "M4 12a8 8 0 018-8v8H4z"
								})]
							}), "Checking…"] }) : fraudResult ? "Re-check Fraud" : "Check Fraud"
						})]
					}),
					fraudError && /* @__PURE__ */ jsxs("div", {
						className: "bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-700 flex items-start gap-2",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4 shrink-0 mt-0.5",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: 2,
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							})
						}), fraudError]
					}),
					!fraudResult && !fraudLoading && !fraudError && /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-400 text-center py-6",
						children: "Click “Check Fraud” to query the active fraud guard provider for this phone number."
					}),
					fraudResult && /* @__PURE__ */ jsx("div", {
						className: "pt-2",
						children: /* @__PURE__ */ jsx(CourierRatioBreakdown, { data: fraudResult })
					})
				]
			}),
			activeTab === "history" && /* @__PURE__ */ jsxs("div", {
				className: "p-5 space-y-4",
				children: [
					histLoading && /* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-center py-8 gap-3 text-gray-400",
						children: [/* @__PURE__ */ jsxs("svg", {
							className: "animate-spin w-5 h-5",
							fill: "none",
							viewBox: "0 0 24 24",
							children: [/* @__PURE__ */ jsx("circle", {
								className: "opacity-25",
								cx: "12",
								cy: "12",
								r: "10",
								stroke: "currentColor",
								strokeWidth: "4"
							}), /* @__PURE__ */ jsx("path", {
								className: "opacity-75",
								fill: "currentColor",
								d: "M4 12a8 8 0 018-8v8H4z"
							})]
						}), "Loading order history…"]
					}),
					histError && /* @__PURE__ */ jsxs("div", {
						className: "bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-700 flex items-start gap-2",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4 shrink-0 mt-0.5",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: 2,
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							})
						}), histError]
					}),
					histResult && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							{
								label: "Total Orders",
								value: histResult.summary.total,
								color: "text-gray-800"
							},
							{
								label: "Success Rate",
								value: `${histResult.summary.success_rate}%`,
								color: histResult.summary.success_rate >= 75 ? "text-green-600" : histResult.summary.success_rate >= 50 ? "text-amber-600" : "text-red-600"
							},
							{
								label: "Delivered",
								value: histResult.summary.delivered,
								color: "text-green-600"
							},
							{
								label: "Cancelled",
								value: histResult.summary.cancelled,
								color: "text-red-500"
							}
						].map((s) => /* @__PURE__ */ jsxs("div", {
							className: "bg-gray-50 rounded-xl p-3 border border-gray-100 text-center",
							children: [/* @__PURE__ */ jsx("p", {
								className: `text-xl font-black ${s.color}`,
								children: s.value
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 mt-0.5",
								children: s.label
							})]
						}, s.label))
					}), histResult.orders.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-400 text-center py-6",
						children: "No previous orders found for this phone number."
					}) : /* @__PURE__ */ jsx("div", {
						className: "border border-gray-100 rounded-xl overflow-hidden",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-xs",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "bg-gray-50 text-gray-400 uppercase tracking-wide font-semibold",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-3.5 py-2.5 text-left",
										children: "Order #"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-3.5 py-2.5 text-right",
										children: "Amount"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-3.5 py-2.5 text-center",
										children: "Status"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-3.5 py-2.5 text-right",
										children: "Date"
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: histResult.orders.map((o) => /* @__PURE__ */ jsxs("tr", {
									className: `hover:bg-gray-50/50 transition-colors ${o.id === order.id ? "bg-violet-50/40" : ""}`,
									children: [
										/* @__PURE__ */ jsxs("td", {
											className: "px-3.5 py-2.5",
											children: [/* @__PURE__ */ jsxs("a", {
												href: `/admin/orders/${o.id}`,
												className: `font-semibold hover:underline ${o.id === order.id ? "text-violet-600" : "text-orange-500"}`,
												children: ["#", o.order_number]
											}), o.id === order.id && /* @__PURE__ */ jsx("span", {
												className: "ml-1.5 text-[10px] bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full font-medium",
												children: "current"
											})]
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-3.5 py-2.5 text-right font-semibold text-gray-800",
											children: ["৳", Number(o.total).toLocaleString()]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-3.5 py-2.5 text-center",
											children: /* @__PURE__ */ jsx(StatusBadge, { status: o.status })
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-3.5 py-2.5 text-right text-gray-400",
											children: o.date
										})
									]
								}, o.id))
							})]
						})
					})] })
				]
			})
		]
	});
}
function EditCustomerModal({ order, onClose }) {
	const { data, setData, patch, processing, errors } = useForm({
		customer_name: order.customer_name || "",
		customer_phone: order.customer_phone || "",
		customer_email: order.customer_email || "",
		shipping_address: order.shipping_address || "",
		city: order.city || "",
		postal_code: order.postal_code || "",
		shipping_zone: order.shipping_zone || "inside_dhaka",
		delivery_note: order.delivery_note || ""
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		patch(`/admin/orders/${order.id}`, {
			preserveScroll: true,
			onSuccess: () => onClose()
		});
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute inset-0 bg-black/50 backdrop-blur-sm",
			onClick: onClose
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_.2s_ease]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/60",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "font-black text-gray-900 text-lg",
					children: "Edit Customer Details"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-xs text-gray-500 mt-0.5",
					children: ["Order #", order.order_number]
				})] }), /* @__PURE__ */ jsx("button", {
					onClick: onClose,
					className: "p-2 rounded-xl hover:bg-gray-200 transition-colors text-gray-500",
					children: /* @__PURE__ */ jsx("svg", {
						className: "w-5 h-5",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M6 18L18 6M6 6l12 12"
						})
					})
				})]
			}), /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "p-6 space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "sm:col-span-2",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "Customer Name *"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									required: true,
									value: data.customer_name,
									onChange: (e) => setData("customer_name", e.target.value),
									className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
								}),
								errors.customer_name && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-red-500 mt-1",
									children: errors.customer_name
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Phone Number *"
							}),
							/* @__PURE__ */ jsx("input", {
								type: "text",
								required: true,
								value: data.customer_phone,
								onChange: (e) => setData("customer_phone", e.target.value),
								className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
							}),
							errors.customer_phone && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-red-500 mt-1",
								children: errors.customer_phone
							})
						] }),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Email (Optional)"
							}),
							/* @__PURE__ */ jsx("input", {
								type: "email",
								value: data.customer_email,
								onChange: (e) => setData("customer_email", e.target.value),
								className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
							}),
							errors.customer_email && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-red-500 mt-1",
								children: errors.customer_email
							})
						] }),
						/* @__PURE__ */ jsxs("div", {
							className: "sm:col-span-2",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "Delivery Address *"
								}),
								/* @__PURE__ */ jsx("textarea", {
									rows: 2,
									required: true,
									value: data.shipping_address,
									onChange: (e) => setData("shipping_address", e.target.value),
									className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none resize-none"
								}),
								errors.shipping_address && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-red-500 mt-1",
									children: errors.shipping_address
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "City"
							}),
							/* @__PURE__ */ jsx("input", {
								type: "text",
								value: data.city,
								onChange: (e) => setData("city", e.target.value),
								className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
							}),
							errors.city && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-red-500 mt-1",
								children: errors.city
							})
						] }),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Postal Code"
							}),
							/* @__PURE__ */ jsx("input", {
								type: "text",
								value: data.postal_code,
								onChange: (e) => setData("postal_code", e.target.value),
								className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none"
							}),
							errors.postal_code && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-red-500 mt-1",
								children: errors.postal_code
							})
						] }),
						/* @__PURE__ */ jsxs("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Shipping Zone"
							}), /* @__PURE__ */ jsxs("select", {
								value: data.shipping_zone,
								onChange: (e) => setData("shipping_zone", e.target.value),
								className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none",
								children: [/* @__PURE__ */ jsx("option", {
									value: "inside_dhaka",
									children: "Inside Dhaka"
								}), /* @__PURE__ */ jsx("option", {
									value: "outside_dhaka",
									children: "Outside Dhaka"
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "sm:col-span-2",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "Delivery Note / Special Instructions"
								}),
								/* @__PURE__ */ jsx("textarea", {
									rows: 2,
									value: data.delivery_note,
									onChange: (e) => setData("delivery_note", e.target.value),
									placeholder: "Special delivery instructions from customer...",
									className: "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 outline-none resize-none"
								}),
								errors.delivery_note && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-red-500 mt-1",
									children: errors.delivery_note
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 pt-3 border-t border-gray-100",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: onClose,
						className: "flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors",
						children: "Cancel"
					}), /* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: processing,
						className: "flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2",
						children: processing ? "Saving..." : "Update Details"
					})]
				})]
			})]
		})]
	});
}
function OrderShow({ order, fraudData = null, bdcourier = null, fogProvider = "bdcourier" }) {
	const initialFraud = fraudData ?? bdcourier;
	const [showCourierModal, setShowCourierModal] = useState(false);
	const [showEditCustomerModal, setShowEditCustomerModal] = useState(false);
	useEffect(() => {
		if (new URLSearchParams(window.location.search).get("ship") === "1") {
			setShowCourierModal(true);
			window.history.replaceState({}, "", window.location.pathname);
		}
	}, []);
	const [copiedKey, setCopiedKey] = useState(null);
	const copyText = (text, key) => {
		if (!text) return;
		try {
			if (navigator?.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {
				const ta = document.createElement("textarea");
				ta.value = text;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand("copy");
				document.body.removeChild(ta);
			});
			else {
				const ta = document.createElement("textarea");
				ta.value = text;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand("copy");
				document.body.removeChild(ta);
			}
		} catch (e) {}
		setCopiedKey(key);
		setTimeout(() => setCopiedKey(null), 2e3);
	};
	const { data, setData, patch, processing } = useForm({
		status: order.status,
		payment_status: order.payment_status,
		internal_note: order.internal_note || ""
	});
	const submit = (e) => {
		e.preventDefault();
		patch(`/admin/orders/${order.id}`);
	};
	const handleVerify = () => router.post(`/admin/orders/${order.id}/verify`);
	const handleReject = () => {
		window.showConfirm("Reject payment?", () => router.post(`/admin/orders/${order.id}/reject`));
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Head, { title: `Order #${order.order_number}` }),
		/* @__PURE__ */ jsx(AdminLayout, {
			title: `Order #${order.order_number}`,
			children: /* @__PURE__ */ jsxs("div", {
				className: "w-full max-w-7xl mx-auto space-y-6 min-w-0",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ jsxs("a", {
								href: "/admin/orders",
								className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1",
								children: [/* @__PURE__ */ jsx("svg", {
									width: "14",
									height: "14",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
								}), "Orders"]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-gray-300",
								children: "/"
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "text-sm font-semibold text-gray-800",
								children: ["#", order.order_number]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "ml-auto flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx(StatusBadge, { status: order.status }),
									/* @__PURE__ */ jsx(PaymentBadge, { status: order.payment_status }),
									/* @__PURE__ */ jsxs("a", {
										href: `/admin/orders/${order.id}/invoice`,
										target: "_blank",
										rel: "noreferrer",
										className: "ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold transition-colors shadow-sm",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-gray-500",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											strokeWidth: "2",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
											})
										}), "Print Invoice"]
									}),
									/* @__PURE__ */ jsxs("button", {
										onClick: () => setShowCourierModal(true),
										className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors shadow-sm",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											strokeWidth: "2",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M10 12a1 1 0 100 2h4a1 1 0 100-2h-4z"
											})
										}), "Ship via Courier"]
									})
								]
							})
						]
					}),
					order.is_fraud_flagged && /* @__PURE__ */ jsxs("div", {
						className: "bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5 text-rose-600 shrink-0 mt-0.5",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: 2,
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm font-bold text-rose-800",
							children: "High Fraud Risk Flagged at Checkout"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs text-rose-700 mt-0.5",
							children: order.fraud_flag_reason || "This phone number was flagged by the active fraud guard provider."
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 xl:grid-cols-3 gap-6 min-w-0",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "xl:col-span-2 space-y-6 min-w-0",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
									children: [/* @__PURE__ */ jsx("div", {
										className: "p-5 border-b border-gray-50",
										children: /* @__PURE__ */ jsx("h2", {
											className: "font-semibold text-gray-900",
											children: "Items Ordered"
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ jsxs("table", {
											className: "w-full text-sm",
											children: [
												/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
													className: "bg-gray-50/50 text-xs font-semibold text-gray-400 uppercase",
													children: [
														/* @__PURE__ */ jsx("th", {
															className: "px-5 py-3 text-left",
															children: "Product"
														}),
														/* @__PURE__ */ jsx("th", {
															className: "px-5 py-3 text-center",
															children: "Qty"
														}),
														/* @__PURE__ */ jsx("th", {
															className: "px-5 py-3 text-right",
															children: "Price"
														}),
														/* @__PURE__ */ jsx("th", {
															className: "px-5 py-3 text-right",
															children: "Subtotal"
														})
													]
												}) }),
												/* @__PURE__ */ jsx("tbody", {
													className: "divide-y divide-gray-50",
													children: (order.items || []).map((item) => /* @__PURE__ */ jsxs("tr", { children: [
														/* @__PURE__ */ jsxs("td", {
															className: "px-5 py-3.5",
															children: [/* @__PURE__ */ jsx("p", {
																className: "font-medium text-gray-800",
																children: item.product_name
															}), item.variant_label && /* @__PURE__ */ jsx("p", {
																className: "text-xs text-gray-400",
																children: item.variant_label
															})]
														}),
														/* @__PURE__ */ jsx("td", {
															className: "px-5 py-3.5 text-center text-gray-600",
															children: item.quantity
														}),
														/* @__PURE__ */ jsxs("td", {
															className: "px-5 py-3.5 text-right text-gray-600",
															children: ["৳", Number(item.unit_price).toLocaleString()]
														}),
														/* @__PURE__ */ jsxs("td", {
															className: "px-5 py-3.5 text-right font-semibold text-gray-900",
															children: ["৳", Number(item.subtotal).toLocaleString()]
														})
													] }, item.id))
												}),
												/* @__PURE__ */ jsxs("tfoot", {
													className: "divide-y divide-gray-100 bg-gray-50/50",
													children: [
														/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", {
															colSpan: "3",
															className: "px-5 py-2.5 text-right text-xs font-medium text-gray-500",
															children: "Subtotal"
														}), /* @__PURE__ */ jsxs("td", {
															className: "px-5 py-2.5 text-right text-xs font-semibold text-gray-800",
															children: ["৳", Number(order.subtotal || 0).toLocaleString()]
														})] }),
														Number(order.discount_amount || 0) > 0 && /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsxs("td", {
															colSpan: "3",
															className: "px-5 py-2.5 text-right text-xs font-medium text-green-600",
															children: ["Discount ", order.coupon_code ? `(${order.coupon_code})` : ""]
														}), /* @__PURE__ */ jsxs("td", {
															className: "px-5 py-2.5 text-right text-xs font-bold text-green-600",
															children: ["-৳", Number(order.discount_amount).toLocaleString()]
														})] }),
														/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsxs("td", {
															colSpan: "3",
															className: "px-5 py-2.5 text-right text-xs font-medium text-gray-500",
															children: [
																"Shipping (",
																order.shipping_zone === "inside_dhaka" ? "Inside Dhaka" : "Outside Dhaka",
																")"
															]
														}), /* @__PURE__ */ jsx("td", {
															className: "px-5 py-2.5 text-right text-xs font-semibold text-gray-800",
															children: Number(order.shipping_charge || 0) === 0 ? /* @__PURE__ */ jsx("span", {
																className: "text-green-600 font-bold",
																children: "Free"
															}) : `৳${Number(order.shipping_charge).toLocaleString()}`
														})] }),
														Number(order.tax || 0) > 0 && /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", {
															colSpan: "3",
															className: "px-5 py-2.5 text-right text-xs font-medium text-gray-500",
															children: "Tax / VAT"
														}), /* @__PURE__ */ jsxs("td", {
															className: "px-5 py-2.5 text-right text-xs font-semibold text-gray-800",
															children: ["৳", Number(order.tax).toLocaleString()]
														})] }),
														/* @__PURE__ */ jsxs("tr", {
															className: "border-t-2 border-gray-200 bg-orange-50/30",
															children: [/* @__PURE__ */ jsx("td", {
																colSpan: "3",
																className: "px-5 py-3.5 text-right font-bold text-gray-800 text-sm",
																children: "Total Amount"
															}), /* @__PURE__ */ jsxs("td", {
																className: "px-5 py-3.5 text-right font-black text-lg text-orange-600",
																children: ["৳", Number(order.total).toLocaleString()]
															})]
														})
													]
												})
											]
										})
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
									children: [/* @__PURE__ */ jsx("h2", {
										className: "font-semibold text-gray-900 mb-4",
										children: "Update Order"
									}), /* @__PURE__ */ jsxs("form", {
										onSubmit: submit,
										className: "space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-sm font-medium text-gray-700 mb-1.5",
													children: "Order Status"
												}), /* @__PURE__ */ jsx("select", {
													value: data.status,
													onChange: (e) => setData("status", e.target.value),
													className: "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 capitalize",
													children: [
														"pending",
														"confirmed",
														"shipped",
														"delivered",
														"cancelled"
													].map((s) => /* @__PURE__ */ jsx("option", {
														value: s,
														className: "capitalize",
														children: s
													}, s))
												})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-sm font-medium text-gray-700 mb-1.5",
													children: "Payment Status"
												}), /* @__PURE__ */ jsx("select", {
													value: data.payment_status,
													onChange: (e) => setData("payment_status", e.target.value),
													className: "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300",
													children: [
														"pending",
														"verified",
														"rejected"
													].map((s) => /* @__PURE__ */ jsx("option", {
														value: s,
														children: s
													}, s))
												})] })]
											}),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-medium text-gray-700 mb-1.5",
												children: "Internal Note"
											}), /* @__PURE__ */ jsx("textarea", {
												value: data.internal_note,
												onChange: (e) => setData("internal_note", e.target.value),
												rows: 3,
												className: "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none",
												placeholder: "Private note (not visible to customer)…"
											})] }),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-3",
												children: [/* @__PURE__ */ jsx("button", {
													type: "submit",
													disabled: processing,
													className: "px-5 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors",
													children: processing ? "Saving…" : "Save Changes"
												}), order.payment_status === "pending" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: handleVerify,
													className: "px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-xl transition-colors",
													children: "Verify Payment"
												}), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: handleReject,
													className: "px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm font-semibold rounded-xl transition-colors",
													children: "Reject Payment"
												})] })]
											})
										]
									})]
								}),
								order.customer_phone && /* @__PURE__ */ jsx(FraudHistoryPanel, {
									order,
									initialFraudResult: initialFraud
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-6 min-w-0",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between mb-3.5",
										children: [/* @__PURE__ */ jsxs("h3", {
											className: "font-semibold text-gray-900 text-sm flex items-center gap-2",
											children: [/* @__PURE__ */ jsx("svg", {
												className: "w-4 h-4 text-orange-500",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
												})
											}), "Payment Details"]
										}), /* @__PURE__ */ jsx(PaymentBadge, { status: order.payment_status })]
									}), /* @__PURE__ */ jsxs("dl", {
										className: "space-y-3 text-sm",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs",
													children: "Payment Method"
												}), /* @__PURE__ */ jsx("dd", {
													className: "font-bold text-gray-800 uppercase tracking-wide text-xs bg-gray-100 px-2 py-0.5 rounded",
													children: order.payment_method_label || order.payment_method
												})]
											}),
											order.payment_sender_number && /* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between pt-2 border-t border-gray-50",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs",
													children: "Sender Phone"
												}), /* @__PURE__ */ jsx("dd", {
													className: "font-mono font-bold text-gray-900 text-xs",
													children: /* @__PURE__ */ jsx("a", {
														href: `tel:${order.payment_sender_number}`,
														className: "hover:text-orange-600 hover:underline",
														children: order.payment_sender_number
													})
												})]
											}),
											order.payment_txn_id && /* @__PURE__ */ jsxs("div", {
												className: "pt-2 border-t border-gray-50",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs mb-1",
													children: "Transaction ID (TrxID)"
												}), /* @__PURE__ */ jsx("dd", {
													className: "font-mono font-bold text-xs bg-amber-50 border border-amber-200 text-amber-900 px-2.5 py-1.5 rounded-lg select-all",
													children: order.payment_txn_id
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between pt-2 border-t border-gray-50",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs",
													children: "Total Amount"
												}), /* @__PURE__ */ jsxs("dd", {
													className: "font-black text-gray-900 text-base",
													children: ["৳", Number(order.total).toLocaleString()]
												})]
											}),
											order.payment_status === "pending" && /* @__PURE__ */ jsxs("div", {
												className: "pt-3 border-t border-gray-100 grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: handleVerify,
													className: "w-full py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-xl transition-colors text-center",
													children: "Verify"
												}), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: handleReject,
													className: "w-full py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold rounded-xl transition-colors text-center",
													children: "Reject"
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between mb-4",
										children: [/* @__PURE__ */ jsx("h3", {
											className: "font-semibold text-gray-900 text-sm",
											children: "Customer Details"
										}), /* @__PURE__ */ jsxs("button", {
											type: "button",
											onClick: () => setShowEditCustomerModal(true),
											className: "inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-2.5 py-1 rounded-lg transition-colors",
											children: [/* @__PURE__ */ jsx("svg", {
												width: "12",
												height: "12",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", { d: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" })
											}), "Edit"]
										})]
									}), /* @__PURE__ */ jsxs("dl", {
										className: "space-y-3 text-sm",
										children: [
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Name"
											}), /* @__PURE__ */ jsx("dd", {
												className: "font-medium text-gray-800",
												children: order.customer_name
											})] }),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Phone"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700 font-mono",
												children: order.customer_phone
											})] }),
											order.customer_email && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Email"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700",
												children: order.customer_email
											})] }),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Address"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700",
												children: order.shipping_address
											})] }),
											order.city && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "City / Zone"
											}), /* @__PURE__ */ jsxs("dd", {
												className: "text-gray-700",
												children: [
													order.city,
													" ",
													order.shipping_zone ? `(${order.shipping_zone.replace("_", " ")})` : ""
												]
											})] }),
											order.postal_code && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Postal Code"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700",
												children: order.postal_code
											})] }),
											order.delivery_note && /* @__PURE__ */ jsxs("div", {
												className: "pt-2.5 mt-2 border-t border-amber-200/80 bg-amber-50/70 rounded-xl p-3",
												children: [/* @__PURE__ */ jsxs("dt", {
													className: "text-amber-800 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5",
													children: [/* @__PURE__ */ jsx("svg", {
														className: "w-3.5 h-3.5 text-amber-600 shrink-0",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "2",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
														})
													}), "Customer Delivery Note (ডেলিভারি নোট)"]
												}), /* @__PURE__ */ jsx("dd", {
													className: "text-sm font-semibold text-amber-950 whitespace-pre-wrap",
													children: order.delivery_note
												})]
											}),
											order.ip_address && /* @__PURE__ */ jsxs("div", {
												className: "pt-2 mt-2 border-t border-gray-100",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs mb-0.5",
													children: "IP Address"
												}), /* @__PURE__ */ jsxs("dd", {
													className: "flex items-center gap-2 flex-wrap",
													children: [
														/* @__PURE__ */ jsx("span", {
															className: "font-mono text-xs text-gray-600",
															children: order.ip_address
														}),
														/* @__PURE__ */ jsx("button", {
															onClick: () => {
																if (confirm("Block this IP address?")) router.post("/admin/blocked-ips", {
																	ip_address: order.ip_address,
																	reason: `Blocked from order #${order.order_number}`
																}, { preserveScroll: true });
															},
															className: "text-xs bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1 rounded font-medium transition-colors",
															children: "Block IP"
														}),
														order.user_agent && /* @__PURE__ */ jsx("button", {
															onClick: () => {
																if (confirm("Block this device fingerprint? This will prevent all future orders from this browser/device.")) router.post("/admin/blocked-devices", {
																	user_agent: order.user_agent,
																	reason: `Blocked from order #${order.order_number}`
																}, { preserveScroll: true });
															},
															className: "text-xs bg-purple-50 text-purple-600 hover:bg-purple-100 px-2 py-1 rounded font-medium transition-colors",
															children: "Block Device"
														})
													]
												})]
											}),
											order.customer_phone && /* @__PURE__ */ jsxs("div", {
												className: "pt-2 mt-2 border-t border-gray-100",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "text-gray-400 text-xs mb-1.5",
													children: "Block Actions"
												}), /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsxs("button", {
													onClick: () => {
														if (confirm(`Block phone number ${order.customer_phone}? They won't be able to place any more orders.`)) router.post("/admin/blocked-phones", {
															phone: order.customer_phone,
															reason: `Blocked from order #${order.order_number}`
														}, { preserveScroll: true });
													},
													className: "text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-2 py-1 rounded font-medium transition-colors",
													children: [
														"Block Phone (",
														order.customer_phone,
														")"
													]
												}) })]
											})
										]
									})]
								}),
								initialFraud && /* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between",
										children: [/* @__PURE__ */ jsxs("h3", {
											className: "font-semibold text-gray-900 text-sm flex items-center gap-2",
											children: [/* @__PURE__ */ jsxs("svg", {
												className: "w-4 h-4 text-orange-500",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: 2,
												children: [/* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
												}), /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 1h8zm0 0h2a1 1 0 001-1v-3.586a1 1 0 00-.293-.707l-3-3A1 1 0 0014 8h-1v8z"
												})]
											}), (initialFraud.provider || fogProvider) === "steadfast" ? "Steadfast Fraud Report" : "Courier Delivery Report"]
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-medium text-gray-400",
											children: (initialFraud.provider || fogProvider) === "steadfast" ? "Steadfast" : "BD Courier"
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "p-4 sm:p-5",
										children: /* @__PURE__ */ jsx(CourierRatioBreakdown, {
											data: initialFraud,
											compact: true
										})
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
									children: [/* @__PURE__ */ jsx("h3", {
										className: "font-semibold text-gray-900 mb-4 text-sm",
										children: "Order Info"
									}), /* @__PURE__ */ jsxs("dl", {
										className: "space-y-3 text-sm",
										children: [
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Order Number"
											}), /* @__PURE__ */ jsxs("dd", {
												className: "font-mono font-semibold text-gray-800",
												children: ["#", order.order_number]
											})] }),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Placed"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700",
												children: order.created_at_formatted
											})] }),
											order.note && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Customer Note"
											}), /* @__PURE__ */ jsx("dd", {
												className: "text-gray-700 italic",
												children: order.note
											})] })
										]
									})]
								}),
								order.courier_provider && /* @__PURE__ */ jsxs("div", {
									className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5",
									children: [/* @__PURE__ */ jsxs("h3", {
										className: "font-semibold text-gray-900 mb-4 text-sm flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-4 h-4 text-orange-500",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											strokeWidth: "2",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12"
											})
										}), "Courier Info"]
									}), /* @__PURE__ */ jsxs("dl", {
										className: "space-y-3 text-sm",
										children: [
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Provider"
											}), /* @__PURE__ */ jsx("dd", {
												className: "font-medium text-gray-800 capitalize",
												children: order.courier_provider
											})] }),
											order.courier_tracking_code && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Tracking Code"
											}), /* @__PURE__ */ jsxs("dd", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", {
													className: "font-mono font-semibold text-orange-600 text-xs",
													children: order.courier_tracking_code
												}), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => copyText(order.courier_tracking_code, "track"),
													className: `px-1.5 py-0.5 rounded text-[10px] font-sans font-bold transition-all border cursor-pointer ${copiedKey === "track" ? "bg-emerald-100 text-emerald-800 border-emerald-300" : "bg-gray-100 hover:bg-gray-200 text-gray-600 border-gray-200"}`,
													title: "Copy tracking code",
													children: copiedKey === "track" ? "Copied" : "Copy"
												})]
											})] }),
											order.courier_consignment_id && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Consignment ID"
											}), /* @__PURE__ */ jsxs("dd", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", {
													className: "font-mono text-gray-700 text-xs",
													children: order.courier_consignment_id
												}), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => copyText(order.courier_consignment_id, "cid"),
													className: `px-1.5 py-0.5 rounded text-[10px] font-sans font-bold transition-all border cursor-pointer ${copiedKey === "cid" ? "bg-emerald-100 text-emerald-800 border-emerald-300" : "bg-gray-100 hover:bg-gray-200 text-gray-600 border-gray-200"}`,
													title: "Copy consignment ID",
													children: copiedKey === "cid" ? "Copied" : "Copy"
												})]
											})] }),
											order.courier_status && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
												className: "text-gray-400 text-xs mb-0.5",
												children: "Courier Status"
											}), /* @__PURE__ */ jsx("dd", {
												className: "inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 capitalize",
												children: order.courier_status
											})] })
										]
									})]
								})
							]
						})]
					})
				]
			})
		}),
		showCourierModal && /* @__PURE__ */ jsx(CourierShipModal, {
			order,
			onClose: () => setShowCourierModal(false)
		}),
		showEditCustomerModal && /* @__PURE__ */ jsx(EditCustomerModal, {
			order,
			onClose: () => setShowEditCustomerModal(false)
		})
	] });
}
//#endregion
export { OrderShow as default };
