import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/FakeOrderGuard/Index.jsx
var Icons = {
	Shield: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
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
	Globe: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
		})
	}),
	Monitor: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
		})
	}),
	Phone: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
		})
	}),
	BanPhone: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
		})
	}),
	Clock: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
		})
	}),
	Hash: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
		})
	}),
	Check: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
		})
	}),
	X: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
		})
	}),
	ChevronRight: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M9 5l7 7-7 7"
		})
	}),
	Search: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
		})
	}),
	Key: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
		})
	}),
	Loader: (p) => /* @__PURE__ */ jsxs("svg", {
		...p,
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
			d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
		})]
	}),
	Warning: (p) => /* @__PURE__ */ jsx("svg", {
		...p,
		fill: "none",
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: 2,
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
		})
	}),
	Truck: (p) => /* @__PURE__ */ jsxs("svg", {
		...p,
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
	})
};
var RISK_MAP = {
	safe: {
		label: "Safe",
		bg: "bg-green-100",
		text: "text-green-700",
		ring: "ring-green-400",
		bar: "bg-green-500",
		icon: "✅"
	},
	low: {
		label: "Low",
		bg: "bg-blue-100",
		text: "text-blue-700",
		ring: "ring-blue-400",
		bar: "bg-blue-500",
		icon: "🔵"
	},
	medium: {
		label: "Medium",
		bg: "bg-amber-100",
		text: "text-amber-700",
		ring: "ring-amber-400",
		bar: "bg-amber-500",
		icon: "🟡"
	},
	high: {
		label: "High",
		bg: "bg-red-100",
		text: "text-red-700",
		ring: "ring-red-400",
		bar: "bg-red-500",
		icon: "🔴"
	},
	danger: {
		label: "Danger",
		bg: "bg-rose-100",
		text: "text-rose-800",
		ring: "ring-rose-500",
		bar: "bg-rose-600",
		icon: "⛔"
	},
	unknown: {
		label: "Unknown",
		bg: "bg-gray-100",
		text: "text-gray-600",
		ring: "ring-gray-300",
		bar: "bg-gray-400",
		icon: "❓"
	}
};
function riskStyle(level) {
	return RISK_MAP[level] || RISK_MAP.unknown;
}
function Toggle({ enabled, onChange, disabled = false }) {
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		onClick: () => !disabled && onChange(!enabled),
		className: `relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${enabled ? "bg-orange-500" : "bg-gray-200"} ${disabled ? "opacity-40 cursor-not-allowed" : ""}`,
		children: /* @__PURE__ */ jsx("span", { className: `pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${enabled ? "translate-x-5" : "translate-x-0"}` })
	});
}
function GuardCard({ icon: Icon, iconBg, title, description, settingKey, enabled, masterEnabled, onToggle, badge, children }) {
	const active = enabled && masterEnabled;
	return /* @__PURE__ */ jsxs("div", {
		className: `bg-white rounded-2xl border transition-all duration-200 ${active ? "border-orange-200 shadow-md shadow-orange-50" : "border-gray-100 shadow-sm"}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start justify-between p-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-start gap-4",
				children: [/* @__PURE__ */ jsx("div", {
					className: `flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${active ? iconBg.active : iconBg.inactive}`,
					children: /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5" })
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-semibold text-gray-900 text-sm",
						children: title
					}), badge && active && /* @__PURE__ */ jsx("span", {
						className: "text-xs bg-green-100 text-green-700 font-medium px-2 py-0.5 rounded-full",
						children: badge
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-gray-500 mt-0.5 leading-relaxed",
					children: description
				})] })]
			}), /* @__PURE__ */ jsx(Toggle, {
				enabled,
				onChange: (val) => onToggle(settingKey, val),
				disabled: !masterEnabled
			})]
		}), children && active && /* @__PURE__ */ jsx("div", {
			className: "px-5 pb-5 border-t border-gray-50 pt-4",
			children
		})]
	});
}
function FraudGuardResult({ result }) {
	if (!result) return null;
	const level = result.risk_level || result._risk_level || "unknown";
	const label = result.risk_label || result._risk_label || riskStyle(level).label;
	const risk = riskStyle(level);
	const summary = result.data?.summary || {};
	const couriers = Object.entries(result.data || {}).filter(([k]) => k !== "summary");
	const metrics = result.metrics || [];
	const reasons = result.steadfast_reasons || [];
	const reports = result.reports || [];
	const isSteadfast = result.provider === "steadfast";
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-4 mt-4",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: `rounded-2xl p-4 flex items-center justify-between gap-4 ${risk.bg} border ${risk.ring} border-opacity-50`,
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ jsx("div", {
						className: "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 bg-white shadow-sm",
						children: risk.icon
					}), /* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ jsxs("span", {
								className: `font-bold text-lg ${risk.text}`,
								children: [label, " Risk"]
							}), !isSteadfast && result._success_ratio !== void 0 && /* @__PURE__ */ jsxs("span", {
								className: `text-xs font-semibold px-2 py-0.5 rounded-full bg-white/60 ${risk.text}`,
								children: [Number(result._success_ratio).toFixed(1), "% success"]
							})]
						}),
						/* @__PURE__ */ jsx("p", {
							className: `text-xs mt-0.5 ${risk.text} opacity-80 uppercase tracking-widest font-semibold`,
							children: isSteadfast ? "Steadfast Native API" : "BD Courier"
						}),
						result.risk_verdict?.reasons?.length > 0 && /* @__PURE__ */ jsx("ul", {
							className: "mt-1 space-y-0.5",
							children: result.risk_verdict.reasons.map((r, i) => /* @__PURE__ */ jsxs("li", {
								className: `text-xs ${risk.text} flex items-center gap-1`,
								children: [
									/* @__PURE__ */ jsx("span", { children: "•" }),
									" ",
									r
								]
							}, i))
						})
					] })]
				}), /* @__PURE__ */ jsx("div", {
					className: "text-right flex-shrink-0",
					children: isSteadfast ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("p", {
						className: `text-2xl font-black ${metrics[0] ? metrics[0].color : "text-gray-900"}`,
						children: metrics[0] ? metrics[0].value : "N/A"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-500",
						children: metrics[0] ? metrics[0].label : "Trust Score"
					})] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("p", {
						className: "text-2xl font-black text-gray-900",
						children: summary.total_parcel || 0
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-500",
						children: "Total Parcels"
					})] })
				})]
			}),
			isSteadfast && metrics.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 gap-3",
				children: metrics.map((s, i) => /* @__PURE__ */ jsxs("div", {
					className: "bg-gray-50 rounded-xl p-3 text-center border border-gray-100",
					children: [/* @__PURE__ */ jsx("p", {
						className: `text-lg font-black ${s.color || "text-gray-800"}`,
						children: s.value
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-400 mt-0.5",
						children: s.label
					})]
				}, i))
			}),
			isSteadfast && reasons.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "bg-gray-50/50 rounded-xl p-4 border border-gray-100 space-y-2.5",
				children: reasons.map((r, i) => {
					const isGreen = [
						"reports_none",
						"history_long",
						"history_some",
						"ratio_high",
						"ratio_good"
					].includes(r.key);
					const isYellow = [
						"history_little",
						"ratio_fair",
						"reports_few"
					].includes(r.key);
					const isRed = [
						"history_none",
						"ratio_poor",
						"reports_some",
						"reports_many"
					].includes(r.key);
					return /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2.5 text-sm text-gray-700 font-medium",
						children: [/* @__PURE__ */ jsx("div", { className: `w-2 h-2 rounded-full flex-shrink-0 ${isGreen ? "bg-green-500" : isYellow ? "bg-yellow-500" : isRed ? "bg-red-500" : "bg-gray-400"}` }), /* @__PURE__ */ jsx("span", { children: r.label })]
					}, r.key || i);
				})
			}),
			!isSteadfast && couriers.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ jsx("thead", {
						className: "bg-gray-50 border-b border-gray-100",
						children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3 text-left text-xs font-semibold text-gray-500",
								children: "Courier"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3 text-center text-xs font-semibold text-gray-500",
								children: "Total"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3 text-center text-xs font-semibold text-gray-500",
								children: "✅ Success"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3 text-center text-xs font-semibold text-gray-500",
								children: "❌ Cancelled"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3 text-right text-xs font-semibold text-gray-500",
								children: "Rate"
							})
						] })
					}), /* @__PURE__ */ jsxs("tbody", {
						className: "divide-y divide-gray-50",
						children: [couriers.filter(([, v]) => v.total_parcel > 0).map(([key, c]) => {
							const r = riskStyle(c.success_ratio >= 80 ? "safe" : c.success_ratio >= 60 ? "medium" : "high");
							return /* @__PURE__ */ jsxs("tr", {
								className: "hover:bg-gray-50/50",
								children: [
									/* @__PURE__ */ jsxs("td", {
										className: "px-4 py-3 flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("img", {
											src: c.logo,
											alt: c.name,
											className: "w-6 h-6 rounded object-contain",
											onError: (e) => e.target.style.display = "none"
										}), /* @__PURE__ */ jsx("span", {
											className: "font-medium text-gray-800 text-xs",
											children: c.name
										})]
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-center text-gray-600 text-xs",
										children: c.total_parcel
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-center text-green-600 text-xs font-medium",
										children: c.success_parcel
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-center text-red-500 text-xs",
										children: c.cancelled_parcel
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-right",
										children: /* @__PURE__ */ jsxs("span", {
											className: `text-xs font-bold px-2 py-0.5 rounded-full ${r.bg} ${r.text}`,
											children: [c.success_ratio?.toFixed(1), "%"]
										})
									})
								]
							}, key);
						}), couriers.every(([, v]) => v.total_parcel === 0) && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
							colSpan: "5",
							className: "px-4 py-6 text-center text-gray-400 text-xs",
							children: "No delivery history found"
						}) })]
					})]
				})
			}),
			reports.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: "rounded-xl bg-red-50 border border-red-200 p-3 space-y-2",
				children: [/* @__PURE__ */ jsxs("p", {
					className: "text-xs font-semibold text-red-700 flex items-center gap-1",
					children: [
						/* @__PURE__ */ jsx(Icons.Warning, { className: "w-4 h-4" }),
						" ",
						reports.length,
						" Fraud Report",
						reports.length > 1 ? "s" : ""
					]
				}), reports.map((r, i) => /* @__PURE__ */ jsxs("div", {
					className: "text-xs text-red-600 bg-white/60 rounded-lg p-2",
					children: [/* @__PURE__ */ jsx("p", {
						className: "font-medium",
						children: r.name || r.details
					}), r.name ? /* @__PURE__ */ jsx("p", {
						className: "opacity-80",
						children: r.details
					}) : /* @__PURE__ */ jsxs("p", {
						className: "opacity-80",
						children: ["Provider: ", r.courierName]
					})]
				}, r.id || i))]
			})
		]
	});
}
function PhoneChecker({ provider }) {
	const [phone, setPhone] = useState("");
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);
	const [error, setError] = useState("");
	const check = async () => {
		if (!phone.trim()) return;
		setLoading(true);
		setResult(null);
		setError("");
		try {
			const csrf = document.querySelector("meta[name=\"csrf-token\"]")?.content;
			const res = await fetch("/admin/fake-order-guard/check-phone", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-CSRF-TOKEN": csrf,
					"X-Requested-With": "XMLHttpRequest"
				},
				body: JSON.stringify({
					phone,
					provider
				})
			});
			const json = await res.json();
			if (!res.ok || json.error) setError(json.error || "Failed to check phone.");
			else setResult(json);
		} catch (e) {
			setError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative flex-1",
				children: [/* @__PURE__ */ jsx(Icons.Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" }), /* @__PURE__ */ jsx("input", {
					type: "text",
					value: phone,
					onChange: (e) => setPhone(e.target.value),
					onKeyDown: (e) => e.key === "Enter" && check(),
					placeholder: "01712345678",
					className: "w-full h-10 pl-9 pr-4 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none font-mono"
				})]
			}), /* @__PURE__ */ jsxs("button", {
				onClick: check,
				disabled: loading || !phone.trim(),
				className: "h-10 px-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center gap-2 whitespace-nowrap transition-colors",
				children: [loading ? /* @__PURE__ */ jsx(Icons.Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsx(Icons.Search, { className: "w-4 h-4" }), loading ? "Checking…" : "Check"]
			})]
		}),
		error && /* @__PURE__ */ jsxs("div", {
			className: "mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 flex items-center gap-2",
			children: [
				/* @__PURE__ */ jsx(Icons.Warning, { className: "w-4 h-4 flex-shrink-0" }),
				" ",
				error
			]
		}),
		result && /* @__PURE__ */ jsx(FraudGuardResult, { result })
	] });
}
function StatCard({ icon: Icon, label, value, href, color }) {
	return /* @__PURE__ */ jsxs("a", {
		href,
		className: "flex items-center gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-orange-100 transition-all group",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: `w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`,
				children: /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5" })
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
				className: "text-2xl font-bold text-gray-900",
				children: value
			}), /* @__PURE__ */ jsx("p", {
				className: "text-xs text-gray-500 mt-0.5",
				children: label
			})] }),
			/* @__PURE__ */ jsx("div", {
				className: "ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-gray-300",
				children: /* @__PURE__ */ jsx(Icons.ChevronRight, { className: "w-4 h-4" })
			})
		]
	});
}
function FakeOrderGuardIndex({ settings, stats, recentBlockedOrders }) {
	const s = settings || {};
	const getBool = (k, d = "1") => (s[k] ?? d) === "1";
	const getInt = (k, d = 0) => parseInt(s[k] ?? String(d), 10);
	const getStr = (k, d = "") => s[k] ?? d;
	const [masterEnabled, setMasterEnabled] = useState(getBool("fog_enabled"));
	const [ipBlockEnabled, setIpBlockEnabled] = useState(getBool("fog_ip_block_enabled"));
	const [deviceBlockEnabled, setDeviceBlockEnabled] = useState(getBool("fog_device_block_enabled"));
	const [phoneBlockEnabled, setPhoneBlockEnabled] = useState(getBool("fog_phone_block_enabled"));
	const [fakeNumberEnabled, setFakeNumberEnabled] = useState(getBool("fog_fake_number_block_enabled"));
	const [autoBlockOnCancel, setAutoBlockOnCancel] = useState(getBool("fog_auto_block_ip_on_cancel", "0"));
	const [ipCooldown, setIpCooldown] = useState(getInt("fog_ip_cooldown_minutes"));
	const [phoneCooldown, setPhoneCooldown] = useState(getInt("fog_phone_cooldown_minutes"));
	const [maxOrdersPerPhone, setMaxOrdersPerPhone] = useState(getInt("fog_max_orders_per_phone"));
	const [fogProvider, setFogProvider] = useState(getStr("fog_provider", "bdcourier"));
	const [bdEnabled, setBdEnabled] = useState(getBool("fog_bdcourier_enabled", "0"));
	const [bdApiKey, setBdApiKey] = useState(getStr("fog_bdcourier_api_key"));
	const [bdAutoCheck, setBdAutoCheck] = useState(getBool("fog_bdcourier_auto_check_checkout", "0"));
	const [bdMinRate, setBdMinRate] = useState(getInt("fog_bdcourier_min_success_rate"));
	const [bdBlockLevels, setBdBlockLevels] = useState(getStr("fog_bdcourier_block_risk_levels", "danger,high").split(",").map((s) => s.trim()).filter(Boolean));
	const [steadfastEnabled, setSteadfastEnabled] = useState(getBool("fog_steadfast_enabled", "0"));
	const [steadfastAutoCheck, setSteadfastAutoCheck] = useState(getBool("fog_steadfast_auto_check_checkout", "0"));
	const [steadfastMinScore, setSteadfastMinScore] = useState(getInt("fog_steadfast_min_score", 0));
	const [steadfastBlockLevels, setSteadfastBlockLevels] = useState(getStr("fog_steadfast_block_risk_levels", "danger,high").split(",").map((s) => s.trim()).filter(Boolean));
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState(false);
	const save = () => {
		setSaving(true);
		router.post("/admin/settings/fake_order_guard", {
			_method: "PUT",
			fog_enabled: masterEnabled ? "1" : "0",
			fog_ip_block_enabled: ipBlockEnabled ? "1" : "0",
			fog_device_block_enabled: deviceBlockEnabled ? "1" : "0",
			fog_phone_block_enabled: phoneBlockEnabled ? "1" : "0",
			fog_fake_number_block_enabled: fakeNumberEnabled ? "1" : "0",
			fog_auto_block_ip_on_cancel: autoBlockOnCancel ? "1" : "0",
			fog_ip_cooldown_minutes: ipCooldown,
			fog_phone_cooldown_minutes: phoneCooldown,
			fog_max_orders_per_phone: maxOrdersPerPhone,
			fog_provider: fogProvider,
			fog_bdcourier_enabled: bdEnabled ? "1" : "0",
			fog_bdcourier_api_key: bdApiKey,
			fog_bdcourier_auto_check_checkout: bdAutoCheck ? "1" : "0",
			fog_bdcourier_min_success_rate: bdMinRate,
			fog_bdcourier_block_risk_levels: bdBlockLevels.join(","),
			fog_steadfast_enabled: steadfastEnabled ? "1" : "0",
			fog_steadfast_auto_check_checkout: steadfastAutoCheck ? "1" : "0",
			fog_steadfast_min_score: steadfastMinScore,
			fog_steadfast_block_risk_levels: steadfastBlockLevels.join(",")
		}, {
			preserveScroll: true,
			onSuccess: () => {
				setSaving(false);
				setSaved(true);
				setTimeout(() => setSaved(false), 2500);
			},
			onError: () => setSaving(false)
		});
	};
	const handleToggle = (key, val) => {
		({
			fog_ip_block_enabled: setIpBlockEnabled,
			fog_device_block_enabled: setDeviceBlockEnabled,
			fog_phone_block_enabled: setPhoneBlockEnabled,
			fog_fake_number_block_enabled: setFakeNumberEnabled,
			fog_auto_block_ip_on_cancel: setAutoBlockOnCancel
		})[key]?.(val);
	};
	const toggleLevel = (level) => {
		if (fogProvider === "steadfast") setSteadfastBlockLevels((prev) => prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]);
		else setBdBlockLevels((prev) => prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]);
	};
	const activeGuards = [
		ipBlockEnabled,
		deviceBlockEnabled,
		phoneBlockEnabled,
		fakeNumberEnabled,
		fogProvider === "steadfast" ? steadfastEnabled : bdEnabled
	].filter(Boolean).length;
	const RISK_LEVELS = [
		{
			key: "safe",
			icon: "✅",
			label: "Safe",
			desc: "Never block"
		},
		{
			key: "low",
			icon: "🔵",
			label: "Low",
			desc: "Low risk"
		},
		{
			key: "medium",
			icon: "🟡",
			label: "Medium",
			desc: "Moderate"
		},
		{
			key: "high",
			icon: "🔴",
			label: "High",
			desc: "Recommend block"
		},
		{
			key: "danger",
			icon: "⛔",
			label: "Danger",
			desc: "Always block"
		}
	];
	return /* @__PURE__ */ jsxs(AdminLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Fake Order Guard" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto space-y-6 pb-10",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h1", {
					className: "text-2xl font-bold text-gray-900 flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600",
						children: /* @__PURE__ */ jsx(Icons.Shield, { className: "w-5 h-5" })
					}), "Fake Order Guard"]
				}), /* @__PURE__ */ jsx("p", {
					className: "text-gray-500 mt-1 text-sm",
					children: "Protect your store from fake, duplicate, and suspicious orders."
				})] }), /* @__PURE__ */ jsx("button", {
					onClick: save,
					disabled: saving,
					className: "h-10 px-6 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded-xl text-sm shadow-sm transition-all flex items-center gap-2",
					children: saving ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Icons.Loader, { className: "w-4 h-4 animate-spin" }), " Saving…"] }) : saved ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Icons.Check, { className: "w-4 h-4" }), " Saved!"] }) : "Save Changes"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: `rounded-2xl px-5 py-4 flex items-center gap-4 transition-colors ${masterEnabled ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`,
				children: [
					/* @__PURE__ */ jsx("div", {
						className: `w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${masterEnabled ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`,
						children: masterEnabled ? /* @__PURE__ */ jsx(Icons.Shield, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Icons.X, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex-1",
						children: [/* @__PURE__ */ jsxs("p", {
							className: `font-semibold text-sm ${masterEnabled ? "text-green-800" : "text-red-800"}`,
							children: ["Fake Order Guard — ", masterEnabled ? `ACTIVE (${activeGuards} guard${activeGuards !== 1 ? "s" : ""} on)` : "DISABLED"]
						}), /* @__PURE__ */ jsx("p", {
							className: `text-xs mt-0.5 ${masterEnabled ? "text-green-600" : "text-red-600"}`,
							children: masterEnabled ? "All enabled guards are running at checkout." : "Enable the master switch to start protection."
						})]
					}),
					/* @__PURE__ */ jsx(Toggle, {
						enabled: masterEnabled,
						onChange: setMasterEnabled
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ jsx(StatCard, {
						icon: Icons.Globe,
						label: "Blocked IPs",
						value: stats.blocked_ips,
						href: "/admin/blocked-ips",
						color: "bg-red-50 text-red-500"
					}),
					/* @__PURE__ */ jsx(StatCard, {
						icon: Icons.Monitor,
						label: "Blocked Devices",
						value: stats.blocked_devices,
						href: "/admin/blocked-devices",
						color: "bg-purple-50 text-purple-500"
					}),
					/* @__PURE__ */ jsx(StatCard, {
						icon: Icons.Phone,
						label: "Blocked Phones",
						value: stats.blocked_phones,
						href: "/admin/blocked-phones",
						color: "bg-blue-50 text-blue-600"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-xs font-semibold text-gray-400 uppercase tracking-widest px-1",
						children: "Guard Modules"
					}),
					/* @__PURE__ */ jsx(GuardCard, {
						icon: Icons.Globe,
						iconBg: {
							active: "bg-red-50 text-red-500",
							inactive: "bg-gray-50 text-gray-400"
						},
						title: "IP Address Block",
						settingKey: "fog_ip_block_enabled",
						enabled: ipBlockEnabled,
						masterEnabled,
						onToggle: handleToggle,
						badge: "Recommended",
						description: "Blocks checkout from any IP in your blocked list instantly.",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between bg-gray-50 rounded-xl p-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs font-medium text-gray-700",
								children: "Auto-block IP on order cancel"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 mt-0.5",
								children: "Auto-adds IP to blocklist when admin cancels an order."
							})] }), /* @__PURE__ */ jsx(Toggle, {
								enabled: autoBlockOnCancel,
								onChange: setAutoBlockOnCancel
							})]
						})
					}),
					/* @__PURE__ */ jsx(GuardCard, {
						icon: Icons.Monitor,
						iconBg: {
							active: "bg-purple-50 text-purple-500",
							inactive: "bg-gray-50 text-gray-400"
						},
						title: "Device Fingerprint Block",
						settingKey: "fog_device_block_enabled",
						enabled: deviceBlockEnabled,
						masterEnabled,
						onToggle: handleToggle,
						description: "Blocks orders from specific browser/device fingerprints even if IP changes."
					}),
					/* @__PURE__ */ jsx(GuardCard, {
						icon: Icons.Phone,
						iconBg: {
							active: "bg-blue-50 text-blue-500",
							inactive: "bg-gray-50 text-gray-400"
						},
						title: "BD Phone Blacklist",
						settingKey: "fog_phone_block_enabled",
						enabled: phoneBlockEnabled,
						masterEnabled,
						onToggle: handleToggle,
						description: "Permanently block specific Bangladeshi phone numbers from placing orders."
					}),
					/* @__PURE__ */ jsx(GuardCard, {
						icon: Icons.BanPhone,
						iconBg: {
							active: "bg-amber-50 text-amber-500",
							inactive: "bg-gray-50 text-gray-400"
						},
						title: "Fake BD Number Detection",
						settingKey: "fog_fake_number_block_enabled",
						enabled: fakeNumberEnabled,
						masterEnabled,
						onToggle: handleToggle,
						badge: "Smart",
						description: "Rejects invalid prefixes (non 013–019), wrong length, or repeated digit patterns like 01777777777.",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-1.5",
							children: [[
								"013",
								"014",
								"015",
								"016",
								"017",
								"018",
								"019"
							].map((p) => /* @__PURE__ */ jsxs("span", {
								className: "text-xs bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-lg font-mono flex items-center gap-0.5",
								children: [
									/* @__PURE__ */ jsx(Icons.Check, { className: "w-3 h-3" }),
									p,
									"x-xxxxxxx"
								]
							}, p)), [
								"011x",
								"012x",
								"foreign",
								"repeated"
							].map((p) => /* @__PURE__ */ jsxs("span", {
								className: "text-xs bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-lg font-mono flex items-center gap-0.5",
								children: [/* @__PURE__ */ jsx(Icons.X, { className: "w-3 h-3" }), p]
							}, p))]
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xs font-semibold text-gray-400 uppercase tracking-widest px-1",
					children: "Timers & Limits"
				}), [
					{
						icon: Icons.Clock,
						bg: "bg-orange-50 text-orange-500",
						title: "IP Order Cooldown (minutes)",
						desc: "Block same IP from ordering within X mins. 0 = off.",
						val: ipCooldown,
						set: setIpCooldown
					},
					{
						icon: Icons.Phone,
						bg: "bg-blue-50 text-blue-500",
						title: "Phone Order Cooldown (minutes)",
						desc: "Block same phone from ordering within X mins. 0 = off.",
						val: phoneCooldown,
						set: setPhoneCooldown
					},
					{
						icon: Icons.Hash,
						bg: "bg-indigo-50 text-indigo-500",
						title: "Max Orders Per Phone (lifetime)",
						desc: "Max total orders allowed per phone number ever. 0 = off.",
						val: maxOrdersPerPhone,
						set: setMaxOrdersPerPhone
					}
				].map((t) => /* @__PURE__ */ jsx("div", {
					className: `bg-white rounded-2xl border shadow-sm p-5 ${!masterEnabled ? "opacity-40 pointer-events-none" : ""}`,
					children: /* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ jsx("div", {
							className: `w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${t.bg}`,
							children: /* @__PURE__ */ jsx(t.icon, { className: "w-5 h-5" })
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-semibold text-gray-900 text-sm",
									children: t.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-500 mt-0.5 mb-3",
									children: t.desc
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("input", {
										type: "number",
										min: 0,
										max: 1440,
										value: t.val,
										onChange: (e) => t.set(Number(e.target.value)),
										className: "w-24 h-9 px-3 rounded-lg border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-center"
									}), t.val > 0 ? /* @__PURE__ */ jsxs("span", {
										className: "text-xs text-green-600 font-medium flex items-center gap-1",
										children: [/* @__PURE__ */ jsx(Icons.Check, { className: "w-3.5 h-3.5" }), " Active"]
									}) : /* @__PURE__ */ jsx("span", {
										className: "text-xs text-gray-400",
										children: "Disabled"
									})]
								})
							]
						})]
					})
				}, t.title))]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-xs font-semibold text-gray-400 uppercase tracking-widest px-1",
						children: "API Integrations (Delivery & Fraud History)"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-semibold text-gray-900 text-sm",
								children: "Active Provider"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-500 mt-0.5",
								children: "Select which third-party provider to use for fraud lookups and checkout blocking."
							})]
						}), /* @__PURE__ */ jsxs("select", {
							value: fogProvider,
							onChange: (e) => setFogProvider(e.target.value),
							className: "w-full sm:w-auto h-10 px-4 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none",
							children: [/* @__PURE__ */ jsx("option", {
								value: "bdcourier",
								children: "BD Courier"
							}), /* @__PURE__ */ jsx("option", {
								value: "steadfast",
								children: "Steadfast Native API"
							})]
						})]
					}),
					fogProvider === "bdcourier" && /* @__PURE__ */ jsxs("div", {
						className: `bg-white rounded-2xl border shadow-sm transition-all ${bdEnabled && masterEnabled ? "border-indigo-200 shadow-indigo-50 shadow-md" : "border-gray-100"}`,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between p-5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: `w-10 h-10 rounded-xl flex items-center justify-center ${bdEnabled && masterEnabled ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400"}`,
									children: /* @__PURE__ */ jsx(Icons.Truck, { className: "w-5 h-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("h3", {
										className: "font-semibold text-gray-900 text-sm",
										children: "BD Courier Fraud Check"
									}), bdEnabled && masterEnabled && /* @__PURE__ */ jsx("span", {
										className: "text-xs bg-indigo-100 text-indigo-700 font-medium px-2 py-0.5 rounded-full",
										children: "Live API"
									})]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-500 mt-0.5",
									children: "Check customer's full delivery history across Pathao, Steadfast, Redx, Paperfly and more via BD Courier API."
								})] })]
							}), /* @__PURE__ */ jsx(Toggle, {
								enabled: bdEnabled,
								onChange: setBdEnabled,
								disabled: !masterEnabled
							})]
						}), bdEnabled && masterEnabled && /* @__PURE__ */ jsxs("div", {
							className: "px-5 pb-5 border-t border-gray-50 pt-4 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("label", {
										className: "block text-xs font-semibold text-gray-600 mb-1.5 flex items-center gap-1",
										children: [/* @__PURE__ */ jsx(Icons.Key, { className: "w-3.5 h-3.5" }), " BD Courier API Key"]
									}),
									/* @__PURE__ */ jsx("input", {
										type: "password",
										value: bdApiKey,
										onChange: (e) => setBdApiKey(e.target.value),
										className: "w-full h-10 px-4 rounded-xl border border-gray-200 text-sm font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none",
										placeholder: "bdc_..."
									}),
									/* @__PURE__ */ jsxs("p", {
										className: "text-xs text-gray-400 mt-1",
										children: ["Get your key from ", /* @__PURE__ */ jsx("a", {
											href: "https://api.bdcourier.com",
											target: "_blank",
											rel: "noreferrer",
											className: "text-indigo-500 hover:underline",
											children: "api.bdcourier.com"
										})]
									})
								] }),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between bg-indigo-50 rounded-xl p-3",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs font-medium text-indigo-800",
										children: "Auto-check at checkout"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-indigo-600 mt-0.5",
										children: "Automatically call BD Courier API when customer places an order."
									})] }), /* @__PURE__ */ jsx(Toggle, {
										enabled: bdAutoCheck,
										onChange: setBdAutoCheck
									})]
								}),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-600 mb-1.5",
									children: "Block if success rate below (%)"
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("input", {
										type: "number",
										min: 0,
										max: 100,
										value: bdMinRate,
										onChange: (e) => setBdMinRate(Number(e.target.value)),
										className: "w-24 h-9 px-3 rounded-lg border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none text-center"
									}), /* @__PURE__ */ jsxs("span", {
										className: "text-xs text-gray-500",
										children: ["%", bdMinRate > 0 ? /* @__PURE__ */ jsxs("span", {
											className: "text-red-600 font-medium ml-1",
											children: [
												"Block if below ",
												bdMinRate,
												"%"
											]
										}) : /* @__PURE__ */ jsx("span", {
											className: "text-gray-400 ml-1",
											children: "Disabled (0 = off)"
										})]
									})]
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-600 mb-2",
										children: "Block these risk levels"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "flex flex-wrap gap-2",
										children: RISK_LEVELS.map((rl) => {
											const active = bdBlockLevels.includes(rl.key);
											const rs = riskStyle(rl.key);
											return /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => toggleLevel(rl.key),
												className: `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${active ? `${rs.bg} ${rs.text} border-current shadow-sm` : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300"}`,
												children: [
													/* @__PURE__ */ jsx("span", { children: rl.icon }),
													" ",
													rl.label,
													active && /* @__PURE__ */ jsx(Icons.Check, { className: "w-3 h-3" })
												]
											}, rl.key);
										})
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-400 mt-2",
										children: "Selected levels will be blocked at checkout when auto-check is enabled."
									})
								] })
							]
						})]
					}),
					fogProvider === "steadfast" && /* @__PURE__ */ jsxs("div", {
						className: `bg-white rounded-2xl border shadow-sm transition-all ${steadfastEnabled && masterEnabled ? "border-teal-200 shadow-teal-50 shadow-md" : "border-gray-100"}`,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between p-5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: `w-10 h-10 rounded-xl flex items-center justify-center ${steadfastEnabled && masterEnabled ? "bg-teal-50 text-teal-600" : "bg-gray-50 text-gray-400"}`,
									children: /* @__PURE__ */ jsx(Icons.Truck, { className: "w-5 h-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("h3", {
										className: "font-semibold text-gray-900 text-sm",
										children: "Steadfast Native Fraud API"
									}), steadfastEnabled && masterEnabled && /* @__PURE__ */ jsx("span", {
										className: "text-xs bg-teal-100 text-teal-700 font-medium px-2 py-0.5 rounded-full",
										children: "Live API"
									})]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-500 mt-0.5",
									children: "Use Steadfast's official fraud score and trust-signal API (high/risky orders are also flagged fail-open in admin)."
								})] })]
							}), /* @__PURE__ */ jsx(Toggle, {
								enabled: steadfastEnabled,
								onChange: setSteadfastEnabled,
								disabled: !masterEnabled
							})]
						}), steadfastEnabled && masterEnabled && /* @__PURE__ */ jsxs("div", {
							className: "px-5 pb-5 border-t border-gray-50 pt-4 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "bg-teal-50/50 rounded-xl p-4 border border-teal-100 flex items-start gap-3",
									children: [/* @__PURE__ */ jsx(Icons.Key, { className: "w-4 h-4 text-teal-600 mt-0.5 shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs font-semibold text-teal-900",
										children: "API Credentials"
									}), /* @__PURE__ */ jsxs("p", {
										className: "text-[11px] text-teal-700 mt-0.5",
										children: [
											"Steadfast API credentials are loaded automatically from your ",
											/* @__PURE__ */ jsx("a", {
												href: "/admin/settings",
												className: "font-bold underline hover:text-teal-900",
												children: "Courier APIs"
											}),
											" settings."
										]
									})] })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between bg-teal-50 rounded-xl p-3",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs font-medium text-teal-800",
										children: "Auto-check at checkout"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-teal-600 mt-0.5",
										children: "Automatically query Steadfast fraud score when customer places an order."
									})] }), /* @__PURE__ */ jsx(Toggle, {
										enabled: steadfastAutoCheck,
										onChange: setSteadfastAutoCheck
									})]
								}),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-600 mb-1.5",
									children: "Block if score below (0–100)"
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("input", {
										type: "number",
										min: 0,
										max: 100,
										value: steadfastMinScore,
										onChange: (e) => setSteadfastMinScore(Number(e.target.value)),
										className: "w-24 h-9 px-3 rounded-lg border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-center"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-xs text-gray-500",
										children: steadfastMinScore > 0 ? /* @__PURE__ */ jsxs("span", {
											className: "text-red-600 font-medium",
											children: [
												"Block if below ",
												steadfastMinScore,
												"/100"
											]
										}) : /* @__PURE__ */ jsx("span", {
											className: "text-gray-400",
											children: "Disabled (0 = off)"
										})
									})]
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-600 mb-2",
										children: "Block these risk levels"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "flex flex-wrap gap-2",
										children: RISK_LEVELS.map((rl) => {
											const active = steadfastBlockLevels.includes(rl.key);
											const rs = riskStyle(rl.key);
											return /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => toggleLevel(rl.key),
												className: `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${active ? `${rs.bg} ${rs.text} border-current shadow-sm` : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300"}`,
												children: [
													/* @__PURE__ */ jsx("span", { children: rl.icon }),
													" ",
													rl.label,
													active && /* @__PURE__ */ jsx(Icons.Check, { className: "w-3 h-3" })
												]
											}, rl.key);
										})
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-400 mt-2",
										children: "Selected levels will be blocked at checkout when auto-check is enabled (High maps to Steadfast Risky)."
									})
								] })
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl border border-gray-100 shadow-sm p-5",
						children: [
							/* @__PURE__ */ jsxs("h3", {
								className: "font-semibold text-gray-900 text-sm mb-1 flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "w-7 h-7 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center",
									children: /* @__PURE__ */ jsx(Icons.Search, { className: "w-4 h-4" })
								}), "Manual Phone Checker"]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-500 mb-4",
								children: "Check any BD phone number against the selected fraud provider database instantly."
							}),
							/* @__PURE__ */ jsx(PhoneChecker, { provider: fogProvider })
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xs font-semibold text-gray-400 uppercase tracking-widest px-1",
					children: "Manage Block Lists"
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
					children: [
						{
							label: "Blocked IPs",
							href: "/admin/blocked-ips",
							icon: Icons.Globe,
							count: stats.blocked_ips,
							color: "bg-red-50 text-red-500"
						},
						{
							label: "Blocked Devices",
							href: "/admin/blocked-devices",
							icon: Icons.Monitor,
							count: stats.blocked_devices,
							color: "bg-purple-50 text-purple-500"
						},
						{
							label: "Blocked Phones",
							href: "/admin/blocked-phones",
							icon: Icons.Phone,
							count: stats.blocked_phones,
							color: "bg-blue-50 text-blue-600"
						}
					].map((l) => /* @__PURE__ */ jsxs("a", {
						href: l.href,
						className: "flex items-center gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md hover:border-orange-200 transition-all group",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: `w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${l.color}`,
								children: /* @__PURE__ */ jsx(l.icon, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex-1",
								children: [/* @__PURE__ */ jsx("p", {
									className: "font-medium text-gray-900 text-sm group-hover:text-orange-600 transition-colors",
									children: l.label
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs text-gray-400",
									children: [l.count, " blocked"]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "text-gray-300 group-hover:text-orange-400 transition-colors",
								children: /* @__PURE__ */ jsx(Icons.ChevronRight, { className: "w-4 h-4" })
							})
						]
					}, l.href))
				})]
			}),
			recentBlockedOrders?.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xs font-semibold text-gray-400 uppercase tracking-widest px-1",
					children: "Orders From Blocked Sources"
				}), /* @__PURE__ */ jsx("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ jsx("thead", {
							className: "bg-gray-50 border-b border-gray-100",
							children: /* @__PURE__ */ jsx("tr", { children: [
								"Order",
								"Customer",
								"Phone",
								"IP Address",
								"Status"
							].map((h) => /* @__PURE__ */ jsx("th", {
								className: "px-5 py-3 text-left text-xs font-semibold text-gray-500",
								children: h
							}, h)) })
						}), /* @__PURE__ */ jsx("tbody", {
							className: "divide-y divide-gray-50",
							children: recentBlockedOrders.map((o) => /* @__PURE__ */ jsxs("tr", {
								className: "hover:bg-red-50/20",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ jsx("a", {
											href: `/admin/orders/${o.id}`,
											className: "font-mono text-xs text-orange-600 hover:underline",
											children: o.order_number
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3 text-gray-700 text-xs",
										children: o.customer_name
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3 text-gray-500 text-xs font-mono",
										children: o.customer_phone
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3 text-red-500 text-xs font-mono",
										children: o.ip_address
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ jsx("span", {
											className: "px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 capitalize",
											children: o.status
										})
									})
								]
							}, o.id))
						})]
					})
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex justify-end pt-2",
				children: /* @__PURE__ */ jsx("button", {
					onClick: save,
					disabled: saving,
					className: "h-11 px-8 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded-xl shadow-sm transition-all",
					children: saving ? "Saving…" : saved ? "All Saved" : "Save All Changes"
				})
			})
		]
	})] });
}
//#endregion
export { FakeOrderGuardIndex as default };
