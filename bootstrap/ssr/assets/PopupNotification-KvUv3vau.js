import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useRef, useState } from "react";
//#region resources/js/Pages/Admin/Marketing/PopupNotification.jsx
function PopupNotification({ settings }) {
	const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
		popup_enabled: settings.popup_enabled || false,
		popup_title: settings.popup_title || "",
		popup_text: settings.popup_text || "",
		popup_link: settings.popup_link || "",
		popup_btn_label: settings.popup_btn_label || "Shop Now",
		popup_delay_seconds: settings.popup_delay_seconds ?? 3,
		popup_frequency: settings.popup_frequency || "once_per_session",
		popup_image_file: null,
		remove_image: false
	});
	const [imagePreview, setImagePreview] = useState(settings.popup_image || "");
	const [previewDevice, setPreviewDevice] = useState("desktop");
	const [simulatedOpen, setSimulatedOpen] = useState(true);
	const fileInputRef = useRef(null);
	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setData("popup_image_file", file);
			setData("remove_image", false);
			const reader = new FileReader();
			reader.onload = (ev) => setImagePreview(ev.target.result);
			reader.readAsDataURL(file);
		}
	};
	const handleRemoveImage = () => {
		setData("popup_image_file", null);
		setData("remove_image", true);
		setImagePreview("");
		if (fileInputRef.current) fileInputRef.current.value = "";
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		post("/admin/popup-notification", {
			forceFormData: true,
			preserveScroll: true
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Popup Notification & Notices — Marketing" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-6 max-w-7xl mx-auto pb-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-bold text-gray-900",
					children: "Popup Notification & Notices"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-gray-500 mt-0.5",
					children: "Display engaging promotional popups, announcements, or notices to store visitors with customizable timer delays."
				})] }), recentlySuccessful && /* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200",
					children: [/* @__PURE__ */ jsx("svg", {
						className: "w-4 h-4",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2.5",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M5 13l4 4L19 7"
						})
					}), "Changes Saved Successfully!"]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-7 space-y-5",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
										className: "text-sm font-bold text-gray-900",
										children: "Enable Popup Notification"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-500 mt-0.5",
										children: "Toggle whether visitors see this popup on the storefront"
									})] }), /* @__PURE__ */ jsxs("label", {
										className: "relative inline-flex items-center cursor-pointer",
										children: [/* @__PURE__ */ jsx("input", {
											type: "checkbox",
											checked: data.popup_enabled,
											onChange: (e) => setData("popup_enabled", e.target.checked),
											className: "sr-only peer"
										}), /* @__PURE__ */ jsx("div", { className: "w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500" })]
									})]
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "text-sm font-bold text-gray-900 flex items-center gap-2",
									children: [/* @__PURE__ */ jsxs("svg", {
										className: "w-4 h-4 text-orange-500",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										strokeWidth: "2",
										children: [/* @__PURE__ */ jsx("circle", {
											cx: "12",
											cy: "12",
											r: "10"
										}), /* @__PURE__ */ jsx("polyline", { points: "12 6 12 12 16 14" })]
									}), "Display Timing & Frequency"]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("label", {
											className: "block text-xs font-semibold text-gray-700 mb-1.5",
											children: "Popup Delay Timer (Seconds)"
										}),
										/* @__PURE__ */ jsxs("select", {
											value: data.popup_delay_seconds,
											onChange: (e) => setData("popup_delay_seconds", parseInt(e.target.value, 10)),
											className: "w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300 font-medium",
											children: [
												/* @__PURE__ */ jsx("option", {
													value: "0",
													children: "Immediately on page load (0s)"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "2",
													children: "After 2 Seconds"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "3",
													children: "After 3 Seconds (Recommended)"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "5",
													children: "After 5 Seconds"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "10",
													children: "After 10 Seconds"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "15",
													children: "After 15 Seconds"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "30",
													children: "After 30 Seconds"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "60",
													children: "After 1 Minute (60s)"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "120",
													children: "After 2 Minutes (120s)"
												})
											]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-400 mt-1",
											children: "Visitors will see the popup after browsing for this duration."
										})
									] }), /* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("label", {
											className: "block text-xs font-semibold text-gray-700 mb-1.5",
											children: "Display Frequency"
										}),
										/* @__PURE__ */ jsxs("select", {
											value: data.popup_frequency,
											onChange: (e) => setData("popup_frequency", e.target.value),
											className: "w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300 font-medium",
											children: [
												/* @__PURE__ */ jsx("option", {
													value: "once_per_session",
													children: "Once per browser session (Recommended)"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "every_24h",
													children: "Once every 24 hours"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "always",
													children: "Always show on every page visit"
												})
											]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-gray-400 mt-1",
											children: "Prevents annoying repeat popups if visitor already closed it."
										})
									] })]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
								children: [
									/* @__PURE__ */ jsxs("h2", {
										className: "text-sm font-bold text-gray-900 flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-4 h-4 text-orange-500",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											strokeWidth: "2",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
											})
										}), "Popup Content & Notice"]
									}),
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-700 mb-1.5",
										children: "Headline / Notice Title (Optional)"
									}), /* @__PURE__ */ jsx("input", {
										type: "text",
										value: data.popup_title,
										onChange: (e) => setData("popup_title", e.target.value),
										placeholder: "e.g. 🎉 Special Weekend Offer! or জরুরি নোটিশ",
										className: "w-full text-xs border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-300"
									})] }),
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-700 mb-1.5",
										children: "Message / Description Body (Optional)"
									}), /* @__PURE__ */ jsx("textarea", {
										rows: 4,
										value: data.popup_text,
										onChange: (e) => setData("popup_text", e.target.value),
										placeholder: "Enter detailed notice, coupon discount details, or promotional message...",
										className: "w-full text-xs border border-gray-200 rounded-xl p-3.5 focus:outline-none focus:ring-2 focus:ring-orange-300"
									})] })
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
								children: [
									/* @__PURE__ */ jsxs("h2", {
										className: "text-sm font-bold text-gray-900 flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-4 h-4 text-orange-500",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											strokeWidth: "2",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
											})
										}), "Popup Banner Image (Optional)"]
									}),
									imagePreview ? /* @__PURE__ */ jsxs("div", {
										className: "relative rounded-xl border border-gray-200 overflow-hidden bg-gray-50 max-h-56 flex items-center justify-center p-2",
										children: [/* @__PURE__ */ jsx("img", {
											src: imagePreview,
											alt: "Popup Preview",
											className: "max-h-52 object-contain rounded-lg shadow-sm"
										}), /* @__PURE__ */ jsxs("button", {
											type: "button",
											onClick: handleRemoveImage,
											className: "absolute top-3 right-3 px-2.5 py-1 bg-red-600/90 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-md flex items-center gap-1 transition-colors",
											children: [/* @__PURE__ */ jsx("svg", {
												className: "w-3.5 h-3.5",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2.5",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
												})
											}), "Remove Image"]
										})]
									}) : /* @__PURE__ */ jsxs("div", {
										onClick: () => fileInputRef.current?.click(),
										className: "border-2 border-dashed border-gray-200 hover:border-orange-400 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-gray-50/50",
										children: [
											/* @__PURE__ */ jsx("svg", {
												className: "w-8 h-8 text-gray-400 mx-auto mb-2",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "1.5",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
												})
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-xs font-semibold text-gray-700",
												children: "Click to upload popup banner image"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-[11px] text-gray-400 mt-0.5",
												children: "PNG, JPG, WEBP up to 4MB (Recommended size: 600x400px)"
											})
										]
									}),
									/* @__PURE__ */ jsx("input", {
										type: "file",
										ref: fileInputRef,
										onChange: handleImageChange,
										accept: "image/*",
										className: "hidden"
									}),
									errors.popup_image_file && /* @__PURE__ */ jsx("p", {
										className: "text-xs text-red-500",
										children: errors.popup_image_file
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "text-sm font-bold text-gray-900 flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-4 h-4 text-orange-500",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										strokeWidth: "2",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
										})
									}), "Action Button & Link (Optional)"]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-700 mb-1.5",
										children: "Button Label"
									}), /* @__PURE__ */ jsx("input", {
										type: "text",
										value: data.popup_btn_label,
										onChange: (e) => setData("popup_btn_label", e.target.value),
										placeholder: "e.g. Shop Now / অফারটি নিন",
										className: "w-full text-xs border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-300"
									})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-700 mb-1.5",
										children: "Button Link / URL"
									}), /* @__PURE__ */ jsx("input", {
										type: "text",
										value: data.popup_link,
										onChange: (e) => setData("popup_link", e.target.value),
										placeholder: "e.g. /shop or https://...",
										className: "w-full text-xs border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-300"
									})] })]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex items-center justify-end gap-3 pt-2",
								children: /* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: processing,
									className: "px-6 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-colors shadow-sm shadow-orange-200 flex items-center gap-2",
									children: processing ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
										className: "animate-spin w-4 h-4",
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
									}), "Saving Settings…"] }) : "Save Popup Settings"
								})
							})
						]
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "lg:col-span-5 space-y-4",
					children: /* @__PURE__ */ jsxs("div", {
						className: "sticky top-20 space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5",
									children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }), "Live Visitor Preview"]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-1 bg-gray-100 p-1 rounded-xl",
									children: [/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setPreviewDevice("desktop"),
										className: `px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${previewDevice === "desktop" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-800"}`,
										children: "Desktop"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setPreviewDevice("mobile"),
										className: `px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${previewDevice === "mobile" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-800"}`,
										children: "Mobile"
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-slate-900/90 rounded-2xl p-4 sm:p-6 min-h-[480px] flex items-center justify-center relative overflow-hidden shadow-inner border border-slate-800",
								children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/40 backdrop-blur-sm" }), simulatedOpen ? /* @__PURE__ */ jsxs("div", {
									className: `relative z-10 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transition-all ${previewDevice === "mobile" ? "max-w-[290px] w-full" : "max-w-[380px] w-full"}`,
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => setSimulatedOpen(false),
											className: "absolute top-2.5 right-2.5 z-20 w-7 h-7 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors text-xs font-bold backdrop-blur-xs",
											title: "Close (Simulate visitor dismiss)",
											children: "✕"
										}),
										imagePreview && /* @__PURE__ */ jsx("div", {
											className: "w-full bg-gray-100 max-h-48 overflow-hidden flex items-center justify-center",
											children: /* @__PURE__ */ jsx("img", {
												src: imagePreview,
												alt: "Popup Preview",
												className: "w-full h-auto object-cover max-h-48"
											})
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "p-5 text-center space-y-2.5",
											children: [
												data.popup_title ? /* @__PURE__ */ jsx("h3", {
													className: "text-base font-bold text-gray-900 leading-snug",
													children: data.popup_title
												}) : !imagePreview && /* @__PURE__ */ jsx("h3", {
													className: "text-base font-bold text-gray-900",
													children: "Special Announcement"
												}),
												data.popup_text && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-gray-600 leading-relaxed whitespace-pre-line",
													children: data.popup_text
												}),
												data.popup_btn_label && /* @__PURE__ */ jsx("div", {
													className: "pt-2",
													children: /* @__PURE__ */ jsx("a", {
														href: data.popup_link || "#",
														onClick: (e) => e.preventDefault(),
														className: "inline-block w-full py-2.5 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md transition-colors",
														children: data.popup_btn_label
													})
												}),
												/* @__PURE__ */ jsxs("p", {
													className: "text-[10px] text-gray-400 pt-1",
													children: [
														"(Appears ",
														data.popup_delay_seconds === 0 ? "immediately" : `after ${data.popup_delay_seconds} seconds`,
														")"
													]
												})
											]
										})
									]
								}) : /* @__PURE__ */ jsxs("div", {
									className: "relative z-10 text-center space-y-3",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs text-slate-400",
										children: "Popup dismissed by visitor."
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setSimulatedOpen(true),
										className: "px-4 py-2 bg-orange-500 text-white text-xs font-bold rounded-xl shadow-sm hover:bg-orange-600 transition-colors",
										children: "Re-open Preview"
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-800 space-y-1",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "font-bold flex items-center gap-1.5 text-amber-900",
									children: [/* @__PURE__ */ jsxs("svg", {
										className: "w-4 h-4 text-amber-700",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										strokeWidth: "2",
										children: [
											/* @__PURE__ */ jsx("circle", {
												cx: "12",
												cy: "12",
												r: "10"
											}),
											/* @__PURE__ */ jsx("line", {
												x1: "12",
												y1: "16",
												x2: "12",
												y2: "12"
											}),
											/* @__PURE__ */ jsx("line", {
												x1: "12",
												y1: "8",
												x2: "12.01",
												y2: "8"
											})
										]
									}), "How it works for visitors:"]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-amber-800 leading-relaxed",
									children: [
										"When enabled, any visitor who arrives at your website will browse for ",
										data.popup_delay_seconds,
										" seconds before this popup smoothly fades in. They can easily click the ",
										/* @__PURE__ */ jsx("strong", { children: "(X)" }),
										" cross button or background to dismiss it."
									]
								})]
							})
						]
					})
				})]
			})]
		})
	})] });
}
//#endregion
export { PopupNotification as default };
