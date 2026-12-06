import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
//#region resources/js/Pages/Admin/Dashboard.jsx
function StatCard({ label, value, sub, icon, accent = "#f97316", bg = "#fff7ed" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "flex items-start justify-between mb-4",
				children: /* @__PURE__ */ jsx("div", {
					className: "p-2.5 rounded-xl",
					style: {
						background: bg,
						color: accent
					},
					children: icon
				})
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-2xl font-bold text-gray-900 mb-1",
				children: value
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs font-medium text-gray-400 uppercase tracking-wide",
				children: label
			}),
			sub && /* @__PURE__ */ jsx("p", {
				className: "text-xs text-gray-400 mt-1",
				children: sub
			})
		]
	});
}
function FulfillmentBar({ label, count, total, color }) {
	const pct = total > 0 ? Math.round(count / total * 100) : 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ jsx("div", {
			className: "w-2.5 h-2.5 rounded-full shrink-0",
			style: { background: color }
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex-1 min-w-0",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between mb-1",
				children: [/* @__PURE__ */ jsx("span", {
					className: "text-xs font-medium text-gray-700 capitalize",
					children: label
				}), /* @__PURE__ */ jsxs("span", {
					className: "text-xs text-gray-400",
					children: [
						count.toLocaleString(),
						" (",
						pct,
						"%)"
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "h-1.5 bg-gray-100 rounded-full overflow-hidden",
				children: /* @__PURE__ */ jsx("div", {
					className: "h-full rounded-full transition-all duration-700",
					style: {
						width: `${pct}%`,
						background: color
					}
				})
			})]
		})]
	});
}
var CustomTooltip = ({ active, payload, label }) => {
	if (active && payload?.length) {
		const item = payload[0].payload;
		return /* @__PURE__ */ jsxs("div", {
			className: "bg-white border border-gray-100 shadow-xl rounded-xl p-3 text-xs min-w-[150px]",
			children: [/* @__PURE__ */ jsx("p", {
				className: "text-gray-400 font-medium mb-1.5",
				children: item.date || label
			}), /* @__PURE__ */ jsxs("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "text-gray-600 flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-orange-500 shrink-0" }), "Revenue:"]
					}), /* @__PURE__ */ jsxs("span", {
						className: "font-bold text-gray-900",
						children: ["৳", Number(item.Revenue || 0).toLocaleString()]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "text-gray-600 flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-blue-500 shrink-0" }), "Sales / Orders:"]
					}), /* @__PURE__ */ jsxs("span", {
						className: "font-bold text-gray-900",
						children: [
							Number(item.Orders || 0),
							" ",
							item.Orders === 1 ? "order" : "orders"
						]
					})]
				})]
			})]
		});
	}
	return null;
};
function Dashboard({ ordersCount, pendingCount, revenue, productsCount, pendingOrders, recentOrders, series, seriesMax, ordersMax, periodRevenue, periodOrders, app, stats }) {
	const [chartMetric, setChartMetric] = useState("revenue");
	const confirmedCount = stats?.confirmed ?? 0;
	const pendingOrdCount = stats?.pending ?? pendingCount ?? 0;
	const courierCount = stats?.shipped ?? 0;
	const cancelledCount = stats?.cancelled ?? 0;
	const lowStockCount = stats?.low_stock ?? 0;
	const usersCount = stats?.users ?? 0;
	const totalOrders = Number(ordersCount) || 0;
	const topCards = [
		{
			label: "Total Revenue",
			value: `৳${Number(revenue).toLocaleString()}`,
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("line", {
					x1: "12",
					y1: "1",
					x2: "12",
					y2: "23"
				}), /* @__PURE__ */ jsx("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })]
			}),
			accent: "var(--admin-primary, #f97316)",
			bg: "var(--admin-primary-light, #fff7ed)"
		},
		{
			label: "Fulfillment Orders",
			value: Number(ordersCount).toLocaleString(),
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }), /* @__PURE__ */ jsx("rect", {
					x: "8",
					y: "2",
					width: "8",
					height: "4",
					rx: "1",
					ry: "1"
				})]
			}),
			accent: "#3b82f6",
			bg: "#eff6ff"
		},
		{
			label: "Registered Users",
			value: Number(usersCount).toLocaleString(),
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ jsx("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
					/* @__PURE__ */ jsx("circle", {
						cx: "9",
						cy: "7",
						r: "4"
					}),
					/* @__PURE__ */ jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
					/* @__PURE__ */ jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
				]
			}),
			accent: "#8b5cf6",
			bg: "#f5f3ff"
		},
		{
			label: "Low Stock Alerts",
			value: Number(lowStockCount).toLocaleString(),
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ jsx("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
					/* @__PURE__ */ jsx("line", {
						x1: "12",
						y1: "9",
						x2: "12",
						y2: "13"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "12",
						y1: "17",
						x2: "12.01",
						y2: "17"
					})
				]
			}),
			accent: "#ef4444",
			bg: "#fef2f2"
		}
	];
	const bottomCards = [
		{
			label: "Confirmed Orders",
			value: confirmedCount.toLocaleString(),
			accent: "#10b981",
			bg: "#ecfdf5",
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }), /* @__PURE__ */ jsx("polyline", { points: "22 4 12 14.01 9 11.01" })]
			})
		},
		{
			label: "Pending Orders",
			value: pendingOrdCount.toLocaleString(),
			accent: "#f59e0b",
			bg: "#fffbeb",
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}), /* @__PURE__ */ jsx("polyline", { points: "12 6 12 12 16 14" })]
			})
		},
		{
			label: "Courier Shipments",
			value: courierCount.toLocaleString(),
			accent: "#6366f1",
			bg: "#eef2ff",
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ jsx("rect", {
						x: "1",
						y: "3",
						width: "15",
						height: "13"
					}),
					/* @__PURE__ */ jsx("polygon", { points: "16 8 20 8 23 11 23 16 16 16 16 8" }),
					/* @__PURE__ */ jsx("circle", {
						cx: "5.5",
						cy: "18.5",
						r: "2.5"
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: "18.5",
						cy: "18.5",
						r: "2.5"
					})
				]
			})
		},
		{
			label: "Cancelled Orders",
			value: cancelledCount.toLocaleString(),
			accent: "#ef4444",
			bg: "#fef2f2",
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ jsx("circle", {
						cx: "12",
						cy: "12",
						r: "10"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "15",
						y1: "9",
						x2: "9",
						y2: "15"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "9",
						y1: "9",
						x2: "15",
						y2: "15"
					})
				]
			})
		}
	];
	const chartData = (series || []).map((p) => ({
		name: p.label,
		date: p.date || p.label,
		Revenue: Math.round(p.revenue ?? p.value ?? 0),
		Orders: Number(p.orders ?? 0)
	}));
	const totalPeriodRevenue = periodRevenue ?? chartData.reduce((sum, d) => sum + d.Revenue, 0);
	const totalPeriodOrders = periodOrders ?? chartData.reduce((sum, d) => sum + d.Orders, 0);
	const fulfillmentData = [
		{
			label: "Confirmed",
			count: confirmedCount,
			color: "#10b981"
		},
		{
			label: "Pending",
			count: pendingOrdCount,
			color: "#f59e0b"
		},
		{
			label: "Shipped",
			count: courierCount,
			color: "#6366f1"
		},
		{
			label: "Cancelled",
			count: cancelledCount,
			color: "#ef4444"
		}
	];
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Analytics Dashboard" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-xl font-bold text-gray-900",
						children: "Analytics Dashboard"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-sm text-gray-400 mt-0.5",
						children: "Overview of your store performance"
					})] }), /* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ jsxs("a", {
							href: "/admin/orders",
							style: { backgroundColor: "var(--admin-primary, #f97316)" },
							className: "px-4 py-2 hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-xs flex items-center gap-1.5",
							children: [/* @__PURE__ */ jsx("svg", {
								width: "14",
								height: "14",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", { d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" })
							}), "View Orders"]
						})
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 xl:grid-cols-4 gap-4",
					children: topCards.map((c) => /* @__PURE__ */ jsx(StatCard, { ...c }, c.label))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 xl:grid-cols-4 gap-4",
					children: bottomCards.map((c) => /* @__PURE__ */ jsx(StatCard, { ...c }, c.label))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl p-5 shadow-sm border border-gray-100 lg:col-span-2",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-semibold text-gray-900",
									children: "Sales & Revenue Trend"
								}), /* @__PURE__ */ jsx("span", {
									style: {
										backgroundColor: "var(--admin-primary-light, #fff7ed)",
										color: "var(--admin-primary, #f97316)",
										borderColor: "var(--admin-primary-border, #fed7aa)"
									},
									className: "text-[11px] font-semibold px-2 py-0.5 rounded-full border shadow-xs",
									children: "Live"
								})]
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-xs text-gray-400 mt-0.5",
								children: ["Last 14 days — ", chartMetric === "revenue" ? `Total ৳${totalPeriodRevenue.toLocaleString()}` : `Total ${totalPeriodOrders} orders`]
							})] }), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center bg-gray-100 p-1 rounded-xl self-start sm:self-auto",
								children: [/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setChartMetric("revenue"),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${chartMetric === "revenue" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"}`,
									children: [/* @__PURE__ */ jsx("span", { children: "৳" }), /* @__PURE__ */ jsx("span", { children: "Revenue" })]
								}), /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setChartMetric("orders"),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${chartMetric === "orders" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"}`,
									children: [/* @__PURE__ */ jsx("span", { children: "🛒" }), /* @__PURE__ */ jsxs("span", { children: [
										"Sales (",
										totalPeriodOrders,
										")"
									] })]
								})]
							})]
						}), /* @__PURE__ */ jsx(ResponsiveContainer, {
							width: "100%",
							height: 220,
							children: /* @__PURE__ */ jsxs(BarChart, {
								data: chartData,
								margin: {
									top: 8,
									right: 4,
									left: -20,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ jsx(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#f0f0f0",
										vertical: false
									}),
									/* @__PURE__ */ jsx(XAxis, {
										dataKey: "name",
										tick: {
											fontSize: 10,
											fill: "#9ca3af"
										},
										axisLine: false,
										tickLine: false
									}),
									/* @__PURE__ */ jsx(YAxis, {
										tick: {
											fontSize: 10,
											fill: "#9ca3af"
										},
										axisLine: false,
										tickLine: false,
										allowDecimals: false,
										tickFormatter: (v) => chartMetric === "revenue" ? v >= 1e3 ? `${Math.round(v / 1e3)}k` : v : v
									}),
									/* @__PURE__ */ jsx(Tooltip, {
										content: /* @__PURE__ */ jsx(CustomTooltip, {}),
										cursor: {
											fill: "var(--admin-primary-light, #fff7ed)",
											radius: 6
										}
									}),
									/* @__PURE__ */ jsx(Bar, {
										dataKey: chartMetric === "revenue" ? "Revenue" : "Orders",
										radius: [
											6,
											6,
											0,
											0
										],
										maxBarSize: 36,
										children: chartData.map((d, i) => {
											const val = chartMetric === "revenue" ? d.Revenue : d.Orders;
											const isToday = i === chartData.length - 1;
											return /* @__PURE__ */ jsx(Cell, { fill: !(val > 0) ? "#f3f4f6" : isToday ? "var(--admin-primary, #f97316)" : chartMetric === "revenue" ? "var(--admin-primary-border, #fed7aa)" : "#60a5fa" }, i);
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex items-center justify-between mb-5",
								children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
									className: "font-semibold text-gray-900",
									children: "Fulfillment Status"
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs text-gray-400 mt-0.5",
									children: [totalOrders.toLocaleString(), " total orders"]
								})] })
							}),
							/* @__PURE__ */ jsx("div", {
								className: "space-y-4 flex-1",
								children: fulfillmentData.map((f) => /* @__PURE__ */ jsx(FulfillmentBar, {
									...f,
									total: totalOrders
								}, f.label))
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/admin/orders",
								className: "mt-5 text-xs text-center text-orange-500 hover:text-orange-600 font-medium",
								children: "Manage Orders →"
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
					children: [(pendingOrders || []).length > 0 && /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl p-5 shadow-sm border border-gray-100",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-semibold text-gray-900 text-sm",
								children: "Pending Payments"
							}), /* @__PURE__ */ jsx("a", {
								href: "/admin/orders?status=pending_verification",
								className: "text-xs text-orange-500 hover:text-orange-600 font-medium",
								children: "View all"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "space-y-3",
							children: (pendingOrders || []).map((order) => /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ jsxs("a", {
										href: `/admin/orders/${order.id}`,
										className: "text-sm font-semibold text-orange-600 hover:underline",
										children: ["#", order.order_number]
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-500 truncate",
										children: order.customer_name
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ jsxs("p", {
										className: "text-sm font-bold text-gray-900",
										children: ["৳", Number(order.total).toLocaleString()]
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => router.post(`/admin/orders/${order.id}/verify`),
										className: "mt-1 text-[10px] bg-orange-500 hover:bg-orange-600 text-white px-2 py-0.5 rounded-md font-semibold transition-colors",
										children: "Verify"
									})]
								})]
							}, order.id))
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: `bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${(pendingOrders || []).length > 0 ? "lg:col-span-2" : "lg:col-span-3"}`,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between p-5 border-b border-gray-50",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-semibold text-gray-900",
								children: "Recent Orders"
							}), /* @__PURE__ */ jsx("a", {
								href: "/admin/orders",
								className: "text-sm text-orange-500 hover:text-orange-600 font-medium",
								children: "All orders →"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ jsxs("table", {
								className: "w-full text-sm",
								children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
									className: "text-left text-gray-400 bg-gray-50/60",
									children: [
										"Order",
										"Customer",
										"Total",
										"Payment",
										"Status",
										"Date"
									].map((h) => /* @__PURE__ */ jsx("th", {
										className: "px-5 py-3 text-[11px] font-semibold uppercase tracking-wider",
										children: h
									}, h))
								}) }), /* @__PURE__ */ jsx("tbody", {
									className: "divide-y divide-gray-50",
									children: (recentOrders || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
										colSpan: "6",
										className: "px-5 py-10 text-center text-gray-400 text-sm",
										children: "No recent orders."
									}) }) : (recentOrders || []).map((order) => /* @__PURE__ */ jsxs("tr", {
										className: "hover:bg-gray-50/50 transition-colors",
										children: [
											/* @__PURE__ */ jsx("td", {
												className: "px-5 py-3.5",
												children: /* @__PURE__ */ jsxs("a", {
													href: `/admin/orders/${order.id}`,
													className: "font-semibold text-orange-500 hover:text-orange-600",
													children: ["#", order.order_number]
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-5 py-3.5 text-gray-700",
												children: order.customer_name
											}),
											/* @__PURE__ */ jsxs("td", {
												className: "px-5 py-3.5 font-semibold text-gray-900",
												children: ["৳", Number(order.total).toLocaleString()]
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-5 py-3.5",
												children: /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ jsx("span", {
														className: "text-gray-500 text-xs",
														children: order.payment_method_label || order.payment_method
													}), /* @__PURE__ */ jsx("span", {
														className: `px-2 py-0.5 text-[10px] font-medium rounded-full capitalize ${order.payment_status === "verified" ? "bg-green-100 text-green-700" : order.payment_status === "pending" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600"}`,
														children: order.payment_status
													})]
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-5 py-3.5",
												children: /* @__PURE__ */ jsx("span", {
													className: `px-2 py-0.5 text-[10px] font-medium rounded-full capitalize ${order.status === "delivered" ? "bg-green-100 text-green-700" : order.status === "confirmed" ? "bg-blue-100 text-blue-700" : order.status === "shipped" ? "bg-purple-100 text-purple-700" : order.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`,
													children: order.status
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-5 py-3.5 text-gray-400 text-xs",
												children: order.created_at_formatted || new Date(order.created_at).toLocaleDateString("en-GB", {
													day: "2-digit",
													month: "short"
												})
											})
										]
									}, order.id))
								})]
							})
						})]
					})]
				})
			]
		})
	})] });
}
//#endregion
export { Dashboard as default };
