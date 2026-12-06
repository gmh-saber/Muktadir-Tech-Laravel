import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Tracking.jsx
var inputClass = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300";
var checkboxClass = "h-4 w-4 accent-orange-500 rounded";
function Field({ label, error, children }) {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("label", {
			className: "block text-sm font-medium text-gray-700 mb-1.5",
			children: label
		}),
		children,
		error && /* @__PURE__ */ jsx("p", {
			className: "text-red-500 text-xs mt-1",
			children: error
		})
	] });
}
function GoogleIcon({ className = "w-4 h-4" }) {
	return /* @__PURE__ */ jsxs("svg", {
		className,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("path", {
				fill: "#4285F4",
				d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
			}),
			/* @__PURE__ */ jsx("path", {
				fill: "#34A853",
				d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
			}),
			/* @__PURE__ */ jsx("path", {
				fill: "#FBBC05",
				d: "M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
			}),
			/* @__PURE__ */ jsx("path", {
				fill: "#EA4335",
				d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
			})
		]
	});
}
function FacebookIcon({ className = "w-4 h-4", fill = "#1877F2" }) {
	return /* @__PURE__ */ jsx("svg", {
		className,
		viewBox: "0 0 24 24",
		fill,
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", { d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" })
	});
}
function TikTokIcon({ className = "w-4 h-4" }) {
	return /* @__PURE__ */ jsx("svg", {
		className,
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", { d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.61c.35 0 .68.05.99.15V9.44a6.37 6.37 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.58a8.18 8.18 0 0 0 4.77 1.5v-3.4a4.85 4.85 0 0 1-.86.01z" })
	});
}
function GoogleLogoBadge({ size = 36 }) {
	return /* @__PURE__ */ jsx("div", {
		className: "rounded-xl flex items-center justify-center bg-white border border-gray-200 shadow-sm shrink-0",
		style: {
			width: size,
			height: size
		},
		children: /* @__PURE__ */ jsx(GoogleIcon, { className: "w-5 h-5" })
	});
}
function FacebookLogoBadge({ size = 36 }) {
	return /* @__PURE__ */ jsx("div", {
		className: "rounded-xl flex items-center justify-center bg-[#1877F2] text-white shadow-sm shrink-0",
		style: {
			width: size,
			height: size
		},
		children: /* @__PURE__ */ jsx(FacebookIcon, {
			className: "w-5 h-5",
			fill: "#FFFFFF"
		})
	});
}
function TikTokColorBadge({ size = 36 }) {
	return /* @__PURE__ */ jsx("div", {
		className: "rounded-xl flex items-center justify-center bg-black shadow-sm shrink-0 relative overflow-hidden",
		style: {
			width: size,
			height: size
		},
		children: /* @__PURE__ */ jsxs("svg", {
			width: size * .58,
			height: size * .58,
			viewBox: "0 0 24 24",
			fill: "none",
			children: [
				/* @__PURE__ */ jsx("path", {
					d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.61c.35 0 .68.05.99.15V9.44a6.37 6.37 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.58a8.18 8.18 0 0 0 4.77 1.5v-3.4a4.85 4.85 0 0 1-.86.01z",
					fill: "#25F4EE",
					transform: "translate(-0.6, -0.6)"
				}),
				/* @__PURE__ */ jsx("path", {
					d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.61c.35 0 .68.05.99.15V9.44a6.37 6.37 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.58a8.18 8.18 0 0 0 4.77 1.5v-3.4a4.85 4.85 0 0 1-.86.01z",
					fill: "#FE2C55",
					transform: "translate(0.6, 0.6)"
				}),
				/* @__PURE__ */ jsx("path", {
					d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.61c.35 0 .68.05.99.15V9.44a6.37 6.37 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.58a8.18 8.18 0 0 0 4.77 1.5v-3.4a4.85 4.85 0 0 1-.86.01z",
					fill: "#FFFFFF"
				})
			]
		})
	});
}
function Tracking({ settings = {} }) {
	const { flash } = usePage().props;
	const [testingCapi, setTestingCapi] = useState(false);
	const [capiTestResult, setCapiTestResult] = useState(null);
	const [showCapiToken, setShowCapiToken] = useState(false);
	const [trackingSubTab, setTrackingSubTab] = useState("all");
	const { data, setData, post, processing, errors } = useForm({
		tracking_gtm_id: settings.tracking_gtm_id || "",
		tracking_ga4_id: settings.tracking_ga4_id || "",
		tracking_ga4_api_secret: settings.tracking_ga4_api_secret || "",
		tracking_meta_pixel_id: settings.tracking_meta_pixel_id || "",
		tracking_meta_capi_enabled: settings.tracking_meta_capi_enabled === "1",
		tracking_meta_capi_token: settings.tracking_meta_capi_token || "",
		tracking_meta_test_event_code: settings.tracking_meta_test_event_code || "",
		meta_domain_verification: settings.meta_domain_verification || "",
		tracking_google_ads_id: settings.tracking_google_ads_id || "",
		tracking_google_ads_label: settings.tracking_google_ads_label || "",
		tracking_tiktok_pixel_id: settings.tracking_tiktok_pixel_id || "",
		custom_header_scripts: settings.custom_header_scripts || "",
		custom_body_scripts: settings.custom_body_scripts || ""
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		post("/admin/tracking", { preserveScroll: true });
	};
	const handleTestCapi = async () => {
		if (!data.tracking_meta_pixel_id || !data.tracking_meta_capi_token) {
			alert("Please enter both Meta Pixel ID and Conversions API Access Token first.");
			return;
		}
		setTestingCapi(true);
		setCapiTestResult(null);
		try {
			const res = await fetch("/admin/tracking/test-capi", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Accept": "application/json",
					"X-CSRF-TOKEN": document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content") || ""
				},
				body: JSON.stringify({
					pixel_id: data.tracking_meta_pixel_id,
					access_token: data.tracking_meta_capi_token,
					test_event_code: data.tracking_meta_test_event_code
				})
			});
			const json = await res.json();
			setCapiTestResult({
				success: Boolean(res.ok && json.success),
				message: json.message || (res.ok ? "Connection successful!" : "Connection failed")
			});
		} catch (err) {
			setCapiTestResult({
				success: false,
				message: "Error testing CAPI connection: " + err.message
			});
		} finally {
			setTestingCapi(false);
		}
	};
	return /* @__PURE__ */ jsxs(AdminLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Marketing & Pixel Tracking" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-5xl mx-auto space-y-6 pb-12",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center -space-x-2 shrink-0",
						children: [
							/* @__PURE__ */ jsx(FacebookLogoBadge, { size: 34 }),
							/* @__PURE__ */ jsx(GoogleLogoBadge, { size: 34 }),
							/* @__PURE__ */ jsx(TikTokColorBadge, { size: 34 })
						]
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-bold text-gray-900 tracking-tight",
						children: "Pixel & Marketing Tracking"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-500",
						children: "Configure Facebook Pixel, CAPI, Google Analytics 4, Tag Manager, Google Ads & TikTok Pixel"
					})] })]
				}) }), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: handleSubmit,
					disabled: processing,
					className: "px-6 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors",
					children: processing ? "Saving..." : "Save All Settings"
				})]
			}),
			flash?.status && /* @__PURE__ */ jsxs("div", {
				className: "p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium rounded-xl flex items-center gap-2.5 shadow-xs",
				children: [/* @__PURE__ */ jsx("svg", {
					className: "w-4 h-4 text-emerald-500 shrink-0",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
				}), flash.status]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-2 p-1.5 bg-gray-100/90 rounded-2xl",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setTrackingSubTab("all"),
						className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${trackingSubTab === "all" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-800"}`,
						children: "View All Channels"
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setTrackingSubTab("google"),
						className: `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${trackingSubTab === "google" ? "bg-emerald-600 text-white shadow-sm" : "text-emerald-800 bg-emerald-50 hover:bg-emerald-100"}`,
						children: [/* @__PURE__ */ jsx(GoogleIcon, { className: "w-3.5 h-3.5 shrink-0" }), "Google (GA4 & Ads)"]
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setTrackingSubTab("meta"),
						className: `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${trackingSubTab === "meta" ? "bg-[#1877F2] text-white shadow-sm" : "text-blue-800 bg-blue-50 hover:bg-blue-100"}`,
						children: [/* @__PURE__ */ jsx(FacebookIcon, {
							className: "w-3.5 h-3.5 shrink-0",
							fill: trackingSubTab === "meta" ? "#FFFFFF" : "#1877F2"
						}), "Facebook (Pixel & CAPI)"]
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setTrackingSubTab("tiktok"),
						className: `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${trackingSubTab === "tiktok" ? "bg-black text-white shadow-sm" : "text-gray-700 bg-gray-200 hover:bg-gray-300"}`,
						children: [/* @__PURE__ */ jsx(TikTokIcon, { className: "w-3.5 h-3.5 shrink-0" }), "TikTok Pixel"]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setTrackingSubTab("custom"),
						className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${trackingSubTab === "custom" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-800"}`,
						children: "Custom Scripts"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ jsxs("div", {
						onClick: () => setTrackingSubTab("google"),
						className: "cursor-pointer bg-white border border-gray-100 rounded-xl p-3 hover:border-emerald-300 transition-colors shadow-xs",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(GoogleIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-600 font-semibold",
									children: "Google GA4"
								})]
							}), /* @__PURE__ */ jsx("span", { className: `inline-block w-2 h-2 rounded-full ${data.tracking_ga4_id ? "bg-emerald-500" : "bg-gray-300"}` })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs font-bold text-gray-900 truncate mt-1.5",
							children: data.tracking_ga4_id || "Not Connected"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						onClick: () => setTrackingSubTab("meta"),
						className: "cursor-pointer bg-white border border-gray-100 rounded-xl p-3 hover:border-blue-300 transition-colors shadow-xs",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(FacebookIcon, {
									className: "w-3.5 h-3.5",
									fill: "#1877F2"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-600 font-semibold",
									children: "Facebook Pixel"
								})]
							}), /* @__PURE__ */ jsx("span", { className: `inline-block w-2 h-2 rounded-full ${data.tracking_meta_pixel_id ? "bg-blue-500" : "bg-gray-300"}` })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs font-bold text-gray-900 truncate mt-1.5",
							children: data.tracking_meta_pixel_id || "Not Connected"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						onClick: () => setTrackingSubTab("google"),
						className: "cursor-pointer bg-white border border-gray-100 rounded-xl p-3 hover:border-emerald-300 transition-colors shadow-xs",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(GoogleIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-600 font-semibold",
									children: "Google Ads"
								})]
							}), /* @__PURE__ */ jsx("span", { className: `inline-block w-2 h-2 rounded-full ${data.tracking_google_ads_id ? "bg-emerald-500" : "bg-gray-300"}` })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs font-bold text-gray-900 truncate mt-1.5",
							children: data.tracking_google_ads_id || "Not Connected"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						onClick: () => setTrackingSubTab("tiktok"),
						className: "cursor-pointer bg-white border border-gray-100 rounded-xl p-3 hover:border-gray-400 transition-colors shadow-xs",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(TikTokIcon, { className: "w-3.5 h-3.5 text-black" }), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-600 font-semibold",
									children: "TikTok Pixel"
								})]
							}), /* @__PURE__ */ jsx("span", { className: `inline-block w-2 h-2 rounded-full ${data.tracking_tiktok_pixel_id ? "bg-gray-800" : "bg-gray-300"}` })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs font-bold text-gray-900 truncate mt-1.5",
							children: data.tracking_tiktok_pixel_id || "Not Connected"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-6",
				children: [
					(trackingSubTab === "all" || trackingSubTab === "google") && /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between pb-3 border-b border-gray-100",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx(GoogleLogoBadge, { size: 38 }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
										className: "font-bold text-gray-900 leading-tight",
										children: "Google Marketing Suite"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-500",
										children: "Google Analytics 4 (GA4), Tag Manager & Google Ads Conversions"
									})] })]
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100",
									children: "GA4 Active"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-gradient-to-br from-emerald-50/60 via-teal-50/30 to-slate-50 border border-emerald-100 rounded-xl p-5 space-y-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "text-sm font-bold text-emerald-950",
										children: "Google Analytics 4 (GA4)"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-600",
										children: "Track visitors, product views, add to cart, and e-commerce purchases directly in GA4."
									})] }), /* @__PURE__ */ jsx("span", {
										className: "text-xs font-semibold px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200",
										children: "GA4 Standard"
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-emerald-100/70",
									children: [/* @__PURE__ */ jsxs(Field, {
										label: "Google Analytics 4 (GA4) Measurement ID",
										error: errors.tracking_ga4_id,
										children: [/* @__PURE__ */ jsx("input", {
											value: data.tracking_ga4_id,
											onChange: (e) => setData("tracking_ga4_id", e.target.value),
											className: inputClass,
											placeholder: "G-XXXXXXXXXX"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-500 mt-1",
											children: "Found in Google Analytics > Admin > Data Streams > Measurement ID"
										})]
									}), /* @__PURE__ */ jsxs(Field, {
										label: "GA4 Measurement Protocol API Secret (Optional)",
										error: errors.tracking_ga4_api_secret,
										children: [/* @__PURE__ */ jsx("input", {
											value: data.tracking_ga4_api_secret,
											onChange: (e) => setData("tracking_ga4_api_secret", e.target.value),
											className: inputClass,
											placeholder: "API Secret for server measurement"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-500 mt-1",
											children: "From GA4 Data Streams > Measurement Protocol API secrets"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-2",
								children: [
									/* @__PURE__ */ jsxs(Field, {
										label: "Google Tag Manager (GTM) Container ID",
										error: errors.tracking_gtm_id,
										children: [/* @__PURE__ */ jsx("input", {
											value: data.tracking_gtm_id,
											onChange: (e) => setData("tracking_gtm_id", e.target.value),
											className: inputClass,
											placeholder: "GTM-XXXXXXX"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-400 mt-1",
											children: "Optional container ID if you manage tags through GTM"
										})]
									}),
									/* @__PURE__ */ jsxs(Field, {
										label: "Google Ads Conversion ID (Tag ID)",
										error: errors.tracking_google_ads_id,
										children: [/* @__PURE__ */ jsx("input", {
											value: data.tracking_google_ads_id,
											onChange: (e) => setData("tracking_google_ads_id", e.target.value),
											className: inputClass,
											placeholder: "e.g. AW-123456789"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-400 mt-1",
											children: "Google Ads account conversion tracking tag ID"
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "md:col-span-2",
										children: /* @__PURE__ */ jsxs(Field, {
											label: "Google Ads Purchase Conversion Label",
											error: errors.tracking_google_ads_label,
											children: [/* @__PURE__ */ jsx("input", {
												value: data.tracking_google_ads_label,
												onChange: (e) => setData("tracking_google_ads_label", e.target.value),
												className: inputClass,
												placeholder: "e.g. AbC-D_efG-h123"
											}), /* @__PURE__ */ jsx("p", {
												className: "text-[11px] text-gray-400 mt-1",
												children: "Fires conversion event when customers complete an order"
											})]
										})
									})
								]
							})
						]
					}),
					(trackingSubTab === "all" || trackingSubTab === "meta") && /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between pb-3 border-b border-gray-100",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx(FacebookLogoBadge, { size: 38 }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
										className: "font-bold text-gray-900 leading-tight",
										children: "Facebook Pixel & Conversions API (CAPI)"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-500",
										children: "Official Meta browser pixel & server-side conversion tracking with deduplication"
									})] })]
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100",
									children: "CAPI & iOS 14.5+ Ready"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ jsxs(Field, {
									label: "Meta Pixel / Dataset ID",
									error: errors.tracking_meta_pixel_id,
									children: [/* @__PURE__ */ jsx("input", {
										value: data.tracking_meta_pixel_id,
										onChange: (e) => setData("tracking_meta_pixel_id", e.target.value),
										className: inputClass,
										placeholder: "e.g. 45654645645646"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-gray-400 mt-1",
										children: "Found in Meta Events Manager > Data Sources"
									})]
								}), /* @__PURE__ */ jsxs(Field, {
									label: "Facebook Domain Verification",
									error: errors.meta_domain_verification,
									children: [/* @__PURE__ */ jsx("input", {
										value: data.meta_domain_verification,
										onChange: (e) => setData("meta_domain_verification", e.target.value),
										className: inputClass,
										placeholder: "Verification code or <meta ... />"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-gray-400 mt-1",
										children: "From Business Settings > Brand Safety > Domains"
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-gradient-to-br from-blue-50/60 via-indigo-50/30 to-slate-50 border border-blue-100 rounded-xl p-5 space-y-4",
								children: [/* @__PURE__ */ jsxs("label", {
									className: "flex items-start gap-3 cursor-pointer",
									children: [/* @__PURE__ */ jsx("input", {
										type: "checkbox",
										checked: data.tracking_meta_capi_enabled,
										onChange: (e) => setData("tracking_meta_capi_enabled", e.target.checked),
										className: `${checkboxClass} mt-0.5`
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "text-sm font-bold text-gray-900",
										children: "Enable Meta Conversions API (Server-Side Tracking)"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-600 mt-0.5",
										children: "Sends purchase events directly from server to Meta's Graph API with customer data (hashed phone, email, IP, browser cookies). Bypasses ad-blockers and Safari/iOS tracking limits."
									})] })]
								}), /* @__PURE__ */ jsxs("div", {
									className: "space-y-3 pt-3 border-t border-blue-100/80",
									children: [
										/* @__PURE__ */ jsxs(Field, {
											label: "Conversions API Access Token",
											error: errors.tracking_meta_capi_token,
											children: [/* @__PURE__ */ jsxs("div", {
												className: "relative",
												children: [/* @__PURE__ */ jsx("input", {
													type: showCapiToken ? "text" : "password",
													value: data.tracking_meta_capi_token,
													onChange: (e) => setData("tracking_meta_capi_token", e.target.value),
													className: `${inputClass} pr-20 font-mono text-xs`,
													placeholder: "EAAGm..."
												}), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => setShowCapiToken(!showCapiToken),
													className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-gray-800 px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded",
													children: showCapiToken ? "Hide" : "Show"
												})]
											}), /* @__PURE__ */ jsx("p", {
												className: "text-[11px] text-gray-500 mt-1",
												children: "Generate in Meta Events Manager > Settings > Conversions API > \"Generate access token\"."
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-4 items-end",
											children: [/* @__PURE__ */ jsxs(Field, {
												label: "Test Event Code (Optional)",
												error: errors.tracking_meta_test_event_code,
												children: [/* @__PURE__ */ jsx("input", {
													value: data.tracking_meta_test_event_code,
													onChange: (e) => setData("tracking_meta_test_event_code", e.target.value),
													className: inputClass,
													placeholder: "e.g. TEST12345"
												}), /* @__PURE__ */ jsx("p", {
													className: "text-[11px] text-gray-500 mt-1",
													children: "From Meta Events Manager > Test Events tab. Leave blank for production."
												})]
											}), /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: handleTestCapi,
												disabled: testingCapi || !data.tracking_meta_pixel_id || !data.tracking_meta_capi_token,
												className: "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors",
												children: testingCapi ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
													className: "animate-spin h-4 w-4 text-white",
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
												}), "Testing CAPI..."] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("svg", {
													className: "w-4 h-4",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2",
													viewBox: "0 0 24 24",
													children: /* @__PURE__ */ jsx("path", {
														strokeLinecap: "round",
														strokeLinejoin: "round",
														d: "M13 10V3L4 14h7v7l9-11h-7z"
													})
												}), "Test Meta CAPI Connection"] })
											}) })]
										}),
										capiTestResult && /* @__PURE__ */ jsxs("div", {
											className: `p-3.5 rounded-xl text-xs font-medium flex items-start gap-2.5 ${capiTestResult.success ? "bg-green-100 border border-green-200 text-green-800" : "bg-red-50 border border-red-200 text-red-700"}`,
											children: [capiTestResult.success ? /* @__PURE__ */ jsx("svg", {
												className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
											}) : /* @__PURE__ */ jsxs("svg", {
												className: "w-4 h-4 text-red-600 shrink-0 mt-0.5",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												children: [/* @__PURE__ */ jsx("line", {
													x1: "18",
													y1: "6",
													x2: "6",
													y2: "18"
												}), /* @__PURE__ */ jsx("line", {
													x1: "6",
													y1: "6",
													x2: "18",
													y2: "18"
												})]
											}), /* @__PURE__ */ jsxs("div", {
												className: "flex-1",
												children: [/* @__PURE__ */ jsx("p", {
													className: "font-bold",
													children: capiTestResult.success ? "CAPI Verified Successfully" : "CAPI Test Failed"
												}), /* @__PURE__ */ jsx("p", {
													className: "mt-0.5 opacity-90",
													children: capiTestResult.message
												})]
											})]
										})
									]
								})]
							})
						]
					}),
					(trackingSubTab === "all" || trackingSubTab === "tiktok") && /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3 pb-3 border-b border-gray-100",
							children: [/* @__PURE__ */ jsx(TikTokColorBadge, { size: 38 }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								className: "font-bold text-gray-900 leading-tight",
								children: "TikTok Marketing"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-500",
								children: "Official TikTok Pixel for tracking TikTok Ads performance & conversions"
							})] })]
						}), /* @__PURE__ */ jsxs(Field, {
							label: "TikTok Pixel ID",
							error: errors.tracking_tiktok_pixel_id,
							children: [/* @__PURE__ */ jsx("input", {
								value: data.tracking_tiktok_pixel_id,
								onChange: (e) => setData("tracking_tiktok_pixel_id", e.target.value),
								className: inputClass,
								placeholder: "e.g. CXXXXXXXXXXXXXXX"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-[11px] text-gray-400 mt-1",
								children: "Found in TikTok Ads Manager > Assets > Events"
							})]
						})]
					}),
					(trackingSubTab === "all" || trackingSubTab === "custom") && /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "pb-3 border-b border-gray-100",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-bold text-gray-900 leading-tight",
									children: "Custom Tracking & Header/Body Scripts"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-500",
									children: "Inject custom HTML or JavaScript snippets (Pinterest, Snapchat, Microsoft Clarity, Hotjar, etc.)"
								})]
							}),
							/* @__PURE__ */ jsxs(Field, {
								label: "Custom Header Scripts (Injected inside <head>)",
								error: errors.custom_header_scripts,
								children: [/* @__PURE__ */ jsx("textarea", {
									value: data.custom_header_scripts,
									onChange: (e) => setData("custom_header_scripts", e.target.value),
									rows: 4,
									className: `${inputClass} font-mono text-xs`,
									placeholder: "<!-- Custom <script> or <meta> tags here -->"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-400 mt-1",
									children: "Injected into all pages right before the closing </head> tag"
								})]
							}),
							/* @__PURE__ */ jsxs(Field, {
								label: "Custom Body Scripts (Injected right after <body>)",
								error: errors.custom_body_scripts,
								children: [/* @__PURE__ */ jsx("textarea", {
									value: data.custom_body_scripts,
									onChange: (e) => setData("custom_body_scripts", e.target.value),
									rows: 4,
									className: `${inputClass} font-mono text-xs`,
									placeholder: "<!-- Custom <body> noscript or tracking tags here -->"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-gray-400 mt-1",
									children: "Injected right after the opening <body> tag on all pages"
								})]
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-4 pt-2",
						children: /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: processing,
							className: "px-8 py-3.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold rounded-xl shadow-sm transition-colors text-sm",
							children: processing ? "Saving Changes..." : "Save Tracking Settings"
						})
					})
				]
			})
		]
	})] });
}
//#endregion
export { Tracking as default };
