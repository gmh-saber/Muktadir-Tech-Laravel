import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
//#region resources/js/Pages/Admin/Analytics.jsx
function StatCard({ title, value, subtext, growth, isCurrency = false, icon, color = "orange" }) {
	const isPositive = growth > 0;
	const isNeutral = growth === 0;
	const colorStyles = {
		orange: "bg-orange-500/10 text-orange-600 border-orange-100",
		emerald: "bg-emerald-500/10 text-emerald-600 border-emerald-100",
		blue: "bg-blue-500/10 text-blue-600 border-blue-100",
		purple: "bg-purple-500/10 text-purple-600 border-purple-100"
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between mb-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-xs font-semibold uppercase tracking-wider text-gray-400",
				children: title
			}), /* @__PURE__ */ jsx("div", {
				className: `p-2 rounded-xl border ${colorStyles[color] || colorStyles.orange}`,
				children: icon
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "text-2xl sm:text-3xl font-black text-gray-900 tracking-tight",
			children: isCurrency ? `৳${Number(value || 0).toLocaleString()}` : Number(value || 0).toLocaleString()
		})] }), /* @__PURE__ */ jsxs("div", {
			className: "mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-gray-500",
				children: subtext
			}), growth !== void 0 && /* @__PURE__ */ jsxs("span", {
				className: `inline-flex items-center gap-1 font-bold px-2 py-0.5 rounded-full ${isPositive ? "bg-emerald-50 text-emerald-700" : isNeutral ? "bg-gray-100 text-gray-600" : "bg-red-50 text-red-700"}`,
				children: [
					isPositive ? "▲ +" : isNeutral ? "" : "▼ ",
					growth,
					"%"
				]
			})]
		})]
	});
}
function Analytics({ range = "30d", rangeLabel = "Last 30 Days", startDate, endDate, metrics = {}, growth = {}, monthComparison = {}, chartData = [], topProducts = [], categoryBreakdown = [], paymentMethods = [], courierStats = [], reviewsSummary = {}, customerSummary = {} }) {
	const [chartMetric, setChartMetric] = useState("revenue");
	const [hoveredPoint, setHoveredPoint] = useState(null);
	const [customRangeModal, setCustomRangeModal] = useState(false);
	const [customStart, setCustomStart] = useState(startDate || "");
	const [customEnd, setCustomEnd] = useState(endDate || "");
	const quickRanges = [
		{
			key: "today",
			label: "Today"
		},
		{
			key: "7d",
			label: "Last 7 Days"
		},
		{
			key: "30d",
			label: "Last 30 Days"
		},
		{
			key: "this_month",
			label: "This Month"
		},
		{
			key: "last_month",
			label: "Last Month"
		},
		{
			key: "ytd",
			label: "Year to Date"
		},
		{
			key: "all",
			label: "All Time"
		}
	];
	const handleRangeChange = (r) => {
		router.get("/admin/analytics", { range: r }, { preserveState: false });
	};
	const handleCustomSubmit = (e) => {
		e.preventDefault();
		if (!customStart || !customEnd) return;
		router.get("/admin/analytics", {
			range: "custom",
			start_date: customStart,
			end_date: customEnd
		}, { preserveState: false });
	};
	const maxChartValue = useMemo(() => {
		if (!chartData.length) return 100;
		const maxVal = Math.max(...chartData.map((d) => chartMetric === "revenue" ? d.revenue : d.orders), 0);
		return maxVal === 0 ? 100 : maxVal;
	}, [chartData, chartMetric]);
	const totalChartSum = useMemo(() => {
		if (!chartData.length) return 0;
		return chartData.reduce((acc, d) => acc + (chartMetric === "revenue" ? d.revenue : d.orders), 0);
	}, [chartData, chartMetric]);
	const printReport = () => {
		window.print();
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Business Analytics & Reports" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-6 max-w-7xl mx-auto pb-10",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("div", {
							className: "w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center",
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
								})
							})
						}), /* @__PURE__ */ jsx("h1", {
							className: "text-xl font-bold text-gray-900",
							children: "Business Analytics & Sales Reports"
						})]
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-xs text-gray-500 mt-1",
						children: [
							"Showing statistics for ",
							/* @__PURE__ */ jsx("strong", {
								className: "text-gray-800",
								children: rangeLabel
							}),
							" (",
							startDate,
							" to ",
							endDate,
							")"
						]
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5 bg-gray-50 p-1.5 rounded-xl border border-gray-200/60 text-xs",
						children: [
							quickRanges.map((r) => /* @__PURE__ */ jsx("button", {
								onClick: () => handleRangeChange(r.key),
								className: `px-3 py-1.5 rounded-lg font-semibold transition-all ${range === r.key ? "bg-white text-orange-600 shadow-sm border border-gray-200/80 font-bold" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"}`,
								children: r.label
							}, r.key)),
							/* @__PURE__ */ jsxs("button", {
								onClick: () => setCustomRangeModal(true),
								className: `px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1 ${range === "custom" ? "bg-white text-orange-600 shadow-sm border border-gray-200/80 font-bold" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"}`,
								children: [/* @__PURE__ */ jsx("svg", {
									className: "w-3.5 h-3.5",
									fill: "none",
									viewBox: "0 0 24 24",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
									})
								}), "Custom"]
							}),
							/* @__PURE__ */ jsx("button", {
								onClick: printReport,
								className: "px-2.5 py-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-200/60 rounded-lg transition-colors border-l border-gray-200 ml-1",
								title: "Print Report",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-4 h-4",
									fill: "none",
									viewBox: "0 0 24 24",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
									})
								})
							})
						]
					})]
				}),
				customRangeModal && /* @__PURE__ */ jsx("div", {
					className: "fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4",
					children: /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-gray-100 space-y-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between pb-3 border-b border-gray-100",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-gray-900 text-sm",
								children: "Select Custom Date Range"
							}), /* @__PURE__ */ jsx("button", {
								onClick: () => setCustomRangeModal(false),
								className: "text-gray-400 hover:text-gray-600 text-sm",
								children: "✕"
							})]
						}), /* @__PURE__ */ jsxs("form", {
							onSubmit: handleCustomSubmit,
							className: "space-y-4",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-600 mb-1",
									children: "Start Date"
								}), /* @__PURE__ */ jsx("input", {
									type: "date",
									value: customStart,
									onChange: (e) => setCustomStart(e.target.value),
									className: "w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-300 focus:outline-none",
									required: true
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-600 mb-1",
									children: "End Date"
								}), /* @__PURE__ */ jsx("input", {
									type: "date",
									value: customEnd,
									onChange: (e) => setCustomEnd(e.target.value),
									className: "w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-300 focus:outline-none",
									required: true
								})] })]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex justify-end gap-2 pt-2",
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setCustomRangeModal(false),
									className: "px-4 py-2 text-xs text-gray-600 hover:bg-gray-100 rounded-xl font-medium",
									children: "Cancel"
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									className: "px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-sm",
									children: "Apply Filter"
								})]
							})]
						})]
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ jsx(StatCard, {
							title: "Gross Sales Revenue",
							value: metrics.gross_revenue,
							isCurrency: true,
							growth: growth.revenue,
							subtext: `৳${Number(metrics.delivered_revenue || 0).toLocaleString()} realized`,
							color: "orange",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								})
							})
						}),
						/* @__PURE__ */ jsx(StatCard, {
							title: "Total Orders Placed",
							value: metrics.total_orders,
							growth: growth.orders,
							subtext: `${metrics.delivered_orders} delivered, ${metrics.cancelled_orders} cancelled`,
							color: "blue",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
								})
							})
						}),
						/* @__PURE__ */ jsx(StatCard, {
							title: "Delivery Success Rate",
							value: `${metrics.delivery_success_rate}%`,
							subtext: `${metrics.delivered_orders} successfully delivered`,
							growth: growth.delivered,
							color: "emerald",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								})
							})
						}),
						/* @__PURE__ */ jsx(StatCard, {
							title: "Average Order Value",
							value: metrics.aov,
							isCurrency: true,
							growth: growth.aov,
							subtext: "Revenue per order placed",
							color: "purple",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
								})
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-white/10",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "px-2.5 py-0.5 rounded-full bg-orange-500 text-white font-bold text-[10px] uppercase tracking-wider",
								children: "Month vs Month"
							}), /* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-base text-white",
								children: [
									monthComparison.this_month_name,
									" vs ",
									monthComparison.last_month_name,
									" Performance"
								]
							})]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs text-slate-300 mt-1",
							children: "Real-time performance comparison against last month's full figures."
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 text-xs",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "flex items-center gap-1 text-slate-300",
								children: [
									/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-orange-400" }),
									" ",
									monthComparison.this_month_name,
									" (Current)"
								]
							}), /* @__PURE__ */ jsxs("span", {
								className: "flex items-center gap-1 text-slate-400",
								children: [
									/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-slate-500" }),
									" ",
									monthComparison.last_month_name,
									" (Previous)"
								]
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white/5 rounded-xl p-4 border border-white/5 space-y-1",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-slate-400 font-semibold uppercase",
										children: "Sales Revenue"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-lg sm:text-xl font-bold text-white",
										children: ["৳", Number(monthComparison.this_month_revenue || 0).toLocaleString()]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-[11px] text-slate-400 flex items-center justify-between pt-1",
										children: [/* @__PURE__ */ jsxs("span", { children: ["Last Mo: ৳", Number(monthComparison.last_month_revenue || 0).toLocaleString()] }), /* @__PURE__ */ jsxs("span", {
											className: `font-bold ${monthComparison.revenue_diff_percent >= 0 ? "text-emerald-400" : "text-red-400"}`,
											children: [
												monthComparison.revenue_diff_percent >= 0 ? "+" : "",
												monthComparison.revenue_diff_percent,
												"%"
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white/5 rounded-xl p-4 border border-white/5 space-y-1",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-slate-400 font-semibold uppercase",
										children: "Total Orders"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "text-lg sm:text-xl font-bold text-white",
										children: monthComparison.this_month_orders
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-[11px] text-slate-400 flex items-center justify-between pt-1",
										children: [/* @__PURE__ */ jsxs("span", { children: ["Last Mo: ", monthComparison.last_month_orders] }), /* @__PURE__ */ jsxs("span", {
											className: `font-bold ${monthComparison.orders_diff_percent >= 0 ? "text-emerald-400" : "text-red-400"}`,
											children: [
												monthComparison.orders_diff_percent >= 0 ? "+" : "",
												monthComparison.orders_diff_percent,
												"%"
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white/5 rounded-xl p-4 border border-white/5 space-y-1",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-slate-400 font-semibold uppercase",
										children: "Delivered Orders"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "text-lg sm:text-xl font-bold text-emerald-400",
										children: monthComparison.this_month_delivered
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-[11px] text-slate-400 flex items-center justify-between pt-1",
										children: [/* @__PURE__ */ jsxs("span", { children: ["Last Mo: ", monthComparison.last_month_delivered] }), /* @__PURE__ */ jsxs("span", {
											className: "text-slate-300",
											children: [monthComparison.this_month_orders > 0 ? Math.round(monthComparison.this_month_delivered / monthComparison.this_month_orders * 100) : 0, "% deliv."]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white/5 rounded-xl p-4 border border-white/5 space-y-1",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-slate-400 font-semibold uppercase",
										children: "Avg Order Value"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-lg sm:text-xl font-bold text-white",
										children: ["৳", Number(monthComparison.this_month_aov || 0).toLocaleString()]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "text-[11px] text-slate-400 flex items-center justify-between pt-1",
										children: [/* @__PURE__ */ jsxs("span", { children: ["Last Mo: ৳", Number(monthComparison.last_month_aov || 0).toLocaleString()] }), /* @__PURE__ */ jsx("span", {
											className: "text-slate-300",
											children: "AOV"
										})]
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "font-bold text-gray-900 text-base",
							children: "Sales & Orders Timeline"
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-xs text-gray-500",
							children: ["Total for period: ", /* @__PURE__ */ jsx("strong", {
								className: "text-gray-900",
								children: chartMetric === "revenue" ? `৳${Number(totalChartSum).toLocaleString()}` : `${totalChartSum} orders`
							})]
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center bg-gray-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto",
							children: [/* @__PURE__ */ jsx("button", {
								onClick: () => setChartMetric("revenue"),
								className: `px-3 py-1.5 rounded-lg transition-all ${chartMetric === "revenue" ? "bg-white text-orange-600 shadow-sm font-bold" : "text-gray-600 hover:text-gray-900"}`,
								children: "Sales Revenue (৳)"
							}), /* @__PURE__ */ jsx("button", {
								onClick: () => setChartMetric("orders"),
								className: `px-3 py-1.5 rounded-lg transition-all ${chartMetric === "orders" ? "bg-white text-orange-600 shadow-sm font-bold" : "text-gray-600 hover:text-gray-900"}`,
								children: "Order Volume"
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "relative pt-4",
						children: [hoveredPoint && /* @__PURE__ */ jsxs("div", {
							className: "mb-2 p-2.5 bg-slate-900 text-white rounded-xl text-xs inline-flex items-center gap-4 shadow-lg animate-fade-in",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-bold text-orange-400",
									children: hoveredPoint.full_date
								}),
								/* @__PURE__ */ jsxs("span", { children: ["Revenue: ", /* @__PURE__ */ jsxs("strong", { children: ["৳", Number(hoveredPoint.revenue).toLocaleString()] })] }),
								/* @__PURE__ */ jsxs("span", { children: ["Orders: ", /* @__PURE__ */ jsx("strong", { children: hoveredPoint.orders })] }),
								/* @__PURE__ */ jsxs("span", { children: ["Delivered: ", /* @__PURE__ */ jsx("strong", {
									className: "text-emerald-400",
									children: hoveredPoint.delivered
								})] })
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "h-64 flex items-end gap-1.5 sm:gap-2 border-b border-gray-100 pb-2 px-1",
							children: chartData.map((d, idx) => {
								const val = chartMetric === "revenue" ? d.revenue : d.orders;
								const heightPercent = maxChartValue > 0 ? Math.max(4, Math.round(val / maxChartValue * 100)) : 4;
								const isHovered = hoveredPoint && hoveredPoint.label === d.label;
								return /* @__PURE__ */ jsxs("div", {
									className: "flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative",
									onMouseEnter: () => setHoveredPoint(d),
									onMouseLeave: () => setHoveredPoint(null),
									children: [/* @__PURE__ */ jsx("div", {
										className: `w-full max-w-[32px] rounded-t-md transition-all duration-200 ${isHovered ? "bg-orange-600 shadow-md shadow-orange-200" : val > 0 ? "bg-orange-500 group-hover:bg-orange-600" : "bg-gray-100 group-hover:bg-gray-200"}`,
										style: { height: `${heightPercent}%` }
									}), (chartData.length <= 14 || idx % Math.ceil(chartData.length / 10) === 0 || idx === chartData.length - 1) && /* @__PURE__ */ jsx("span", {
										className: "text-[10px] text-gray-400 mt-2 truncate max-w-full font-medium",
										children: d.label
									})]
								}, idx);
							})
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between pb-3 border-b border-gray-100",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "font-bold text-gray-900 text-sm",
									children: "Order Fulfillment & Status Breakdown"
								}), /* @__PURE__ */ jsxs("span", {
									className: "text-xs text-gray-400 font-semibold",
									children: [metrics.total_orders, " Total Orders"]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "space-y-3.5",
								children: [
									{
										label: "Delivered",
										count: metrics.delivered_orders,
										color: "bg-emerald-500",
										text: "text-emerald-700",
										bg: "bg-emerald-50"
									},
									{
										label: "Shipped / In Transit",
										count: metrics.shipped_orders,
										color: "bg-purple-500",
										text: "text-purple-700",
										bg: "bg-purple-50"
									},
									{
										label: "Confirmed",
										count: metrics.confirmed_orders,
										color: "bg-blue-500",
										text: "text-blue-700",
										bg: "bg-blue-50"
									},
									{
										label: "Pending Verification",
										count: metrics.pending_orders,
										color: "bg-amber-500",
										text: "text-amber-700",
										bg: "bg-amber-50"
									},
									{
										label: "Cancelled / Returned",
										count: metrics.cancelled_orders,
										color: "bg-red-500",
										text: "text-red-700",
										bg: "bg-red-50"
									}
								].map((st) => {
									const percent = metrics.total_orders > 0 ? Math.round(st.count / metrics.total_orders * 100) : 0;
									return /* @__PURE__ */ jsxs("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ jsxs("span", {
												className: "font-semibold text-gray-700 flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", { className: `w-2.5 h-2.5 rounded-full ${st.color}` }), st.label]
											}), /* @__PURE__ */ jsxs("span", {
												className: "font-bold text-gray-900",
												children: [
													st.count,
													" ",
													/* @__PURE__ */ jsxs("span", {
														className: "text-gray-400 font-normal",
														children: [
															"(",
															percent,
															"%)"
														]
													})
												]
											})]
										}), /* @__PURE__ */ jsx("div", {
											className: "w-full bg-gray-100 rounded-full h-2 overflow-hidden",
											children: /* @__PURE__ */ jsx("div", {
												className: `h-2 rounded-full ${st.color} transition-all duration-500`,
												style: { width: `${percent}%` }
											})
										})]
									}, st.label);
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "p-3.5 rounded-xl bg-gray-50 border border-gray-100 text-xs flex items-center justify-between text-gray-600",
								children: [/* @__PURE__ */ jsxs("span", { children: ["Cancellation Rate: ", /* @__PURE__ */ jsxs("strong", {
									className: "text-red-600",
									children: [metrics.cancellation_rate, "%"]
								})] }), /* @__PURE__ */ jsxs("span", { children: ["Delivery Success: ", /* @__PURE__ */ jsxs("strong", {
									className: "text-emerald-600",
									children: [metrics.delivery_success_rate, "%"]
								})] })]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between pb-3 border-b border-gray-100",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-gray-900 text-sm",
								children: "Revenue by Product Category"
							}), /* @__PURE__ */ jsxs("span", {
								className: "text-xs text-gray-400 font-semibold",
								children: [categoryBreakdown.length, " Categories"]
							})]
						}), categoryBreakdown.length === 0 ? /* @__PURE__ */ jsx("div", {
							className: "py-12 text-center text-gray-400 text-xs",
							children: "No sales recorded for categories in this period."
						}) : /* @__PURE__ */ jsx("div", {
							className: "space-y-3.5 max-h-72 overflow-y-auto pr-1",
							children: categoryBreakdown.map((cat) => /* @__PURE__ */ jsxs("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-gray-800",
										children: cat.name
									}), /* @__PURE__ */ jsxs("span", {
										className: "font-bold text-gray-900",
										children: [
											"৳",
											Number(cat.revenue).toLocaleString(),
											" ",
											/* @__PURE__ */ jsxs("span", {
												className: "text-gray-400 font-normal",
												children: [
													"(",
													cat.share_percent,
													"%)"
												]
											})
										]
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "w-full bg-gray-100 rounded-full h-2 overflow-hidden",
									children: /* @__PURE__ */ jsx("div", {
										className: "h-2 rounded-full bg-orange-500 transition-all duration-500",
										style: { width: `${cat.share_percent}%` }
									})
								})]
							}, cat.id))
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden space-y-0",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "p-5 border-b border-gray-100 flex items-center justify-between",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5 text-orange-500",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
								})
							}), /* @__PURE__ */ jsx("h3", {
								className: "font-bold text-gray-900 text-sm",
								children: "Top Selling Products in Selected Period"
							})]
						}), /* @__PURE__ */ jsx("a", {
							href: "/admin/products",
							className: "text-xs text-orange-600 hover:underline font-semibold",
							children: "View All Products ↗"
						})]
					}), topProducts.length === 0 ? /* @__PURE__ */ jsx("div", {
						className: "py-12 text-center text-gray-400 text-xs",
						children: "No product sales found for this period."
					}) : /* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "bg-gray-50/70 text-gray-500 text-xs uppercase font-bold text-left border-b border-gray-100",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5",
										children: "# Rank"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5",
										children: "Product"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5",
										children: "Category"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5 text-center",
										children: "Units Sold"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5 text-right",
										children: "Revenue Generated"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-3.5 text-center",
										children: "Stock Left"
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: topProducts.map((p, idx) => /* @__PURE__ */ jsxs("tr", {
									className: "hover:bg-gray-50/50 transition-colors",
									children: [
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3 font-bold text-gray-400 text-xs",
											children: ["#", idx + 1]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3",
											children: /* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-3",
												children: [p.image ? /* @__PURE__ */ jsx("img", {
													src: p.image,
													alt: "",
													className: "w-9 h-9 rounded-lg object-cover border border-gray-100 shrink-0"
												}) : /* @__PURE__ */ jsx("div", {
													className: "w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs shrink-0",
													children: "SZ"
												}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
													className: "font-bold text-gray-900 text-xs sm:text-sm line-clamp-1",
													children: p.name
												}), /* @__PURE__ */ jsxs("p", {
													className: "text-[11px] text-gray-400 font-mono",
													children: ["SKU: ", p.sku]
												})] })]
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3 text-xs text-gray-600 font-medium",
											children: p.category
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3 text-center font-bold text-gray-900 text-xs sm:text-sm",
											children: p.units_sold
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3 text-right font-black text-orange-600 text-xs sm:text-sm",
											children: ["৳", Number(p.total_revenue).toLocaleString()]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3 text-center",
											children: /* @__PURE__ */ jsxs("span", {
												className: `px-2.5 py-0.5 rounded-full text-xs font-semibold ${p.stock === 0 ? "bg-red-100 text-red-700" : p.stock <= 5 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`,
												children: [p.stock, " units"]
											})
										})
									]
								}, idx))
							})]
						})
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-gray-900 text-sm pb-2 border-b border-gray-100 flex items-center gap-2",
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
								}), "Payment Gateways Share"]
							}), paymentMethods.length === 0 ? /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 py-6 text-center",
								children: "No payment data available."
							}) : /* @__PURE__ */ jsx("div", {
								className: "space-y-3",
								children: paymentMethods.map((pm) => /* @__PURE__ */ jsxs("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ jsx("span", {
												className: "font-semibold text-gray-700",
												children: pm.label
											}), /* @__PURE__ */ jsxs("span", {
												className: "font-bold text-gray-900",
												children: [
													pm.count,
													" (",
													pm.share_percent,
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "w-full bg-gray-100 rounded-full h-2",
											children: /* @__PURE__ */ jsx("div", {
												className: "h-2 rounded-full bg-blue-500",
												style: { width: `${pm.share_percent}%` }
											})
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "text-[10px] text-gray-400 text-right",
											children: ["৳", Number(pm.revenue).toLocaleString()]
										})
									]
								}, pm.method))
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-gray-900 text-sm pb-2 border-b border-gray-100 flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("svg", {
									className: "w-4 h-4 text-orange-500",
									fill: "none",
									viewBox: "0 0 24 24",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
									})
								}), "Customer & Cart Recovery"]
							}), /* @__PURE__ */ jsxs("div", {
								className: "space-y-3 text-xs",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between p-2.5 rounded-xl bg-gray-50",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-gray-600",
											children: "New Registered Customers"
										}), /* @__PURE__ */ jsx("strong", {
											className: "text-gray-900",
											children: customerSummary.new_customers
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between p-2.5 rounded-xl bg-gray-50",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-gray-600",
											children: "Total Customer Database"
										}), /* @__PURE__ */ jsx("strong", {
											className: "text-gray-900",
											children: customerSummary.total_customers
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between p-2.5 rounded-xl bg-amber-50 text-amber-900",
										children: [/* @__PURE__ */ jsx("span", { children: "Abandoned Checkouts" }), /* @__PURE__ */ jsx("strong", { children: customerSummary.abandoned_carts })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 text-emerald-900",
										children: [/* @__PURE__ */ jsx("span", { children: "Recovered Carts" }), /* @__PURE__ */ jsxs("strong", { children: [
											customerSummary.recovered_carts,
											" (",
											customerSummary.recovery_rate,
											"%)"
										] })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "p-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 text-xs font-bold text-center",
										children: [
											"৳",
											Number(customerSummary.recovered_revenue || 0).toLocaleString(),
											" Recovered Sales"
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between pb-2 border-b border-gray-100",
									children: [/* @__PURE__ */ jsxs("h3", {
										className: "font-bold text-gray-900 text-sm flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-4 h-4 text-amber-400",
											fill: "currentColor",
											viewBox: "0 0 20 20",
											children: /* @__PURE__ */ jsx("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" })
										}), "Customer Reviews"]
									}), /* @__PURE__ */ jsxs("span", {
										className: "text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md",
										children: [
											"★ ",
											reviewsSummary.average_rating,
											" / 5.0"
										]
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "space-y-2",
									children: [
										5,
										4,
										3,
										2,
										1
									].map((stars) => {
										const count = reviewsSummary.stars && reviewsSummary.stars[stars] || 0;
										const total = reviewsSummary.approved || 1;
										const pct = Math.round(count / total * 100);
										return /* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-2 text-xs",
											children: [
												/* @__PURE__ */ jsxs("span", {
													className: "w-8 font-semibold text-gray-500",
													children: [stars, " ★"]
												}),
												/* @__PURE__ */ jsx("div", {
													className: "flex-1 bg-gray-100 rounded-full h-2 overflow-hidden",
													children: /* @__PURE__ */ jsx("div", {
														className: "h-2 rounded-full bg-amber-400",
														style: { width: `${pct}%` }
													})
												}),
												/* @__PURE__ */ jsx("span", {
													className: "w-8 text-right text-gray-400 font-medium",
													children: count
												})
											]
										}, stars);
									})
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500",
									children: [/* @__PURE__ */ jsxs("span", { children: [reviewsSummary.approved, " Approved Reviews"] }), reviewsSummary.pending > 0 && /* @__PURE__ */ jsxs("span", {
										className: "text-amber-600 font-bold",
										children: [reviewsSummary.pending, " Pending Moderation"]
									})]
								})
							]
						})
					]
				})
			]
		})
	})] });
}
//#endregion
export { Analytics as default };
