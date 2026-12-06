import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Components/Admin/CourierRatioBreakdown.jsx
function RiskBadge({ level, label }) {
	const style = {
		safe: {
			bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
			dot: "bg-emerald-500"
		},
		low: {
			bg: "bg-blue-50 text-blue-700 border-blue-200/80",
			dot: "bg-blue-500"
		},
		medium: {
			bg: "bg-amber-50 text-amber-700 border-amber-200/80",
			dot: "bg-amber-500"
		},
		high: {
			bg: "bg-orange-50 text-orange-700 border-orange-200/80",
			dot: "bg-orange-500"
		},
		danger: {
			bg: "bg-rose-50 text-rose-700 border-rose-200/80",
			dot: "bg-rose-500"
		}
	}[level] || {
		bg: "bg-gray-50 text-gray-700 border-gray-200/80",
		dot: "bg-gray-400"
	};
	return /* @__PURE__ */ jsxs("span", {
		className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style.bg}`,
		children: [/* @__PURE__ */ jsx("span", { className: `w-1.5 h-1.5 rounded-full ${style.dot}` }), /* @__PURE__ */ jsxs("span", { children: [label || (level ? level.charAt(0).toUpperCase() + level.slice(1) : "Safe"), " Risk"] })]
	});
}
function CourierRatioBreakdown({ data, compact = false }) {
	const [showAllCouriers, setShowAllCouriers] = useState(false);
	if (!data) return null;
	if (data.provider === "steadfast" && !data.data?.summary) {
		const level = data.risk_level || "safe";
		const label = data.risk_label || "Safe";
		const metrics = data.metrics || [];
		const reasons = data.steadfast_reasons || [];
		const reports = data.reports || [];
		const reasonDot = (key) => {
			if ([
				"reports_none",
				"history_long",
				"history_some",
				"ratio_high",
				"ratio_good"
			].includes(key)) return "bg-emerald-500";
			if ([
				"history_little",
				"ratio_fair",
				"reports_few"
			].includes(key)) return "bg-amber-500";
			if ([
				"history_none",
				"ratio_poor",
				"reports_some",
				"reports_many"
			].includes(key)) return "bg-rose-500";
			return "bg-gray-400";
		};
		return /* @__PURE__ */ jsxs("div", {
			className: `space-y-3 text-gray-800 ${compact ? "text-xs" : ""}`,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-2 p-2.5 sm:p-3 bg-gray-50/80 rounded-xl border border-gray-100",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2 flex-wrap min-w-0",
						children: [/* @__PURE__ */ jsx(RiskBadge, {
							level,
							label
						}), /* @__PURE__ */ jsx("span", {
							className: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider",
							children: "Steadfast Native API"
						})]
					}), metrics[0] && /* @__PURE__ */ jsx("span", {
						className: `text-sm sm:text-base font-black shrink-0 ${metrics[0].color || "text-gray-900"}`,
						children: metrics[0].value
					})]
				}),
				metrics.length > 0 && /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 gap-2 text-center",
					children: metrics.map((m, idx) => /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl py-2.5 px-2 border border-gray-100 shadow-2xs",
						children: [/* @__PURE__ */ jsx("p", {
							className: `text-sm sm:text-base font-bold leading-none ${m.color || "text-gray-900"}`,
							children: m.value
						}), /* @__PURE__ */ jsx("p", {
							className: "text-[10px] font-medium text-gray-400 uppercase tracking-wider mt-1",
							children: m.label
						})]
					}, idx))
				}),
				reasons.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-xl p-3 border border-gray-100 shadow-2xs space-y-2",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-[11px] font-medium text-gray-400",
						children: "Steadfast Trust Signals"
					}), /* @__PURE__ */ jsx("div", {
						className: "space-y-1.5",
						children: reasons.map((r, i) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 text-xs text-gray-700 font-medium",
							children: [/* @__PURE__ */ jsx("span", { className: `w-2 h-2 rounded-full shrink-0 ${reasonDot(r.key)}` }), /* @__PURE__ */ jsx("span", { children: r.label })]
						}, r.key || i))
					})]
				}),
				reports.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "bg-rose-50/70 border border-rose-200/80 rounded-xl p-3 text-xs text-rose-800 space-y-1.5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-1.5 font-bold text-rose-900",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-3.5 h-3.5 text-rose-600 shrink-0",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: 2,
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							})
						}), /* @__PURE__ */ jsxs("span", { children: [reports.length, " Merchant Report(s) on File"] })]
					}), /* @__PURE__ */ jsx("ul", {
						className: "space-y-1 text-[11px] pl-4 list-disc text-rose-700",
						children: reports.map((r, idx) => /* @__PURE__ */ jsxs("li", { children: [r.details || "Customer reported for refused/fraudulent parcel", r.courierName && /* @__PURE__ */ jsxs("span", {
							className: "font-mono ml-1 text-rose-500",
							children: [
								"(",
								r.courierName,
								")"
							]
						})] }, idx))
					})]
				})
			]
		});
	}
	const dataMap = data.data || {};
	const summary = dataMap.summary || {};
	const total = Number(summary.total_parcel ?? 0);
	const delivered = Number(summary.success_parcel ?? 0);
	const cancelled = Number(summary.cancelled_parcel ?? 0);
	const ratio = Number(data._success_ratio ?? (total > 0 ? delivered / total * 100 : 0));
	const level = data.risk_verdict?.level || data._risk_level || "safe";
	const label = data.risk_verdict?.label || data._risk_label || "Safe";
	const action = data.risk_verdict?.action || "";
	const reports = data.reports || [];
	const courierList = Object.entries(dataMap).filter(([key, val]) => key !== "summary" && typeof val === "object" && val !== null && "total_parcel" in val).map(([key, val]) => {
		const cTot = Number(val.total_parcel ?? 0);
		const cDel = Number(val.success_parcel ?? 0);
		const cRet = Number(val.cancelled_parcel ?? 0);
		const cRatio = Number(val.success_ratio ?? (cTot > 0 ? Math.round(cDel / cTot * 100) : 0));
		return {
			key: key.toLowerCase(),
			name: val.name || key.charAt(0).toUpperCase() + key.slice(1),
			logo: val.logo || null,
			total: cTot,
			delivered: cDel,
			cancelled: cRet,
			ratio: cRatio
		};
	});
	const activeCouriers = courierList.filter((c) => c.total > 0).sort((a, b) => b.total - a.total);
	const zeroCouriers = courierList.filter((c) => c.total === 0);
	return /* @__PURE__ */ jsxs("div", {
		className: `space-y-3 text-gray-800 ${compact ? "text-xs" : ""}`,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-2 p-2.5 sm:p-3 bg-gray-50/80 rounded-xl border border-gray-100",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 flex-wrap min-w-0",
					children: [/* @__PURE__ */ jsx(RiskBadge, {
						level,
						label
					}), /* @__PURE__ */ jsx("span", {
						className: "text-xs font-semibold text-gray-700 whitespace-nowrap",
						children: total > 0 ? `${ratio.toFixed(0)}% Delivery Rate` : "No Courier Record"
					})]
				}), action && /* @__PURE__ */ jsx("span", {
					className: "text-[11px] font-medium text-gray-500 bg-white px-2 py-0.5 rounded-md border border-gray-200/60 shrink-0",
					children: action
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-3 gap-1.5 sm:gap-2 text-center",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl py-2 px-1 sm:p-2.5 border border-gray-100 shadow-2xs",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm sm:text-base font-bold text-gray-900 leading-none",
							children: total
						}), /* @__PURE__ */ jsx("p", {
							className: "text-[10px] font-medium text-gray-400 uppercase tracking-wider mt-1",
							children: "Total"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl py-2 px-1 sm:p-2.5 border border-gray-100 shadow-2xs",
						children: [/* @__PURE__ */ jsxs("p", {
							className: "text-sm sm:text-base font-bold text-emerald-600 leading-none flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ jsx("svg", {
								className: "w-3 h-3 text-emerald-500 shrink-0",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: 2.5,
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M5 13l4 4L19 7"
								})
							}), /* @__PURE__ */ jsx("span", { children: delivered })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-[10px] font-medium text-emerald-600 uppercase tracking-wider mt-1",
							children: "Delivered"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl py-2 px-1 sm:p-2.5 border border-gray-100 shadow-2xs",
						children: [/* @__PURE__ */ jsxs("p", {
							className: "text-sm sm:text-base font-bold text-rose-600 leading-none flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ jsx("svg", {
								className: "w-3 h-3 text-rose-500 shrink-0",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: 2.5,
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M6 18L18 6M6 6l12 12"
								})
							}), /* @__PURE__ */ jsx("span", { children: cancelled })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-[10px] font-medium text-rose-600 uppercase tracking-wider mt-1",
							children: "Returned"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-2 pt-1",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between text-[11px] font-medium text-gray-400 px-0.5",
						children: [/* @__PURE__ */ jsx("span", { children: "Courier Breakdown" }), /* @__PURE__ */ jsxs("span", { children: [activeCouriers.length, " Active"] })]
					}),
					activeCouriers.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-400 text-center py-4 bg-gray-50/50 rounded-xl border border-dashed border-gray-200",
						children: "No parcel history found in BD couriers database."
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-2",
						children: activeCouriers.map((c) => {
							const isSafe = c.ratio >= 75;
							const isMid = c.ratio >= 50 && c.ratio < 75;
							return /* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-xl p-2.5 sm:p-3 border border-gray-100 hover:border-gray-200 transition-colors shadow-2xs space-y-1.5",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between gap-1.5 min-w-0",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-1.5 min-w-0",
										children: [c.logo ? /* @__PURE__ */ jsx("img", {
											src: c.logo,
											alt: c.name,
											className: "w-4 h-4 sm:w-5 sm:h-5 object-contain rounded shrink-0 bg-gray-50 p-0.5",
											onError: (e) => {
												e.currentTarget.style.display = "none";
											}
										}) : /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-orange-500 shrink-0" }), /* @__PURE__ */ jsx("span", {
											className: "text-xs font-semibold text-gray-800 truncate",
											children: c.name
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "text-[11px] text-gray-500 font-mono",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "text-emerald-600 font-semibold",
													children: c.delivered
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-gray-300 mx-0.5",
													children: "/"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-gray-700",
													children: c.total
												}),
												c.cancelled > 0 && /* @__PURE__ */ jsxs("span", {
													className: "text-rose-500 ml-1",
													children: [
														"(",
														c.cancelled,
														")"
													]
												})
											]
										}), /* @__PURE__ */ jsxs("span", {
											className: `text-[10px] font-bold px-1.5 py-0.5 rounded ${isSafe ? "bg-emerald-50 text-emerald-700" : isMid ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`,
											children: [c.ratio, "%"]
										})]
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "w-full h-1.5 bg-gray-100 rounded-full overflow-hidden flex",
									children: [/* @__PURE__ */ jsx("div", {
										className: "bg-emerald-500 h-full transition-all duration-300",
										style: { width: `${c.ratio}%` }
									}), /* @__PURE__ */ jsx("div", {
										className: "bg-rose-400 h-full transition-all duration-300",
										style: { width: `${100 - c.ratio}%` }
									})]
								})]
							}, c.key);
						})
					}),
					zeroCouriers.length > 0 && /* @__PURE__ */ jsxs("div", {
						className: "pt-1",
						children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setShowAllCouriers(!showAllCouriers),
							className: "text-[11px] text-gray-400 hover:text-gray-600 font-medium flex items-center gap-1 transition-colors",
							children: [/* @__PURE__ */ jsx("span", { children: showAllCouriers ? "Hide other couriers" : `+ ${zeroCouriers.length} couriers with 0 parcels` }), /* @__PURE__ */ jsx("svg", {
								className: `w-3 h-3 transition-transform ${showAllCouriers ? "rotate-180" : ""}`,
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: "2",
									d: "M19 9l-7 7-7-7"
								})
							})]
						}), showAllCouriers && /* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap gap-1 pt-1.5",
							children: zeroCouriers.map((zc) => /* @__PURE__ */ jsxs("span", {
								className: "text-[10px] text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md",
								children: [zc.name, ": 0"]
							}, zc.key))
						})]
					})
				]
			}),
			reports.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: "bg-rose-50/70 border border-rose-200/80 rounded-xl p-3 text-xs text-rose-800 space-y-1.5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1.5 font-bold text-rose-900",
					children: [/* @__PURE__ */ jsx("svg", {
						className: "w-3.5 h-3.5 text-rose-600 shrink-0",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: 2,
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						})
					}), /* @__PURE__ */ jsxs("span", { children: [reports.length, " Merchant Report(s) on File"] })]
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-1 text-[11px] pl-4 list-disc text-rose-700",
					children: reports.map((r, idx) => /* @__PURE__ */ jsxs("li", { children: [r.details || "Customer reported for refused/fraudulent parcel", r.courierName && /* @__PURE__ */ jsxs("span", {
						className: "font-mono ml-1 text-rose-500",
						children: [
							"(",
							r.courierName,
							")"
						]
					})] }, idx))
				})]
			})
		]
	});
}
//#endregion
export { CourierRatioBreakdown as t };
