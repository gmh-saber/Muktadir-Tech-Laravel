import { a as money$1, i as isCdnCorsImage, o as optimizeDescriptionHtml, r as imageUrl, t as accessibleColors } from "./utils-B7t-WX31.js";
import { a as trackViewItem, n as trackAddToCart, r as trackInitiateCheckout, t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { t as ProductCard } from "./ProductCard-4A66QWB9.js";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from "react";
//#region resources/js/Components/Storefront/CodOrderModal.jsx
function getCsrf() {
	return document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content") ?? "";
}
async function postJson(url, data) {
	const res = await fetch(url, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Accept": "application/json",
			"X-CSRF-TOKEN": getCsrf()
		},
		body: JSON.stringify(data)
	});
	const json = await res.json();
	if (!res.ok) throw json;
	return json;
}
function money(v, sym = "৳") {
	return `${sym}${Number(v || 0).toLocaleString("en-BD")}`;
}
function cls(...a) {
	return a.filter(Boolean).join(" ");
}
var I = ({ d, className = "w-5 h-5" }) => /* @__PURE__ */ jsx("svg", {
	className,
	fill: "none",
	viewBox: "0 0 24 24",
	stroke: "currentColor",
	strokeWidth: "2",
	children: /* @__PURE__ */ jsx("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d
	})
});
var ICON = {
	user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
	phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
	map: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
	tag: "M7 7h.01M7 3h5a1.99 1.99 0 011.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 10V5a2 2 0 012-2z",
	check: "M5 13l4 4L19 7",
	close: "M6 18L18 6M6 6l12 12",
	shield: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
	truck: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
	box: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
	cod: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
	note: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
};
function Field({ icon, label, error, children }) {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("label", {
			className: "block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider",
			children: label
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative",
			children: [/* @__PURE__ */ jsx("span", {
				className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none",
				children: /* @__PURE__ */ jsx(I, {
					d: icon,
					className: "w-4 h-4"
				})
			}), children]
		}),
		error && /* @__PURE__ */ jsxs("p", {
			className: "mt-1 text-xs text-red-500 flex items-center gap-1",
			children: [/* @__PURE__ */ jsx(I, {
				d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
				className: "w-3 h-3 shrink-0"
			}), error]
		})
	] });
}
function CodOrderModal({ open, onClose, product, qty = 1, variant = null, unitPrice = null, imageUrl: imgFn }) {
	const { app } = usePage().props;
	const sym = app.settings?.currency_symbol || "৳";
	const s = app.settings || {};
	const [quantity, setQuantity] = useState(qty || 1);
	const [zone, setZone] = useState("inside_dhaka");
	const [couponInput, setCouponInput] = useState("");
	const [couponApplied, setCouponApplied] = useState(null);
	const [couponLoading, setCouponLoading] = useState(false);
	const [couponError, setCouponError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(null);
	const [globalError, setGlobalError] = useState("");
	const [fields, setFields] = useState({
		customer_name: "",
		customer_phone: "",
		shipping_address: "",
		delivery_note: ""
	});
	const [errors, setErrors] = useState({});
	const firstInputRef = useRef(null);
	const isDeliveryNoteEnabled = s.checkout_delivery_note_enabled !== false && s.checkout_delivery_note_enabled !== "0";
	const deliveryNoteLabel = s.checkout_delivery_note_label || "ডেলিভারি সংক্রান্ত বিশেষ নোট (ঐচ্ছিক)";
	const basePrice = parseFloat(product?.sale_price || product?.regular_price || 0);
	const price = unitPrice !== null && unitPrice !== void 0 ? parseFloat(unitPrice) : basePrice;
	const subtotal = price * quantity;
	const isFreeShipping = Boolean(product?.is_free_shipping);
	const shipping = isFreeShipping ? 0 : zone === "inside_dhaka" ? s.ship_inside || 60 : s.ship_outside || 120;
	const discount = couponApplied?.discount || 0;
	const total = Math.max(0, subtotal - discount) + shipping;
	useEffect(() => {
		if (open) setQuantity(qty || 1);
	}, [open, qty]);
	const { auth } = usePage().props;
	useEffect(() => {
		if (open) {
			if (auth?.user) setFields((f) => ({
				...f,
				customer_name: auth.user.name || f.customer_name
			}));
			if (product) trackInitiateCheckout([{
				id: product.id,
				name: product.name,
				price,
				quantity,
				variant: variant || void 0
			}], price * quantity);
		}
	}, [open]);
	useEffect(() => {
		if (open) {
			document.body.style.overflow = "hidden";
			document.documentElement.style.overflow = "hidden";
			document.body.style.touchAction = "none";
		} else {
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			document.body.style.touchAction = "";
		}
		return () => {
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			document.body.style.touchAction = "";
		};
	}, [open]);
	useEffect(() => {
		const handler = (e) => {
			if (e.key === "Escape") handleClose();
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, []);
	const handleClose = () => {
		if (submitting) return;
		onClose();
		setTimeout(() => {
			setSuccess(null);
			setErrors({});
			setGlobalError("");
			setCouponApplied(null);
			setCouponInput("");
			setCouponError("");
			setFields({
				customer_name: "",
				customer_phone: "",
				shipping_address: "",
				delivery_note: ""
			});
		}, 300);
	};
	const applyCoupon = async () => {
		if (!couponInput.trim()) return;
		setCouponLoading(true);
		setCouponError("");
		try {
			setCouponApplied({
				code: couponInput.trim(),
				discount: 0
			});
			setCouponError("কুপন কোড সংরক্ষিত হয়েছে। অর্ডার সাবমিটের সময় যাচাই হবে।");
		} finally {
			setCouponLoading(false);
		}
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		setErrors({});
		setGlobalError("");
		try {
			const data = await postJson("/quick-order", {
				product_id: product.id,
				qty: quantity,
				variant: variant || null,
				customer_name: fields.customer_name,
				customer_phone: fields.customer_phone,
				shipping_address: fields.shipping_address,
				shipping_zone: zone,
				delivery_note: fields.delivery_note || "",
				coupon_code: couponApplied?.code || ""
			});
			if (data.success && data.redirect) {
				onClose();
				router.visit(data.redirect);
				return;
			}
			if (data.success) setSuccess({
				order_number: data.order_number,
				total: data.total,
				redirect: data.redirect
			});
		} catch (err) {
			if (err?.errors) {
				setErrors(err.errors);
				if (err.errors.form) setGlobalError(err.errors.form);
				if (err.errors.coupon_code) {
					setCouponError(err.errors.coupon_code);
					setCouponApplied(null);
				}
			} else setGlobalError("কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।");
		} finally {
			setSubmitting(false);
		}
	};
	const img = (() => {
		const p = product?.images?.find((i) => i.is_primary)?.path || product?.images?.[0]?.path;
		return imgFn ? imgFn(p, product?.name) : p ? `/storage/${p}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(product?.name || "P")}&background=f15a24&color=fff`;
	})();
	if (!open && !success) return null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: cls("fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-300", open ? "opacity-100" : "opacity-0 pointer-events-none"),
		onClick: handleClose
	}), /* @__PURE__ */ jsx("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Quick COD Order",
		className: cls("fixed z-[101] bg-white shadow-2xl transition-all duration-300 ease-out flex flex-col overscroll-contain touch-pan-y", "bottom-0 left-0 right-0 rounded-t-3xl max-h-[92vh] max-h-[92dvh] pb-[env(safe-area-inset-bottom,0px)]", "sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg sm:rounded-3xl sm:max-h-[90vh] sm:max-h-[90dvh]", open ? "translate-y-0 sm:scale-100 sm:opacity-100" : "translate-y-full sm:translate-y-0 sm:scale-95 sm:opacity-0 pointer-events-none"),
		children: success ? /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col items-center justify-center text-center p-8 gap-4 flex-1",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-2 animate-bounce",
					children: /* @__PURE__ */ jsx(I, {
						d: ICON.check,
						className: "w-10 h-10 text-green-600"
					})
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-extrabold text-gray-900",
					children: "অর্ডার সফল!"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-500 text-sm",
					children: "আপনার অর্ডার নম্বর:"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "px-6 py-3 bg-green-50 border border-green-200 rounded-2xl",
					children: /* @__PURE__ */ jsx("p", {
						className: "text-2xl font-extrabold text-green-700 tracking-wider",
						children: success.order_number
					})
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-gray-500 text-sm",
					children: ["মোট পরিমাণ: ", /* @__PURE__ */ jsx("strong", {
						className: "text-gray-900",
						children: money(success.total, sym)
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-xs text-gray-400",
					children: "আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 mt-2 w-full",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: handleClose,
						className: "flex-1 h-12 rounded-2xl border-2 border-gray-200 font-bold text-gray-600 hover:border-gray-300 transition-colors",
						children: "বন্ধ করুন"
					}), /* @__PURE__ */ jsx("a", {
						href: success.redirect,
						className: "flex-1 h-12 rounded-2xl bg-green-600 text-white font-bold flex items-center justify-center hover:bg-green-700 transition-colors",
						children: "অর্ডার দেখুন"
					})]
				})
			]
		}) : /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3 p-4 sm:p-5 border-b border-gray-100 shrink-0",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex-1 min-w-0",
					children: /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("div", {
							className: "w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ jsx(I, {
								d: ICON.cod,
								className: "w-4 h-4 text-white"
							})
						}), /* @__PURE__ */ jsx("h2", {
							className: "text-base font-extrabold text-gray-900 leading-tight",
							children: "ক্যাশ অন ডেলিভারিতে অর্ডার করুন"
						})]
					})
				}), /* @__PURE__ */ jsx("button", {
					onClick: handleClose,
					className: "w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ jsx(I, {
						d: ICON.close,
						className: "w-4 h-4 text-gray-600"
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-gray-50/90 border-b border-gray-100 shrink-0",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 min-w-0 flex-1",
					children: [/* @__PURE__ */ jsx("div", {
						className: "w-12 h-12 rounded-xl overflow-hidden border border-gray-200 shrink-0 bg-white shadow-2xs",
						children: /* @__PURE__ */ jsx("img", {
							src: img,
							alt: product?.name,
							className: "w-full h-full object-cover"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm font-bold text-gray-900 line-clamp-1",
							children: product?.name
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 mt-0.5",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs font-extrabold text-green-700",
								children: money(price, sym)
							}), variant && /* @__PURE__ */ jsx("span", {
								className: "text-[11px] text-gray-500 bg-gray-200/70 px-1.5 py-0.5 rounded-md truncate max-w-[120px]",
								children: variant
							})]
						})]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-2xs shrink-0",
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setQuantity((q) => Math.max(1, q - 1)),
							disabled: quantity <= 1,
							className: "w-7 h-7 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-gray-50 flex items-center justify-center text-gray-700 font-bold text-base transition-colors",
							"aria-label": "Decrease quantity",
							title: "পরিমাণ কমান",
							children: "−"
						}),
						/* @__PURE__ */ jsx("input", {
							type: "number",
							min: "1",
							max: product?.stock_quantity > 0 ? product.stock_quantity : 99,
							value: quantity,
							onChange: (e) => {
								const val = parseInt(e.target.value, 10);
								if (!isNaN(val) && val >= 1) setQuantity(Math.min(val, product?.stock_quantity > 0 ? product.stock_quantity : 99));
								else if (e.target.value === "") setQuantity(1);
							},
							className: "w-8 h-7 text-center font-bold text-sm text-gray-900 border-none outline-none p-0 bg-transparent"
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setQuantity((q) => product?.stock_quantity > 0 ? Math.min(product.stock_quantity, q + 1) : q + 1),
							className: "w-7 h-7 rounded-lg bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-700 font-bold text-base transition-colors",
							"aria-label": "Increase quantity",
							title: "পরিমাণ বাড়ান",
							children: "+"
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("form", {
				id: "cod-form",
				onSubmit: handleSubmit,
				className: "flex-1 overflow-y-auto overscroll-contain",
				children: /* @__PURE__ */ jsxs("div", {
					className: "p-4 sm:p-5 space-y-4",
					children: [
						globalError && /* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm",
							children: [/* @__PURE__ */ jsx(I, {
								d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
								className: "w-4 h-4 mt-0.5 shrink-0"
							}), globalError]
						}),
						/* @__PURE__ */ jsx(Field, {
							icon: ICON.user,
							label: "আপনার নাম *",
							error: errors.customer_name,
							children: /* @__PURE__ */ jsx("input", {
								ref: firstInputRef,
								type: "text",
								value: fields.customer_name,
								onChange: (e) => setFields((f) => ({
									...f,
									customer_name: e.target.value
								})),
								placeholder: "আপনার সম্পূর্ণ নাম লিখুন",
								required: true,
								className: "w-full pl-10 pr-4 h-12 rounded-2xl border border-gray-200 text-[16px] sm:text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							icon: ICON.phone,
							label: "মোবাইল নম্বর *",
							error: errors.customer_phone,
							children: /* @__PURE__ */ jsx("input", {
								type: "tel",
								value: fields.customer_phone,
								onChange: (e) => setFields((f) => ({
									...f,
									customer_phone: e.target.value
								})),
								placeholder: "01XXXXXXXXX",
								required: true,
								inputMode: "numeric",
								className: "w-full pl-10 pr-4 h-12 rounded-2xl border border-gray-200 text-[16px] sm:text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
							})
						}),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between mb-2",
							children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-bold text-gray-500 uppercase tracking-wider",
								children: "ডেলিভারি এলাকা *"
							}), isFreeShipping && /* @__PURE__ */ jsx("span", {
								className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200",
								children: "ফ্রি হোম ডেলিভারি"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-2 gap-2",
							children: [{
								id: "inside_dhaka",
								label: s.ship_inside_label || "ঢাকার ভেতরে",
								charge: s.ship_inside || 60
							}, {
								id: "outside_dhaka",
								label: s.ship_outside_label || "ঢাকার বাইরে",
								charge: s.ship_outside || 120
							}].map((z) => /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => setZone(z.id),
								className: cls("flex flex-col items-center p-3 rounded-2xl border-2 transition-all text-center", zone === z.id ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"),
								children: [
									/* @__PURE__ */ jsx(I, {
										d: ICON.truck,
										className: cls("w-5 h-5 mb-1", zone === z.id ? "text-green-600" : "text-gray-400")
									}),
									/* @__PURE__ */ jsx("span", {
										className: cls("text-sm font-bold", zone === z.id ? "text-green-700" : "text-gray-700"),
										children: z.label
									}),
									/* @__PURE__ */ jsx("span", {
										className: cls("text-xs mt-0.5 font-medium", zone === z.id ? "text-green-600" : "text-gray-400"),
										children: isFreeShipping ? "শিপিং — ফ্রি (৳০)" : `শিপিং — ${money(z.charge, sym)}`
									})
								]
							}, z.id))
						})] }),
						/* @__PURE__ */ jsx(Field, {
							icon: ICON.map,
							label: "সম্পূর্ণ ঠিকানা *",
							error: errors.shipping_address,
							children: /* @__PURE__ */ jsx("textarea", {
								value: fields.shipping_address,
								onChange: (e) => setFields((f) => ({
									...f,
									shipping_address: e.target.value
								})),
								placeholder: "বাড়ি নং, রোড, এলাকা, জেলা...",
								required: true,
								rows: 2,
								className: "w-full pl-10 pr-4 pt-3 pb-3 rounded-2xl border border-gray-200 text-[16px] sm:text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all resize-none"
							})
						}),
						isDeliveryNoteEnabled && /* @__PURE__ */ jsx(Field, {
							icon: ICON.note,
							label: deliveryNoteLabel,
							error: errors.delivery_note,
							children: /* @__PURE__ */ jsx("textarea", {
								value: fields.delivery_note,
								onChange: (e) => setFields((f) => ({
									...f,
									delivery_note: e.target.value
								})),
								placeholder: "যেমন: বিকাল ৫টার পর ডেলিভারি দিন বা দারোয়ানের কাছে রাখুন...",
								rows: 2,
								className: "w-full pl-10 pr-4 pt-3 pb-3 rounded-2xl border border-gray-200 text-[16px] sm:text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all resize-none"
							})
						}),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider",
								children: "কুপন কোড (ঐচ্ছিক)"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ jsx("span", {
										className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400",
										children: /* @__PURE__ */ jsx(I, {
											d: ICON.tag,
											className: "w-4 h-4"
										})
									}), /* @__PURE__ */ jsx("input", {
										type: "text",
										value: couponInput,
										onChange: (e) => {
											setCouponInput(e.target.value.toUpperCase());
											setCouponError("");
											setCouponApplied(null);
										},
										placeholder: "কোড লিখুন",
										className: "w-full pl-10 pr-4 h-11 rounded-2xl border border-gray-200 text-[16px] sm:text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all uppercase"
									})]
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: applyCoupon,
									disabled: couponLoading || !couponInput.trim(),
									className: "px-4 h-11 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 font-bold text-sm text-gray-700 rounded-2xl transition-colors shrink-0",
									children: couponLoading ? "..." : "Apply"
								})]
							}),
							couponError && /* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-xs text-amber-600 flex items-center gap-1",
								children: [
									/* @__PURE__ */ jsx(I, {
										d: ICON.tag,
										className: "w-3 h-3"
									}),
									" ",
									couponError
								]
							}),
							couponApplied && !couponError && /* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-xs text-green-600 flex items-center gap-1",
								children: [/* @__PURE__ */ jsx(I, {
									d: ICON.check,
									className: "w-3 h-3"
								}), " কুপন কোড যোগ করা হয়েছে!"]
							})
						] }),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-gray-50 rounded-2xl p-4 space-y-2.5 border border-gray-100",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-xs font-bold text-gray-500 uppercase tracking-wider mb-3",
									children: "অর্ডার সারাংশ"
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-sm text-gray-600",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsx(I, {
												d: ICON.box,
												className: "w-3.5 h-3.5"
											}),
											" পণ্যমূল্য × ",
											quantity
										]
									}), /* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: money(subtotal, sym)
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-sm text-gray-600 items-center",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsx(I, {
											d: ICON.truck,
											className: "w-3.5 h-3.5"
										}), " শিপিং চার্জ"]
									}), isFreeShipping ? /* @__PURE__ */ jsx("span", {
										className: "font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 text-xs",
										children: "৳০ (ফ্রি ডেলিভারি)"
									}) : /* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900",
										children: money(shipping, sym)
									})]
								}),
								discount > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-sm text-green-600",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsx(I, {
											d: ICON.tag,
											className: "w-3.5 h-3.5"
										}), " ছাড়"]
									}), /* @__PURE__ */ jsxs("span", {
										className: "font-bold",
										children: ["-", money(discount, sym)]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "border-t border-gray-200 pt-2.5 flex justify-between items-center",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-extrabold text-gray-900",
										children: "মোট"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-xl font-extrabold text-gray-900",
										children: money(total, sym)
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "p-4 sm:p-5 border-t border-gray-100 shrink-0 bg-white rounded-b-3xl",
				children: [/* @__PURE__ */ jsx("button", {
					type: "submit",
					form: "cod-form",
					disabled: submitting,
					className: cls("w-full h-14 rounded-2xl font-extrabold text-white text-base flex items-center justify-center gap-3 transition-all shadow-lg", submitting ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 active:scale-[0.98] shadow-green-500/30"),
					children: submitting ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
						className: "w-5 h-5 animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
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
					}), "অর্ডার প্রক্রিয়া হচ্ছে..."] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
						/* @__PURE__ */ jsx(I, {
							d: ICON.shield,
							className: "w-5 h-5"
						}),
						"অর্ডার নিশ্চিত করুন — ",
						money(total, sym)
					] })
				}), /* @__PURE__ */ jsx("p", {
					className: "text-center text-[10px] text-gray-400 mt-2",
					children: "ডেলিভারির পর পেমেন্ট • ১০০% নিরাপদ • ফ্রড সুরক্ষিত"
				})]
			})
		] })
	})] });
}
//#endregion
//#region resources/js/Pages/Storefront/Product.jsx
function ProductPage({ product, related, sizes, colors, weights, variantGroups = [], features, reviews, canReview, auth }) {
	const { app } = usePage().props;
	const settings = app?.settings || {};
	const isCodEnabled = settings.product_page_cod_enabled !== false && settings.pay_cod_enabled !== false;
	const codText = settings.product_page_cod_text || "ক্যাশ অন ডেলিভারিতে অর্ডার করুন";
	const codBgColor = settings.product_page_cod_bg_color || "#16a34a";
	const codTextColor = settings.product_page_cod_text_color || "#ffffff";
	const isWhatsappEnabled = settings.product_page_whatsapp_enabled !== false;
	const whatsappText = settings.product_page_whatsapp_text || "WhatsApp Order";
	const whatsappNumber = settings.product_page_whatsapp_number || settings.whatsapp_number || settings.contact_phone || "";
	const whatsappBgColor = settings.product_page_whatsapp_bg_color || "#25D366";
	const whatsappTextColor = settings.product_page_whatsapp_text_color || "#ffffff";
	const isCallEnabled = settings.product_page_call_enabled !== false;
	const callText = settings.product_page_call_text || "Call For Order";
	const callNumber = settings.product_page_call_number || settings.call_number || settings.contact_phone || "";
	const callBgColor = settings.product_page_call_bg_color || "#294294";
	const callTextColor = settings.product_page_call_text_color || "#ffffff";
	const addCartText = settings.product_page_add_cart_text || "ADD TO CART";
	const rawAddCartBg = settings.product_page_add_cart_bg_color;
	const addCartBgColor = rawAddCartBg && rawAddCartBg !== "#f15a24" ? rawAddCartBg : "var(--brand-primary, #f15a24)";
	const addCartTextColor = settings.product_page_add_cart_text_color || "#ffffff";
	const buyText = settings.product_page_buy_text || "ORDER NOW";
	const buyBgColor = settings.product_page_buy_bg_color || "#0b1c21";
	const buyTextColor = settings.product_page_buy_text_color || "#ffffff";
	const [activeImage, setActiveImage] = useState(product.images?.[0]?.path);
	const [activeTab, setActiveTab] = useState("desc");
	const [selectedVariants, setSelectedVariants] = useState(() => {
		const init = {};
		if (variantGroups && variantGroups.length > 0) variantGroups.forEach((grp) => {
			if (grp.options && grp.options.length > 0) init[grp.name] = grp.options[0].value;
		});
		else {
			if (colors?.length > 0) init["Color"] = colors[0].value;
			if (sizes?.length > 0) init["Size"] = sizes[0].value;
			if (weights?.length > 0) init["Weight"] = weights[0].value;
		}
		return init;
	});
	const [qty, setQty] = useState(1);
	const [imageError, setImageError] = useState(false);
	const [showQuickOrder, setShowQuickOrder] = useState(false);
	const getVariantString = () => {
		if (variantGroups && variantGroups.length > 0) return Object.entries(selectedVariants).filter(([_, v]) => Boolean(v)).map(([k, v]) => `${k}: ${v}`).join(", ");
		const parts = [];
		if (selectedVariants["Color"]) parts.push(`Color: ${selectedVariants["Color"]}`);
		if (selectedVariants["Size"]) parts.push(`Size: ${selectedVariants["Size"]}`);
		if (selectedVariants["Weight"]) parts.push(`Weight: ${selectedVariants["Weight"]}`);
		return parts.join(", ");
	};
	useForm({
		customer_name: auth?.user?.name || "",
		customer_phone: auth?.user?.phone || "",
		shipping_address: auth?.user?.address || "",
		city: "Dhaka",
		shipping_zone: "inside_dhaka",
		payment_method: "cod"
	});
	const specRows = useMemo(() => {
		if (!product.specifications) return [];
		return product.specifications.map((row) => {
			if (typeof row === "string") {
				if (!row.trim()) return null;
				if (row.includes(":")) {
					const [label, ...val] = row.split(":");
					return {
						label: label.trim(),
						value: val.join(":").trim()
					};
				}
				return {
					label: "Detail",
					value: row.trim()
				};
			}
			const label = row.label?.trim();
			const value = row.value?.trim();
			if (!label && !value) return null;
			return {
				label: label || "Detail",
				value
			};
		}).filter(Boolean);
	}, [product.specifications]);
	const bulletSpecs = useMemo(() => {
		return specRows.slice(0, 6).map((row) => {
			if (row.label && row.label !== "Detail" && row.value) return `${row.label}: ${row.value}`;
			return row.label && row.label !== "Detail" ? row.label : row.value;
		});
	}, [specRows]);
	const priceData = useMemo(() => {
		let explicitRegular = null;
		let explicitSale = null;
		let delta = 0;
		const inspectOption = (opt) => {
			if (!opt) return;
			const hasSale = opt.sale_price !== null && opt.sale_price !== void 0 && parseFloat(opt.sale_price) > 0;
			const hasReg = opt.regular_price !== null && opt.regular_price !== void 0 && parseFloat(opt.regular_price) > 0;
			if (hasSale) explicitSale = parseFloat(opt.sale_price);
			if (hasReg) explicitRegular = parseFloat(opt.regular_price);
			if (!hasSale && !hasReg) delta += parseFloat(opt.price_delta) || 0;
		};
		if (variantGroups && variantGroups.length > 0) variantGroups.forEach((grp) => {
			const val = selectedVariants[grp.name];
			if (val) {
				const opt = (grp.options || []).find((x) => x.value === val);
				inspectOption(opt);
			}
		});
		else {
			if (selectedVariants["Color"]) {
				const c = colors?.find((x) => x.value === selectedVariants["Color"]);
				inspectOption(c);
			}
			if (selectedVariants["Size"]) {
				const s = sizes?.find((x) => x.value === selectedVariants["Size"]);
				inspectOption(s);
			}
			if (selectedVariants["Weight"]) {
				const w = weights?.find((x) => x.value === selectedVariants["Weight"]);
				inspectOption(w);
			}
		}
		const baseProductRegular = parseFloat(product.regular_price) || 0;
		const baseProductSale = product.sale_price ? parseFloat(product.sale_price) : null;
		let finalRegular = explicitRegular !== null ? Math.max(0, explicitRegular + delta) : Math.max(0, baseProductRegular + delta);
		let finalSelling = null;
		if (explicitSale !== null && explicitSale > 0) finalSelling = Math.max(0, explicitSale + delta);
		else if (explicitRegular !== null && explicitRegular > 0) finalSelling = Math.max(0, explicitRegular + delta);
		else if (baseProductSale !== null && baseProductSale > 0) finalSelling = Math.max(0, baseProductSale + delta);
		else finalSelling = finalRegular;
		const onSale = finalRegular > 0 && finalSelling < finalRegular;
		const discountPercent = onSale ? Math.round((finalRegular - finalSelling) / finalRegular * 100) : 0;
		return {
			price: finalSelling,
			comparePrice: onSale ? finalRegular : null,
			onSale,
			discountPercent
		};
	}, [
		product,
		selectedVariants,
		variantGroups,
		colors,
		sizes,
		weights
	]);
	const reviewForm = useForm({
		author_name: auth?.user?.name || "",
		rating: 5,
		title: "",
		body: ""
	});
	const submitReview = (e) => {
		e.preventDefault();
		reviewForm.post(`/product/${product.slug || product.id}/reviews`, {
			preserveScroll: true,
			onSuccess: () => {
				reviewForm.reset("title", "body");
				setActiveTab("rev");
			}
		});
	};
	const hasVariants = Boolean(variantGroups && variantGroups.length > 0 || colors && colors.length > 0 || sizes && sizes.length > 0 || weights && weights.length > 0);
	const activeVariantStock = useMemo(() => {
		if (!hasVariants) return Math.max(0, parseInt(product.stock_quantity, 10) || 0);
		let minStock = Infinity;
		let foundAny = false;
		if (variantGroups && variantGroups.length > 0) variantGroups.forEach((grp) => {
			const val = selectedVariants[grp.name];
			if (val) {
				const opt = (grp.options || []).find((x) => x.value === val);
				if (opt) {
					foundAny = true;
					const s = Math.max(0, parseInt(opt.stock, 10) || 0);
					if (s < minStock) minStock = s;
				}
			}
		});
		else {
			if (selectedVariants["Color"]) {
				const c = colors?.find((x) => x.value === selectedVariants["Color"]);
				if (c) {
					foundAny = true;
					const s = Math.max(0, parseInt(c.stock, 10) || 0);
					if (s < minStock) minStock = s;
				}
			}
			if (selectedVariants["Size"]) {
				const s = sizes?.find((x) => x.value === selectedVariants["Size"]);
				if (s) {
					foundAny = true;
					const st = Math.max(0, parseInt(s.stock, 10) || 0);
					if (st < minStock) minStock = st;
				}
			}
			if (selectedVariants["Weight"]) {
				const w = weights?.find((x) => x.value === selectedVariants["Weight"]);
				if (w) {
					foundAny = true;
					const st = Math.max(0, parseInt(w.stock, 10) || 0);
					if (st < minStock) minStock = st;
				}
			}
		}
		return foundAny ? minStock === Infinity ? 0 : minStock : Math.max(0, parseInt(product.stock_quantity, 10) || 0);
	}, [
		hasVariants,
		variantGroups,
		colors,
		sizes,
		weights,
		selectedVariants,
		product.stock_quantity
	]);
	const inStock = hasVariants ? activeVariantStock > 0 : (parseInt(product.stock_quantity, 10) || 0) > 0;
	const isOutOfStock = !inStock;
	const handleAddToCart = () => {
		if (isOutOfStock) return;
		const variant = getVariantString();
		trackAddToCart({
			id: product.id,
			name: product.name,
			price: priceData.price,
			category: product.category?.name
		}, qty, variant || null);
		router.post("/cart/add", {
			product_id: product.id,
			variant: variant || null,
			qty
		}, { preserveScroll: true });
	};
	const handleBuyNow = () => {
		if (isOutOfStock) return;
		const variant = getVariantString();
		trackAddToCart({
			id: product.id,
			name: product.name,
			price: priceData.price,
			category: product.category?.name
		}, qty, variant || null);
		router.post("/cart/buy-now", {
			product_id: product.id,
			variant: variant || null,
			qty
		});
	};
	const mainImageUrl = imageUrl(activeImage, product.name, { size: 800 });
	const mainImageCors = isCdnCorsImage(mainImageUrl);
	const optimizedDescription = useMemo(() => optimizeDescriptionHtml(product.description, product.name), [product.description, product.name]);
	const codColors = accessibleColors(codBgColor, codTextColor);
	const addCartColors = accessibleColors(addCartBgColor, addCartTextColor);
	const buyColors = accessibleColors(buyBgColor, buyTextColor);
	const whatsappColors = accessibleColors(whatsappBgColor, whatsappTextColor);
	const callColors = accessibleColors(callBgColor, callTextColor);
	const rating = Math.max(0, Math.min(5, Math.round(parseFloat(product.rating) || 0)));
	useEffect(() => {
		trackViewItem({
			id: product.id,
			name: product.name,
			price: priceData.price,
			category: product.category?.name
		});
	}, [product.id]);
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		/* @__PURE__ */ jsx(Head, { title: product.name }),
		/* @__PURE__ */ jsxs("div", {
			className: "max-w-[1440px] mx-auto w-full px-4 sm:px-5 py-6 overflow-x-hidden",
			children: [
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Breadcrumb",
					className: "text-sm text-gray-600 mb-5 flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ jsx(Link, {
							href: "/",
							className: "hover:text-[#f15a24] transition-colors",
							children: "Home"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-gray-400",
							"aria-hidden": "true",
							children: "/"
						}),
						product.category && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Link, {
							href: `/category/${product.category.slug}`,
							className: "hover:text-[#f15a24] transition-colors",
							children: product.category.name
						}), /* @__PURE__ */ jsx("span", {
							className: "text-gray-400",
							"aria-hidden": "true",
							children: "/"
						})] }),
						/* @__PURE__ */ jsx("span", {
							className: "text-gray-900 font-medium truncate max-w-[200px] sm:max-w-md",
							children: product.name
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 lg:p-8 grid lg:grid-cols-2 gap-8 lg:gap-12 shadow-sm mb-8",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col-reverse md:flex-row gap-4 select-none min-w-0",
						children: [product.images?.length > 1 && /* @__PURE__ */ jsx("div", {
							className: "flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto pb-2 md:pb-0 md:pr-2 custom-scrollbar shrink-0 max-h-[500px] w-full md:w-auto min-w-0",
							children: product.images.map((img, idx) => {
								const thumbSrc = imageUrl(img.path, product.name, { size: 400 });
								const thumbCors = isCdnCorsImage(thumbSrc);
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									"aria-label": `View product image ${idx + 1}`,
									onClick: () => {
										setActiveImage(img.path);
										setImageError(false);
									},
									className: `relative rounded-xl border-2 shrink-0 overflow-hidden w-20 h-20 bg-white transition-all ${activeImage === img.path ? "border-[#f15a24]" : "border-gray-100 hover:border-[#f15a24]/50"}`,
									children: [/* @__PURE__ */ jsx("img", {
										src: thumbSrc,
										width: "80",
										height: "80",
										loading: "lazy",
										decoding: "async",
										crossOrigin: thumbCors ? "anonymous" : void 0,
										referrerPolicy: thumbCors ? "no-referrer" : void 0,
										onError: (e) => {
											e.target.style.display = "none";
											e.target.nextElementSibling.style.display = "flex";
										},
										className: "w-full h-full object-contain p-1",
										alt: ""
									}), /* @__PURE__ */ jsx("div", {
										className: "hidden absolute inset-0 flex items-center justify-center text-gray-400",
										children: /* @__PURE__ */ jsxs("svg", {
											"aria-hidden": "true",
											width: "24",
											height: "24",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1",
											children: [
												/* @__PURE__ */ jsx("rect", {
													x: "3",
													y: "3",
													width: "18",
													height: "18",
													rx: "2"
												}),
												/* @__PURE__ */ jsx("circle", {
													cx: "8.5",
													cy: "8.5",
													r: "1.5"
												}),
												/* @__PURE__ */ jsx("path", { d: "M21 15l-5-5L5 21" })
											]
										})
									})]
								}, img.id);
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex-1 relative rounded-2xl border border-gray-100 bg-white aspect-square flex items-center justify-center p-6 overflow-hidden group",
							children: [priceData.onSale && /* @__PURE__ */ jsxs("span", {
								className: "absolute top-4 left-4 z-10 bg-[#f15a24] text-white text-xs font-black px-2.5 py-1 rounded-md shadow-sm shadow-[#f15a24]/30",
								children: [
									"-",
									priceData.discountPercent,
									"% OFF"
								]
							}), mainImageUrl && !imageError ? /* @__PURE__ */ jsx("img", {
								src: mainImageUrl,
								width: "600",
								height: "600",
								loading: "eager",
								fetchPriority: "high",
								decoding: "async",
								crossOrigin: mainImageCors ? "anonymous" : void 0,
								referrerPolicy: mainImageCors ? "no-referrer" : void 0,
								onError: () => setImageError(true),
								className: "w-full h-full object-contain object-center transform group-hover:scale-105 transition-transform duration-500",
								alt: product.name
							}) : /* @__PURE__ */ jsxs("div", {
								className: "w-full h-full flex flex-col items-center justify-center text-gray-400",
								children: [/* @__PURE__ */ jsxs("svg", {
									"aria-hidden": "true",
									width: "64",
									height: "64",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1",
									children: [
										/* @__PURE__ */ jsx("rect", {
											x: "3",
											y: "3",
											width: "18",
											height: "18",
											rx: "2"
										}),
										/* @__PURE__ */ jsx("circle", {
											cx: "8.5",
											cy: "8.5",
											r: "1.5"
										}),
										/* @__PURE__ */ jsx("path", { d: "M21 15l-5-5L5 21" })
									]
								}), /* @__PURE__ */ jsx("span", {
									className: "text-sm mt-3 font-medium text-gray-600",
									children: "No Image Available"
								})]
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col min-w-0",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-2.5 flex flex-wrap items-center gap-2",
								children: [inStock ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-100",
									children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-green-500" }), "In Stock"]
								}) : /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-red-50 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full border border-red-100",
									children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-red-500" }), "Out of Stock"]
								}), product.is_best_seller ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-200 shadow-2xs",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5 text-amber-600 shrink-0",
										viewBox: "0 0 24 24",
										fill: "currentColor",
										children: /* @__PURE__ */ jsx("path", { d: "M12 2c.5 2.5 2 4.5 4 6 2.5 2 3 5 2 8a7 7 0 1 1-13.8-3.5C4.5 11 6 8.5 7.5 7c.5 1.5 1.5 2.5 2.5 3 0-2.5 1-5.5 2-8z" })
									}), "Best Seller"]
								}) : product.is_flash_sale ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-rose-50 text-rose-700 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-200 shadow-2xs",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5 text-rose-600 shrink-0",
										viewBox: "0 0 24 24",
										fill: "currentColor",
										children: /* @__PURE__ */ jsx("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
									}), "Hot Offer"]
								}) : product.is_new_arrival ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full border border-blue-200 shadow-2xs",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5 text-blue-600 shrink-0",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2.2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ jsx("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" })
									}), "New Arrival"]
								}) : product.is_featured ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 text-xs font-bold px-2.5 py-1 rounded-full border border-purple-200 shadow-2xs",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5 text-purple-600 shrink-0",
										viewBox: "0 0 24 24",
										fill: "currentColor",
										children: /* @__PURE__ */ jsx("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
									}), "Featured"]
								}) : product.is_free_shipping ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-200 shadow-2xs",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										strokeWidth: "2.5",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M5 13l4 4L19 7"
										})
									}), "Free Delivery (ফ্রি ডেলিভারি)"]
								}) : null]
							}),
							(product.brand || product.brand_image) && /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold text-gray-500 uppercase tracking-wider",
									children: "Brand:"
								}), /* @__PURE__ */ jsxs(Link, {
									href: product.brand ? `/shop?brand=${encodeURIComponent(product.brand)}` : "/brands",
									className: "inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-orange-50/70 border border-gray-200/80 transition-colors group/brand",
									children: [product.brand_image && /* @__PURE__ */ jsx("img", {
										src: imageUrl(product.brand_image),
										alt: product.brand || "Brand Logo",
										width: "40",
										height: "20",
										loading: "lazy",
										decoding: "async",
										className: "h-5 w-auto max-w-[80px] object-contain"
									}), product.brand && /* @__PURE__ */ jsx("span", {
										className: "text-xs font-bold text-gray-800 group-hover/brand:text-[#f15a24] transition-colors",
										children: product.brand
									})]
								})]
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "text-2xl sm:text-[28px] font-semibold text-gray-800 tracking-tight leading-tight mb-2",
								children: product.name
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-4 mb-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex text-amber-400 text-lg",
										children: ["★".repeat(rating), /* @__PURE__ */ jsx("span", {
											className: "text-gray-200",
											children: "★".repeat(5 - rating)
										})]
									}), /* @__PURE__ */ jsxs("span", {
										className: "text-sm text-gray-500 ml-1 font-medium",
										children: [
											"(",
											product.reviews_count || 0,
											")"
										]
									})]
								}), product.sku && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
									className: "text-gray-300 hidden sm:inline",
									children: "|"
								}), /* @__PURE__ */ jsxs("span", {
									className: "text-sm text-gray-500",
									children: ["SKU: ", /* @__PURE__ */ jsx("span", {
										className: "font-semibold text-gray-900",
										children: product.sku
									})]
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-baseline gap-3 mb-5 mt-3",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-3xl font-bold text-[#f15a24]",
									children: money$1(priceData.price)
								}), priceData.comparePrice !== null && /* @__PURE__ */ jsx("span", {
									className: "text-base text-gray-600 font-medium line-through decoration-gray-400",
									children: money$1(priceData.comparePrice)
								})]
							}),
							/* @__PURE__ */ jsx("hr", { className: "border-gray-100 mb-6" }),
							product.short_description && /* @__PURE__ */ jsx("div", {
								className: "mt-2 mb-6 text-gray-700 leading-relaxed text-sm prose prose-sm max-w-none [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2 [&_strong]:text-gray-900 [&_blockquote]:border-l-4 [&_blockquote]:border-orange-400 [&_blockquote]:pl-3 [&_blockquote]:italic [&_h2]:text-lg [&_h2]:font-bold [&_h3]:text-base [&_h3]:font-bold",
								dangerouslySetInnerHTML: { __html: product.short_description }
							}),
							bulletSpecs.length > 0 && /* @__PURE__ */ jsx("div", {
								className: "bg-gray-50/50 rounded-xl p-5 border border-gray-100 mb-8",
								children: /* @__PURE__ */ jsx("ul", {
									className: "text-sm text-gray-600 space-y-2",
									children: bulletSpecs.map((spec, i) => /* @__PURE__ */ jsxs("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-[#f15a24] mt-0.5",
											children: "•"
										}), /* @__PURE__ */ jsx("span", { children: spec })]
									}, i))
								})
							}),
							variantGroups && variantGroups.length > 0 ? /* @__PURE__ */ jsxs("div", {
								className: "space-y-5 mt-auto border-t border-gray-100 pt-5",
								children: [variantGroups.map((grp) => {
									const currentVal = selectedVariants[grp.name];
									const isColor = grp.name.toLowerCase() === "color";
									return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between mb-2",
										children: [/* @__PURE__ */ jsx("p", {
											className: "text-sm font-bold text-gray-900",
											children: grp.name
										}), /* @__PURE__ */ jsx("span", {
											className: "text-sm text-gray-500 font-medium",
											children: currentVal
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "flex flex-wrap gap-2.5",
										children: (grp.options || []).map((opt) => {
											const isSelected = currentVal === opt.value;
											const isOptOutOfStock = Math.max(0, parseInt(opt.stock, 10) || 0) <= 0;
											return /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => {
													setSelectedVariants((prev) => ({
														...prev,
														[grp.name]: opt.value
													}));
													if (opt.image_path) setActiveImage(opt.image_path);
												},
												className: `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 border cursor-pointer ${isSelected ? isOptOutOfStock ? "bg-red-600 text-white shadow-md shadow-red-600/20 border-red-600 ring-2 ring-red-200" : "bg-[#f15a24] text-white shadow-md shadow-[#f15a24]/20 border-[#f15a24] ring-2 ring-orange-200" : isOptOutOfStock ? "bg-gray-50 border-red-200 text-gray-400 hover:border-red-300" : "bg-white border-gray-200 text-gray-700 hover:border-[#f15a24] hover:text-[#f15a24]"}`,
												children: [
													isColor && opt.color_code && /* @__PURE__ */ jsx("span", {
														className: "w-3.5 h-3.5 rounded-full border border-black/15 shrink-0 shadow-2xs",
														style: { backgroundColor: opt.color_code }
													}),
													opt.image_path && /* @__PURE__ */ jsx("img", {
														src: imageUrl(opt.image_path, opt.value),
														alt: opt.value,
														className: "w-5 h-5 rounded-md object-cover border border-white/50 shrink-0"
													}),
													/* @__PURE__ */ jsx("span", {
														className: isOptOutOfStock && !isSelected ? "line-through text-gray-400" : "",
														children: opt.value
													}),
													(() => {
														const baseProductSelling = parseFloat(product.sale_price && parseFloat(product.sale_price) > 0 ? product.sale_price : product.regular_price) || 0;
														const optSelling = parseFloat(opt.sale_price && parseFloat(opt.sale_price) > 0 ? opt.sale_price : opt.regular_price || 0);
														const hasCustomPrice = optSelling > 0 && Math.abs(optSelling - baseProductSelling) >= .01;
														const optDelta = parseFloat(opt.price_delta) || 0;
														if (hasCustomPrice) return /* @__PURE__ */ jsx("span", {
															className: `text-[11px] font-bold px-1.5 py-0.5 rounded-md ${isSelected ? "bg-white/20 text-white" : "bg-emerald-50 text-emerald-700"}`,
															children: money$1(optSelling)
														});
														if (optDelta !== 0) return /* @__PURE__ */ jsx("span", {
															className: `text-[11px] font-bold px-1.5 py-0.5 rounded-md ${isSelected ? "bg-white/20 text-white" : optDelta > 0 ? "bg-orange-50 text-orange-600" : "bg-rose-50 text-rose-600"}`,
															children: optDelta > 0 ? `+${money$1(optDelta)}` : `-${money$1(Math.abs(optDelta))}`
														});
														return null;
													})(),
													isOptOutOfStock && /* @__PURE__ */ jsx("span", {
														className: `text-[10px] font-bold px-1.5 py-0.5 rounded ${isSelected ? "bg-white/25 text-white" : "bg-red-100 text-red-600"}`,
														children: "স্টক শেষ"
													})
												]
											}, opt.id || opt.value);
										})
									})] }, grp.name);
								}), isOutOfStock ? /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-5 h-5 shrink-0 text-rose-600",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										strokeWidth: "2",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
										})
									}), /* @__PURE__ */ jsx("span", { children: "দুঃখিত! আপনার নির্বাচিত অপশনটি বর্তমানে স্টকে নেই (Out of Stock)। অনুগ্রহ করে অন্য কালার বা সাইজ নির্বাচন করুন।" })]
								}) : hasVariants && activeVariantStock > 0 && activeVariantStock <= 10 ? /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50/90 border border-amber-200 px-3.5 py-2 rounded-xl",
									children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-amber-500 animate-ping" }), /* @__PURE__ */ jsxs("span", { children: [
										"তাড়াতাড়ি অর্ডার করুন! মাত্র ",
										activeVariantStock,
										"টি পণ্য স্টকে বাকি আছে"
									] })]
								}) : hasVariants && activeVariantStock > 10 ? /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50/80 border border-emerald-200 px-3.5 py-2 rounded-xl",
									children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500" }), /* @__PURE__ */ jsxs("span", { children: [
										"স্টকে আছে: ",
										/* @__PURE__ */ jsx("strong", { children: activeVariantStock }),
										"টি পণ্য স্টকে উপলব্ধ রয়েছে"
									] })]
								}) : null]
							}) : null,
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-col gap-4 pt-2",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex flex-col gap-5 mt-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-4",
										children: [
											/* @__PURE__ */ jsx("label", {
												htmlFor: "product-qty-input",
												className: "text-[15px] font-medium text-gray-800",
												children: "Quantity:"
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center border border-gray-200 rounded-md overflow-hidden bg-white h-[42px] shrink-0 w-32",
												children: [
													/* @__PURE__ */ jsx("button", {
														type: "button",
														"aria-label": "Decrease quantity",
														onClick: () => setQty(Math.max(1, qty - 1)),
														className: "w-10 h-full flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors disabled:opacity-50 cursor-pointer",
														disabled: !inStock,
														children: "−"
													}),
													/* @__PURE__ */ jsx("input", {
														id: "product-qty-input",
														type: "number",
														"aria-label": "Product quantity",
														min: inStock ? "1" : "0",
														max: Math.min(99, Math.max(1, activeVariantStock)),
														value: inStock ? qty : 0,
														onChange: (e) => {
															const val = parseInt(e.target.value, 10) || 1;
															setQty(Math.max(1, Math.min(Math.min(99, activeVariantStock), val)));
														},
														className: "flex-1 w-full h-full text-center border-0 bg-transparent p-0 font-medium text-gray-900 focus:ring-0 disabled:text-gray-500",
														disabled: !inStock
													}),
													/* @__PURE__ */ jsx("button", {
														type: "button",
														"aria-label": "Increase quantity",
														onClick: () => setQty(Math.min(Math.min(99, activeVariantStock), qty + 1)),
														className: "w-10 h-full flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors disabled:opacity-50 cursor-pointer",
														disabled: !inStock || qty >= activeVariantStock,
														children: "+"
													})
												]
											}),
											inStock && activeVariantStock > 0 && /* @__PURE__ */ jsxs("span", {
												className: "text-xs text-gray-600 font-medium",
												children: [
													"(সর্বোচ্চ ",
													activeVariantStock,
													"টি)"
												]
											})
										]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex flex-col gap-3",
										children: [
											product.is_free_shipping && /* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-2.5 px-3.5 py-2.5 bg-emerald-50/90 border border-emerald-200/80 rounded-xl text-emerald-800 text-xs sm:text-sm font-semibold",
												children: [/* @__PURE__ */ jsx("div", {
													className: "w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs",
													children: /* @__PURE__ */ jsx("svg", {
														className: "w-3.5 h-3.5",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "2.5",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
														})
													})
												}), /* @__PURE__ */ jsxs("span", { children: [
													"এই প্রোডাক্টে রয়েছে ",
													/* @__PURE__ */ jsx("strong", { children: "ফ্রি হোম ডেলিভারি" }),
													" (সারা দেশে কোনো ডেলিভারি চার্জ নেই)!"
												] })]
											}),
											isCodEnabled && /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => {
													if (inStock) setShowQuickOrder(true);
												},
												disabled: !inStock,
												className: `w-full h-[50px] sm:h-[54px] active:scale-[0.98] font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2.5 text-sm sm:text-base ${!inStock ? "bg-gray-300 text-gray-700 cursor-not-allowed shadow-none opacity-60" : "cursor-pointer hover:opacity-95"}`,
												style: inStock ? {
													...codColors,
													boxShadow: `0 10px 25px -5px ${codColors.backgroundColor}40`
												} : {},
												children: [/* @__PURE__ */ jsx("svg", {
													"aria-hidden": "true",
													className: "w-5 h-5 shrink-0",
													fill: "none",
													viewBox: "0 0 24 24",
													stroke: "currentColor",
													strokeWidth: "2",
													children: /* @__PURE__ */ jsx("path", {
														strokeLinecap: "round",
														strokeLinejoin: "round",
														d: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
													})
												}), inStock ? codText : "স্টক শেষ (Out of Stock)"]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-full",
												children: [
													/* @__PURE__ */ jsxs("button", {
														type: "button",
														onClick: handleAddToCart,
														disabled: !inStock,
														className: `font-semibold rounded-md shadow-sm transition-all h-[40px] sm:h-[46px] flex items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-2 min-w-0 overflow-hidden ${!inStock ? "bg-gray-200 text-gray-600 cursor-not-allowed opacity-60" : "hover:opacity-90 cursor-pointer"}`,
														style: inStock ? addCartColors : {},
														children: [/* @__PURE__ */ jsx("svg", {
															"aria-hidden": "true",
															className: "w-4 h-4 sm:w-5 sm:h-5 hidden sm:block shrink-0",
															fill: "none",
															viewBox: "0 0 24 24",
															stroke: "currentColor",
															strokeWidth: "2",
															children: /* @__PURE__ */ jsx("path", {
																strokeLinecap: "round",
																strokeLinejoin: "round",
																d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
															})
														}), /* @__PURE__ */ jsx("span", {
															className: "text-[10px] sm:text-[14px] leading-tight text-center truncate",
															children: inStock ? addCartText : "স্টক নেই"
														})]
													}),
													/* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: handleBuyNow,
														disabled: !inStock,
														className: `font-semibold rounded-md shadow-sm transition-all h-[40px] sm:h-[46px] flex items-center justify-center px-1 sm:px-2 min-w-0 overflow-hidden ${!inStock ? "bg-gray-200 text-gray-600 cursor-not-allowed opacity-60" : "hover:opacity-90 cursor-pointer"}`,
														style: inStock ? buyColors : {},
														children: /* @__PURE__ */ jsx("span", {
															className: "text-[10px] sm:text-[14px] leading-tight text-center truncate",
															children: inStock ? buyText : "স্টক শেষ"
														})
													}),
													isWhatsappEnabled && /* @__PURE__ */ jsxs("a", {
														href: `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi, I want to order ${product.name}. Link: ${typeof window !== "undefined" ? window.location.href : ""}`)}`,
														target: "_blank",
														rel: "noreferrer",
														className: `font-semibold rounded-md shadow-sm transition-all hover:opacity-90 h-[40px] sm:h-[46px] flex items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-2 min-w-0 overflow-hidden ${!isCallEnabled ? "col-span-2" : ""}`,
														style: whatsappColors,
														children: [/* @__PURE__ */ jsx("svg", {
															"aria-hidden": "true",
															className: "w-3.5 h-3.5 sm:w-5 sm:h-5 hidden sm:block shrink-0",
															fill: "currentColor",
															viewBox: "0 0 24 24",
															children: /* @__PURE__ */ jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
														}), /* @__PURE__ */ jsx("span", {
															className: "text-[10px] sm:text-[14px] leading-tight text-center truncate",
															children: whatsappText
														})]
													}),
													isCallEnabled && /* @__PURE__ */ jsxs("a", {
														href: `tel:${callNumber}`,
														className: `font-semibold rounded-md shadow-sm transition-all hover:opacity-90 h-[40px] sm:h-[46px] flex items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-2 min-w-0 overflow-hidden ${!isWhatsappEnabled ? "col-span-2" : ""}`,
														style: callColors,
														children: [/* @__PURE__ */ jsx("svg", {
															className: "w-4 h-4 sm:w-5 sm:h-5 hidden sm:block shrink-0",
															fill: "currentColor",
															viewBox: "0 0 24 24",
															children: /* @__PURE__ */ jsx("path", { d: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" })
														}), /* @__PURE__ */ jsx("span", {
															className: "text-[10px] sm:text-[14px] leading-tight text-center truncate",
															children: callText
														})]
													})
												]
											})
										]
									})]
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 lg:p-8 shadow-sm mb-8",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "border-b border-gray-200 flex gap-6 sm:gap-8 overflow-x-auto custom-scrollbar",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setActiveTab("desc"),
							className: `py-4 -mb-px border-b-2 font-bold whitespace-nowrap transition-colors cursor-pointer ${activeTab === "desc" ? "border-[#f15a24] text-[#f15a24]" : "border-transparent text-gray-500 hover:text-gray-900"}`,
							children: specRows.length > 0 ? "Description & Specs" : "Description"
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setActiveTab("rev"),
							className: `py-4 -mb-px border-b-2 font-bold whitespace-nowrap transition-colors cursor-pointer ${activeTab === "rev" ? "border-[#f15a24] text-[#f15a24]" : "border-transparent text-gray-500 hover:text-gray-900"}`,
							children: [
								"Reviews (",
								reviews?.total || 0,
								")"
							]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "pt-8",
						children: [activeTab === "desc" && /* @__PURE__ */ jsxs("div", {
							className: specRows.length > 0 ? "grid lg:grid-cols-3 gap-10" : "max-w-4xl",
							children: [/* @__PURE__ */ jsxs("div", {
								className: specRows.length > 0 ? "lg:col-span-2 min-w-0 break-words" : "w-full min-w-0 break-words",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "text-xl font-extrabold text-gray-900 mb-6",
									children: "Product Description"
								}), /* @__PURE__ */ jsx("div", {
									className: "product-description-content text-gray-700 leading-relaxed max-w-none prose prose-slate [&_p]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:my-3 [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_li]:mb-1.5 [&_blockquote]:border-l-4 [&_blockquote]:border-orange-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-4 [&_a]:text-orange-600 [&_a]:underline [&_hr]:my-6 [&_hr]:border-gray-200",
									children: optimizedDescription ? /<\/?[a-z][\s\S]*>/i.test(optimizedDescription) ? /* @__PURE__ */ jsx("div", { dangerouslySetInnerHTML: { __html: optimizedDescription } }) : product.description.split(/\n\n+/).map((para, i) => para.trim() ? /* @__PURE__ */ jsx("p", { children: para }, i) : null) : /* @__PURE__ */ jsx("p", { children: "No description available." })
								})]
							}), specRows.length > 0 && /* @__PURE__ */ jsx("div", {
								className: "lg:col-span-1 min-w-0 break-words",
								children: /* @__PURE__ */ jsxs("div", {
									className: "bg-gray-50 rounded-xl p-5 border border-gray-100 overflow-hidden",
									children: [/* @__PURE__ */ jsx("h2", {
										className: "text-lg font-extrabold text-gray-900 mb-4",
										children: "Specifications"
									}), /* @__PURE__ */ jsx("table", {
										className: "w-full text-sm",
										children: /* @__PURE__ */ jsxs("tbody", {
											className: "divide-y divide-gray-200",
											children: [
												product.brand && /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-500 font-medium",
													children: "Brand"
												}), /* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-900 font-semibold text-right",
													children: product.brand
												})] }),
												product.sku && /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-500 font-medium",
													children: "SKU"
												}), /* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-900 font-semibold text-right",
													children: product.sku
												})] }),
												specRows.map((row, i) => /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-500 font-medium",
													children: row.label
												}), /* @__PURE__ */ jsx("td", {
													className: "py-3 text-gray-900 font-semibold text-right",
													children: row.value || "—"
												})] }, i))
											]
										})
									})]
								})
							})]
						}), activeTab === "rev" && /* @__PURE__ */ jsxs("div", {
							className: "grid lg:grid-cols-12 gap-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "lg:col-span-7 space-y-6",
								children: [reviews?.data?.length === 0 ? /* @__PURE__ */ jsxs("div", {
									className: "text-center py-12 bg-gray-50 rounded-xl border border-gray-100",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "mx-auto w-12 h-12 rounded-full bg-amber-50 text-amber-400 flex items-center justify-center mb-3",
											children: /* @__PURE__ */ jsx("svg", {
												className: "w-6 h-6 fill-current",
												viewBox: "0 0 24 24",
												children: /* @__PURE__ */ jsx("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
											})
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-gray-900 font-bold",
											children: "No reviews yet"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-gray-500 text-sm mt-1",
											children: "Be the first to review this product!"
										})
									]
								}) : reviews.data.map((review) => /* @__PURE__ */ jsxs("article", {
									className: "border-b border-gray-100 pb-6 last:border-0 last:pb-0",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-2 mb-2",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex text-amber-400 text-sm",
													children: ["★".repeat(review.rating), /* @__PURE__ */ jsx("span", {
														className: "text-gray-200",
														children: "★".repeat(5 - review.rating)
													})]
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-gray-400 text-xs font-medium",
													children: "•"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-gray-500 text-xs font-medium",
													children: new Date(review.created_at).toLocaleDateString("en-GB", {
														day: "numeric",
														month: "short",
														year: "numeric"
													})
												})
											]
										}),
										review.title && /* @__PURE__ */ jsx("h3", {
											className: "font-bold text-gray-900 mb-1",
											children: review.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-gray-600 text-sm whitespace-pre-line leading-relaxed",
											children: review.body
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-3 text-xs font-bold text-gray-900",
											children: review.author_name
										})
									]
								}, review.id)), reviews?.last_page > 1 && /* @__PURE__ */ jsx("nav", {
									className: "flex justify-center pt-4",
									children: /* @__PURE__ */ jsx("ul", {
										className: "flex items-center gap-1",
										children: reviews.links.map((link, idx) => {
											link.label.includes("Previous") || link.label.includes("Next");
											const label = link.label.replace("&laquo; Previous", "Prev").replace("Next &raquo;", "Next");
											if (!link.url) return null;
											return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: (e) => {
													e.preventDefault();
													router.get(link.url, {}, { preserveScroll: true });
												},
												className: `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${link.active ? "bg-[#f15a24] text-white" : "bg-white border border-gray-200 text-gray-700 hover:border-[#f15a24] hover:text-[#f15a24]"}`,
												children: label
											}) }, idx);
										})
									})
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "lg:col-span-5",
								children: /* @__PURE__ */ jsxs("div", {
									className: "bg-gray-50 rounded-xl p-6 border border-gray-100 sticky top-24",
									children: [
										/* @__PURE__ */ jsx("h2", {
											className: "font-extrabold text-gray-900 text-lg mb-1",
											children: "Write a Review"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm text-gray-600 mb-6",
											children: "Share your thoughts with other customers"
										}),
										!auth?.user ? /* @__PURE__ */ jsx("div", {
											className: "text-center",
											children: /* @__PURE__ */ jsx(Link, {
												href: `/login?redirect=/product/${product.slug}#reviews`,
												className: "block w-full bg-[#f15a24] hover:bg-[#d94a1a] text-white font-bold px-5 py-3 rounded-xl transition-colors",
												children: "Sign in to review"
											})
										}) : !canReview ? /* @__PURE__ */ jsx("div", {
											className: "bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-700 font-medium",
											children: "You have already submitted a review for this product. Thank you!"
										}) : /* @__PURE__ */ jsxs("form", {
											onSubmit: submitReview,
											className: "space-y-4",
											children: [
												/* @__PURE__ */ jsxs("div", { children: [
													/* @__PURE__ */ jsxs("label", {
														className: "block text-sm font-bold text-gray-900 mb-1.5",
														children: ["Your Name ", /* @__PURE__ */ jsx("span", {
															className: "text-gray-400 font-normal",
															children: "(Optional)"
														})]
													}),
													/* @__PURE__ */ jsx("input", {
														type: "text",
														value: reviewForm.data.author_name,
														onChange: (e) => reviewForm.setData("author_name", e.target.value),
														placeholder: auth?.user?.name || "Your display name",
														className: "w-full border-gray-200 rounded-lg text-sm focus:ring-[#f15a24] focus:border-[#f15a24] placeholder-gray-400"
													}),
													reviewForm.errors.author_name && /* @__PURE__ */ jsx("p", {
														className: "text-xs text-red-500 mt-1 font-medium",
														children: reviewForm.errors.author_name
													})
												] }),
												/* @__PURE__ */ jsxs("div", { children: [
													/* @__PURE__ */ jsx("label", {
														className: "block text-sm font-bold text-gray-900 mb-1.5",
														children: "Rating"
													}),
													/* @__PURE__ */ jsx("select", {
														value: reviewForm.data.rating,
														onChange: (e) => reviewForm.setData("rating", e.target.value),
														className: "w-full border-gray-200 rounded-lg text-sm focus:ring-[#f15a24] focus:border-[#f15a24] bg-white font-medium",
														children: [
															5,
															4,
															3,
															2,
															1
														].map((num) => /* @__PURE__ */ jsxs("option", {
															value: num,
															children: [num, " Stars"]
														}, num))
													}),
													reviewForm.errors.rating && /* @__PURE__ */ jsx("p", {
														className: "text-xs text-red-500 mt-1 font-medium",
														children: reviewForm.errors.rating
													})
												] }),
												/* @__PURE__ */ jsxs("div", { children: [
													/* @__PURE__ */ jsxs("label", {
														className: "block text-sm font-bold text-gray-900 mb-1.5",
														children: ["Title ", /* @__PURE__ */ jsx("span", {
															className: "text-gray-400 font-normal",
															children: "(Optional)"
														})]
													}),
													/* @__PURE__ */ jsx("input", {
														type: "text",
														value: reviewForm.data.title,
														onChange: (e) => reviewForm.setData("title", e.target.value),
														placeholder: "Sum up your experience",
														className: "w-full border-gray-200 rounded-lg text-sm focus:ring-[#f15a24] focus:border-[#f15a24] placeholder-gray-400"
													}),
													reviewForm.errors.title && /* @__PURE__ */ jsx("p", {
														className: "text-xs text-red-500 mt-1 font-medium",
														children: reviewForm.errors.title
													})
												] }),
												/* @__PURE__ */ jsxs("div", { children: [
													/* @__PURE__ */ jsx("label", {
														className: "block text-sm font-bold text-gray-900 mb-1.5",
														children: "Review"
													}),
													/* @__PURE__ */ jsx("textarea", {
														rows: "4",
														required: true,
														value: reviewForm.data.body,
														onChange: (e) => reviewForm.setData("body", e.target.value),
														placeholder: "What did you like or dislike?",
														className: "w-full border-gray-200 rounded-lg text-sm focus:ring-[#f15a24] focus:border-[#f15a24] placeholder-gray-400 resize-none"
													}),
													reviewForm.errors.body && /* @__PURE__ */ jsx("p", {
														className: "text-xs text-red-500 mt-1 font-medium",
														children: reviewForm.errors.body
													})
												] }),
												/* @__PURE__ */ jsx("button", {
													type: "submit",
													disabled: reviewForm.processing,
													className: "w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer",
													children: reviewForm.processing ? "Submitting..." : "Submit Review"
												})
											]
										})
									]
								})
							})]
						})]
					})]
				}),
				related?.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between mb-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-extrabold text-gray-900 tracking-tight",
						children: "You Might Also Like"
					}), /* @__PURE__ */ jsxs(Link, {
						href: `/category/${product.category?.slug}`,
						className: "text-sm font-bold text-[#f15a24] hover:text-[#d94a1a] transition-colors",
						children: ["View more ", /* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "→"
						})]
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5",
					children: related.map((rel) => /* @__PURE__ */ jsx(ProductCard, { product: rel }, rel.id))
				})] })
			]
		}),
		/* @__PURE__ */ jsx(CodOrderModal, {
			open: showQuickOrder,
			onClose: () => setShowQuickOrder(false),
			product,
			qty,
			variant: getVariantString() || null,
			unitPrice: priceData.price,
			imageUrl
		})
	] });
}
//#endregion
export { ProductPage as default };
