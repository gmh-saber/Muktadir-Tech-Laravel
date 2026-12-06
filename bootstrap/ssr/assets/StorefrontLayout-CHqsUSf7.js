import { a as money, i as isCdnCorsImage, r as imageUrl } from "./utils-B7t-WX31.js";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
//#region resources/js/lib/tracking.js
/**
* Projoss — Central Tracking Utility
*
* Reads GTM / GA4 / Meta Pixel / Google Ads / TikTok IDs from window.__tracking (injected by blade).
* Sends events to all enabled platforms in one call.
* Deduplication: purchase events are guarded by sessionStorage and match server CAPI event IDs.
*/
function cfg() {
	return window.__tracking || {};
}
function hasGtm() {
	return Boolean(cfg().gtm);
}
function hasGa4() {
	return Boolean(cfg().ga4);
}
function hasPixel() {
	return Boolean(cfg().pixel);
}
function hasTiktok() {
	return Boolean(cfg().tiktok);
}
function dlPush(eventName, ecommercePayload) {
	if (!hasGtm() && !hasGa4()) return;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ ecommerce: null });
	window.dataLayer.push({
		event: eventName,
		ecommerce: ecommercePayload
	});
}
function gtagEvent(eventName, params) {
	if (!hasGa4() || hasGtm()) return;
	if (typeof window.gtag === "function") window.gtag("event", eventName, params);
}
function pixelTrack(eventName, params, options = {}) {
	if (!hasPixel()) return;
	if (typeof window.fbq === "function") {
		if (Object.keys(options).length > 0) window.fbq("track", eventName, params, options);
		else window.fbq("track", eventName, params);
	}
}
function tiktokTrack(eventName, params = {}) {
	if (!hasTiktok()) return;
	if (typeof window.ttq === "object" && typeof window.ttq.track === "function") window.ttq.track(eventName, params);
}
/**
* Track product detail view.
* @param {{ id: string|number, name: string, price: number, category?: string, variant?: string }} product
*/
function trackViewItem(product) {
	const item = {
		item_id: String(product.id),
		item_name: product.name,
		price: Number(product.price) || 0,
		item_category: product.category || void 0,
		item_variant: product.variant || void 0,
		quantity: 1
	};
	dlPush("view_item", {
		currency: cfg().currency || "BDT",
		value: item.price,
		items: [item]
	});
	gtagEvent("view_item", {
		currency: cfg().currency || "BDT",
		value: item.price,
		items: [item]
	});
	pixelTrack("ViewContent", {
		content_ids: [String(product.id)],
		content_name: product.name,
		content_type: "product",
		value: item.price,
		currency: cfg().currency || "BDT"
	});
	tiktokTrack("ViewContent", {
		content_id: String(product.id),
		content_name: product.name,
		content_type: "product",
		value: item.price,
		currency: cfg().currency || "BDT"
	});
}
/**
* Track add to cart.
* @param {{ id: string|number, name: string, price: number, category?: string }} product
* @param {number} qty
* @param {string|null} variant
*/
function trackAddToCart(product, qty = 1, variant = null) {
	const item = {
		item_id: String(product.id),
		item_name: product.name,
		price: Number(product.price) || 0,
		item_category: product.category || void 0,
		item_variant: variant || void 0,
		quantity: qty
	};
	dlPush("add_to_cart", {
		currency: cfg().currency || "BDT",
		value: item.price * qty,
		items: [item]
	});
	gtagEvent("add_to_cart", {
		currency: cfg().currency || "BDT",
		value: item.price * qty,
		items: [item]
	});
	pixelTrack("AddToCart", {
		content_ids: [String(product.id)],
		content_name: product.name,
		content_type: "product",
		value: item.price * qty,
		currency: cfg().currency || "BDT"
	});
	tiktokTrack("AddToCart", {
		content_id: String(product.id),
		content_name: product.name,
		content_type: "product",
		quantity: qty,
		value: item.price * qty,
		currency: cfg().currency || "BDT"
	});
}
/**
* Track initiate checkout.
* @param {Array<{ id: string|number, name: string, price: number, quantity: number, variant?: string }>} cartItems
* @param {number} value  cart subtotal
*/
function trackInitiateCheckout(cartItems = [], value = 0) {
	const items = cartItems.map((ci) => ({
		item_id: String(ci.id || ci.product_id),
		item_name: ci.name || ci.product_name,
		price: Number(ci.price || ci.unit_price) || 0,
		item_variant: ci.variant || void 0,
		quantity: Number(ci.qty || ci.quantity) || 1
	}));
	dlPush("begin_checkout", {
		currency: cfg().currency || "BDT",
		value: Number(value) || 0,
		items
	});
	gtagEvent("begin_checkout", {
		currency: cfg().currency || "BDT",
		value: Number(value) || 0,
		items
	});
	pixelTrack("InitiateCheckout", {
		content_ids: items.map((i) => i.item_id),
		content_type: "product",
		value: Number(value) || 0,
		currency: cfg().currency || "BDT",
		num_items: items.reduce((s, i) => s + i.quantity, 0)
	});
	tiktokTrack("InitiateCheckout", {
		contents: items.map((i) => ({
			content_id: i.item_id,
			content_name: i.item_name,
			quantity: i.quantity,
			price: i.price
		})),
		value: Number(value) || 0,
		currency: cfg().currency || "BDT"
	});
}
/**
* Track purchase. Deduplicates via sessionStorage so a page refresh
* never fires the event a second time.
* Deduplicates with Meta Conversions API using matching eventID: `order_${order.order_number}`.
*
* @param {{
*   order_number: string,
*   total: number,
*   subtotal: number,
*   tax: number,
*   shipping_charge: number,
*   coupon_code?: string,
*   currency?: string,
*   items: Array<{ product_id: string|number, product_name: string, unit_price: number, quantity: number, variant?: string }>
* }} order
*/
function trackPurchase(order) {
	const key = "tracked_order_" + order.order_number;
	if (sessionStorage.getItem(key)) return;
	sessionStorage.setItem(key, "1");
	const eventId = "order_" + order.order_number;
	const items = (order.items || []).map((item) => ({
		item_id: String(item.product_id),
		item_name: item.product_name,
		price: Number(item.unit_price) || 0,
		item_variant: item.variant || void 0,
		quantity: Number(item.quantity) || 1
	}));
	const currency = order.currency || cfg().currency || "BDT";
	dlPush("purchase", {
		transaction_id: order.order_number,
		value: Number(order.total) || 0,
		currency,
		tax: Number(order.tax) || 0,
		shipping: Number(order.shipping_charge) || 0,
		coupon: order.coupon_code || void 0,
		items
	});
	gtagEvent("purchase", {
		transaction_id: order.order_number,
		value: Number(order.total) || 0,
		currency,
		tax: Number(order.tax) || 0,
		shipping: Number(order.shipping_charge) || 0,
		coupon: order.coupon_code || void 0,
		items
	});
	if (cfg().googleAdsId && cfg().googleAdsLabel && typeof window.gtag === "function") window.gtag("event", "conversion", {
		send_to: `${cfg().googleAdsId}/${cfg().googleAdsLabel}`,
		value: Number(order.total) || 0,
		currency,
		transaction_id: order.order_number
	});
	pixelTrack("Purchase", {
		content_ids: items.map((i) => i.item_id),
		contents: items.map((i) => ({
			id: i.item_id,
			quantity: i.quantity,
			item_price: i.price
		})),
		content_type: "product",
		value: Number(order.total) || 0,
		currency,
		num_items: items.reduce((s, i) => s + i.quantity, 0)
	}, { eventID: eventId });
	tiktokTrack("CompletePayment", {
		contents: items.map((i) => ({
			content_id: i.item_id,
			content_name: i.item_name,
			quantity: i.quantity,
			price: i.price
		})),
		content_type: "product",
		value: Number(order.total) || 0,
		currency
	});
}
//#endregion
//#region resources/js/Components/Storefront/CartDrawer.jsx
function CartDrawer({ isOpen, onClose }) {
	const { props } = usePage();
	const { cartItems = [], cartSubtotal = 0 } = props;
	const [processingKey, setProcessingKey] = useState(null);
	const updateQuantity = (item, qty) => {
		if (qty < 1) {
			removeItem(item.key);
			return;
		}
		if (qty > item.qty) trackAddToCart({
			id: item.product_id,
			name: item.name,
			price: item.unit_price
		}, qty - item.qty, item.variant || null);
		setProcessingKey(item.key);
		router.post("/cart/update", {
			key: item.key,
			qty
		}, {
			preserveScroll: true,
			onFinish: () => setProcessingKey(null)
		});
	};
	const removeItem = (key) => {
		setProcessingKey(key);
		router.post("/cart/remove", { key }, {
			preserveScroll: true,
			onFinish: () => setProcessingKey(null)
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [isOpen && /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-40 bg-gray-900/60 backdrop-blur-sm transition-opacity",
		onClick: onClose
	}), /* @__PURE__ */ jsxs("div", {
		role: isOpen ? "dialog" : void 0,
		"aria-modal": isOpen ? "true" : void 0,
		"aria-label": isOpen ? "Shopping cart" : void 0,
		inert: !isOpen,
		className: `fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform ${isOpen ? "translate-x-0 visible" : "translate-x-full invisible"}`,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between px-5 py-4 border-b border-gray-100",
				children: [/* @__PURE__ */ jsxs("h2", {
					className: "font-extrabold text-base sm:text-lg text-gray-900 flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "w-5 h-5 text-[#f15a24]",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2.5",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
						})
					}), "SHOPPING CART"]
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close shopping cart",
					className: "text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-full transition-colors flex items-center gap-1 text-xs font-semibold px-3 cursor-pointer",
					children: ["Close", /* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "w-4 h-4",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M6 18L18 6M6 6l12 12"
						})
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex-1 overflow-y-auto p-5 custom-scrollbar",
				children: cartItems.length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: "h-full flex flex-col items-center justify-center text-gray-600",
					children: [
						/* @__PURE__ */ jsx("svg", {
							"aria-hidden": "true",
							className: "w-16 h-16 mb-4 text-gray-300",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "1",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
							})
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-medium",
							children: "Your cart is empty."
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: onClose,
							className: "mt-6 px-6 py-2 bg-[#f15a24] text-white rounded-xl font-bold text-sm hover:bg-[#d94a1a] transition",
							children: "Continue Shopping"
						})
					]
				}) : /* @__PURE__ */ jsx("ul", {
					className: "space-y-4 divide-y divide-gray-100",
					children: cartItems.map((item) => {
						const thumbUrl = imageUrl(item.image, item.name, { size: 400 });
						const thumbCors = isCdnCorsImage(thumbUrl);
						return /* @__PURE__ */ jsxs("li", {
							className: `pt-4 first:pt-0 flex gap-3.5 items-start ${processingKey === item.key ? "opacity-50 pointer-events-none" : ""}`,
							children: [/* @__PURE__ */ jsx(Link, {
								href: `/product/${item.slug}`,
								onClick: onClose,
								className: "w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden block",
								children: /* @__PURE__ */ jsx("img", {
									src: thumbUrl,
									alt: item.name,
									width: "80",
									height: "80",
									loading: "lazy",
									decoding: "async",
									crossOrigin: thumbCors ? "anonymous" : void 0,
									referrerPolicy: thumbCors ? "no-referrer" : void 0,
									className: "w-full h-full object-contain p-1"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-start justify-between gap-1.5",
										children: [/* @__PURE__ */ jsx(Link, {
											href: `/product/${item.slug}`,
											onClick: onClose,
											className: "font-bold text-gray-900 text-xs sm:text-sm line-clamp-2 hover:text-[#f15a24] transition-colors leading-tight",
											children: item.name
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => removeItem(item.key),
											className: "p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0 -mt-1 -mr-1 cursor-pointer",
											title: "Remove item",
											"aria-label": "Remove item",
											children: /* @__PURE__ */ jsx("svg", {
												className: "w-4 h-4",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
												})
											})
										})]
									}),
									item.variant && /* @__PURE__ */ jsx("p", {
										className: "text-[11px] font-semibold text-gray-500 bg-gray-100 inline-block px-1.5 py-0.5 rounded mt-1",
										children: item.variant
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between mt-2.5",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50 h-7",
											children: [
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => updateQuantity(item, item.qty - 1),
													className: "w-7 h-full flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer",
													title: item.qty === 1 ? "Remove" : "Decrease",
													children: item.qty === 1 ? /* @__PURE__ */ jsx("svg", {
														className: "w-3 h-3 text-red-500",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "2.5",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
														})
													}) : /* @__PURE__ */ jsx("svg", {
														className: "w-3 h-3",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "2.5",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M20 12H4"
														})
													})
												}),
												/* @__PURE__ */ jsx("span", {
													className: "w-8 text-center text-xs font-bold text-gray-900 select-none",
													children: item.qty
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => updateQuantity(item, item.qty + 1),
													className: "w-7 h-full flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer",
													title: "Increase",
													children: /* @__PURE__ */ jsx("svg", {
														className: "w-3 h-3",
														fill: "none",
														viewBox: "0 0 24 24",
														stroke: "currentColor",
														strokeWidth: "2.5",
														children: /* @__PURE__ */ jsx("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															d: "M12 4v16m8-8H4"
														})
													})
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex flex-col items-end leading-none",
											children: [/* @__PURE__ */ jsx("span", {
												className: "font-black text-[#f15a24] text-sm",
												children: money(item.line_total)
											}), item.qty > 1 && /* @__PURE__ */ jsxs("span", {
												className: "text-[10px] font-bold text-gray-600 mt-1",
												children: [
													item.qty,
													" × ",
													money(item.unit_price)
												]
											})]
										})]
									})
								]
							})]
						}, item.key);
					})
				})
			}),
			cartItems.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: "border-t border-gray-100 p-6 bg-gray-50/50",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex justify-between items-center mb-6",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-bold text-gray-600 text-sm",
						children: "Subtotal"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-black text-[#f15a24] text-xl",
						children: money(cartSubtotal)
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ jsx(Link, {
						href: "/cart",
						onClick: onClose,
						className: "w-full bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 font-extrabold text-sm py-3.5 rounded-xl transition-colors text-center",
						children: "VIEW CART"
					}), /* @__PURE__ */ jsxs(Link, {
						href: "/checkout",
						onClick: onClose,
						className: "w-full bg-[#f15a24] hover:bg-[#d94a1a] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-[#f15a24]/20 transition-all hover:-translate-y-0.5 text-center flex items-center justify-center gap-2",
						children: ["CHECKOUT NOW", /* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.5",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M17 8l4 4m0 0l-4 4m4-4H3"
							})
						})]
					})]
				})]
			})
		]
	})] });
}
//#endregion
//#region resources/js/Components/Storefront/VisitorPopupModal.jsx
function VisitorPopupModal({ popup }) {
	if (!popup || !popup.enabled) return null;
	const [isOpen, setIsOpen] = useState(false);
	const [animating, setAnimating] = useState(false);
	useEffect(() => {
		const frequency = popup.frequency || "once_per_session";
		const sessionSeen = sessionStorage.getItem("shopzy_popup_seen");
		const localSeenTime = localStorage.getItem("shopzy_popup_seen_time");
		if (frequency === "once_per_session" && sessionSeen === "1") return;
		if (frequency === "every_24h" && localSeenTime) {
			if ((Date.now() - parseInt(localSeenTime, 10)) / 36e5 < 24) return;
		}
		const delay = Math.max(0, parseInt(popup.delay_seconds ?? 3, 10)) * 1e3;
		const timer = setTimeout(() => {
			setIsOpen(true);
			setAnimating(true);
		}, delay);
		return () => clearTimeout(timer);
	}, [popup]);
	const handleClose = () => {
		setAnimating(false);
		setTimeout(() => {
			setIsOpen(false);
		}, 200);
		sessionStorage.setItem("shopzy_popup_seen", "1");
		localStorage.setItem("shopzy_popup_seen_time", String(Date.now()));
	};
	if (!isOpen) return null;
	const hasImage = !!popup.image;
	const hasTitle = Boolean(popup.title);
	const hasText = Boolean(popup.text);
	const hasButton = Boolean(popup.btn_label);
	const destination = popup.link || "";
	const isExternal = destination.startsWith("http");
	return /* @__PURE__ */ jsxs("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": hasTitle ? "visitor-popup-title" : void 0,
		"aria-label": !hasTitle ? popup.btn_label || "Store Announcement" : void 0,
		className: `fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${animating ? "opacity-100" : "opacity-0"}`,
		children: [/* @__PURE__ */ jsx("div", {
			onClick: handleClose,
			className: "fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
		}), /* @__PURE__ */ jsxs("div", {
			className: `relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 ${animating ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}`,
			children: [
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: handleClose,
					className: "absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all shadow-md backdrop-blur-xs focus:outline-none",
					"aria-label": "Close notification popup",
					children: /* @__PURE__ */ jsx("svg", {
						className: "w-4 h-4",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2.5",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M6 18L18 6M6 6l12 12"
						})
					})
				}),
				hasImage && /* @__PURE__ */ jsx("div", {
					className: "relative w-full h-56 bg-gray-50 overflow-hidden flex items-center justify-center border-b border-gray-100",
					children: destination ? isExternal ? /* @__PURE__ */ jsx("a", {
						href: destination,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: handleClose,
						className: "block w-full h-full",
						children: /* @__PURE__ */ jsx("img", {
							src: popup.image,
							alt: popup.title || "Special Notice",
							width: "640",
							height: "640",
							decoding: "async",
							className: "w-full h-full object-cover hover:opacity-95 transition-opacity"
						})
					}) : /* @__PURE__ */ jsx(Link, {
						href: destination,
						onClick: handleClose,
						className: "block w-full h-full",
						children: /* @__PURE__ */ jsx("img", {
							src: popup.image,
							alt: popup.title || "Special Notice",
							width: "640",
							height: "640",
							decoding: "async",
							className: "w-full h-full object-cover hover:opacity-95 transition-opacity"
						})
					}) : /* @__PURE__ */ jsx("img", {
						src: popup.image,
						alt: popup.title || "Special Notice",
						width: "640",
						height: "640",
						decoding: "async",
						className: "w-full h-full object-cover"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "p-6 text-center space-y-3",
					children: [
						hasTitle && /* @__PURE__ */ jsx("h2", {
							id: "visitor-popup-title",
							className: "text-lg sm:text-xl font-black text-gray-900 leading-tight",
							children: popup.title
						}),
						hasText && /* @__PURE__ */ jsx("p", {
							className: "text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line",
							children: popup.text
						}),
						hasButton && /* @__PURE__ */ jsx("div", {
							className: "pt-2",
							children: destination ? isExternal ? /* @__PURE__ */ jsx("a", {
								href: destination,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: handleClose,
								className: "inline-flex items-center justify-center w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-orange-500/25 transition-all transform active:scale-98",
								children: popup.btn_label
							}) : /* @__PURE__ */ jsx(Link, {
								href: destination,
								onClick: handleClose,
								className: "inline-flex items-center justify-center w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-orange-500/25 transition-all transform active:scale-98",
								children: popup.btn_label
							}) : /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: handleClose,
								className: "inline-flex items-center justify-center w-full py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm rounded-2xl shadow-md transition-colors",
								children: popup.btn_label
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: handleClose,
							className: "text-xs font-medium text-gray-600 hover:text-gray-900 underline pt-1 transition-colors",
							children: "Don't show again"
						})
					]
				})
			]
		})]
	});
}
//#endregion
//#region resources/js/Components/Storefront/CategoryVectorIcon.jsx
function CategoryVectorIcon({ slug = "", name = "", className = "w-4 h-4" }) {
	const s = `${slug || ""} ${name || ""}`.toLowerCase();
	if (s.includes("fashion") || s.includes("cloth") || s.includes("dress") || s.includes("shirt") || s.includes("wear")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
		})
	});
	if (s.includes("health") || s.includes("beauty") || s.includes("cosmetic") || s.includes("skin") || s.includes("care")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
		})
	});
	if (s.includes("babi") || s.includes("baby") || s.includes("toy") || s.includes("kid") || s.includes("child")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M12 8v13m0-13V4.5a2.5 2.5 0 10-5 0V8m5 0V4.5a2.5 2.5 0 115 0V8M3 8h18v4H3V8zm2 4v9h14v-9"
		})
	});
	if (s.includes("sport") || s.includes("fit") || s.includes("gym") || s.includes("outdoor")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M8 21h8m-4-4v4m-7-9a4 4 0 008 0V4H5v4zm0 0a3 3 0 11-3-3h3zm8 0a3 3 0 103-3h-3"
		})
	});
	if (s.includes("phone") || s.includes("gadget") || s.includes("mobile") || s.includes("tech") || s.includes("electron")) return /* @__PURE__ */ jsxs("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ jsx("rect", {
			x: "5",
			y: "2",
			width: "14",
			height: "20",
			rx: "3",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M12 18h.01"
		})]
	});
	if (s.includes("fodd") || s.includes("food") || s.includes("grocer") || s.includes("eat") || s.includes("snack") || s.includes("bazar")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
		})
	});
	if (s.includes("kofi") || s.includes("coffee") || s.includes("tea") || s.includes("drink") || s.includes("beverage")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-5v2m4-2v2m4-2v2"
		})
	});
	if (s.includes("ghi") || s.includes("ghee") || s.includes("oil") || s.includes("butter") || s.includes("honey")) return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"
		})
	});
	return /* @__PURE__ */ jsx("svg", {
		className,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
		})
	});
}
//#endregion
//#region resources/js/Layouts/StorefrontLayout.jsx
function CartIcon({ count = 0, onClick }) {
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick,
		className: "relative flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-[#f15a24] transition-colors",
		"aria-label": "Cart",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative",
			children: [/* @__PURE__ */ jsxs("svg", {
				className: "h-6 w-6",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8",
				viewBox: "0 0 24 24",
				children: [
					/* @__PURE__ */ jsx("path", {
						strokeLinecap: "round",
						strokeLinejoin: "round",
						d: "M6 6h15l-1.5 9h-12L6 6Zm0 0-.7-3H3"
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: "9",
						cy: "20",
						r: "1.5"
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: "18",
						cy: "20",
						r: "1.5"
					})
				]
			}), count > 0 && /* @__PURE__ */ jsx("span", {
				className: "absolute -top-2 -right-2 grid h-4 w-4 place-items-center rounded-full bg-[#f15a24] text-[9px] font-bold text-white",
				children: count
			})]
		}), /* @__PURE__ */ jsx("span", {
			className: "text-[10px] font-semibold hidden md:block",
			children: "Cart"
		})]
	});
}
function StorefrontLayout({ children, title, description, activeCategory = null }) {
	const { props } = usePage();
	const { auth, app, flash, cartCount = 0, categories = [], hasFlashSale = false, promoEnabled = true, promoText = "", promoLink = "", popup } = props;
	const cleanPromoText = typeof promoText === "string" ? promoText.trim() : "";
	const safePromoLink = typeof promoLink === "string" && (/^https?:\/\//i.test(promoLink.trim()) || /^\/(?!\/)/.test(promoLink.trim())) ? promoLink.trim() : "";
	const showAnnouncementBar = Boolean(promoEnabled) && cleanPromoText !== "";
	const headerTemplate = app?.header_template || app?.settings?.header_template || "modern_tabbed";
	const headerNavBg = app?.header_nav_bg || app?.settings?.header_nav_bg || (headerTemplate === "classic_dark" ? "#0A2A22" : "#ffffff");
	const headerNavText = app?.header_nav_text || app?.settings?.header_nav_text || (headerTemplate === "classic_dark" ? "#ffffff" : "#374151");
	const headerNavHover = app?.header_nav_hover || app?.settings?.header_nav_hover || (headerTemplate === "classic_dark" ? "#fbbf24" : "var(--brand-primary, #f15a24)");
	const rawCategories = categories || [];
	const categoryList = Array.isArray(rawCategories) ? rawCategories : typeof rawCategories === "object" && rawCategories !== null ? Object.values(rawCategories) : [];
	const footerCreditEnabled = app?.settings?.footer_credit_enabled !== false && app?.settings?.footer_credit_enabled !== "0";
	const footerCreditPrefix = app?.settings?.footer_credit_prefix || "DESIGNED BY";
	const footerCreditName = app?.settings?.footer_credit_name || "PROJOSS";
	const footerCreditUrl = app?.settings?.footer_credit_url || "https://projoss.com/";
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [searchQ, setSearchQ] = useState("");
	const [cartOpen, setCartOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [chatOpen, setChatOpen] = useState(false);
	const chatRef = useRef(null);
	const [catMenuOpen, setCatMenuOpen] = useState(false);
	const catMenuRef = useRef(null);
	useEffect(() => {
		const handleCatClickOutside = (e) => {
			if (catMenuRef.current && !catMenuRef.current.contains(e.target)) setCatMenuOpen(false);
		};
		if (catMenuOpen) document.addEventListener("mousedown", handleCatClickOutside);
		return () => document.removeEventListener("mousedown", handleCatClickOutside);
	}, [catMenuOpen]);
	const chatSettings = app?.settings || {};
	const hasWhatsapp = !!chatSettings.whatsapp_number;
	const hasCall = !!chatSettings.call_number;
	const hasMessenger = !!chatSettings.messenger_page;
	const showChat = chatSettings.chat_enabled !== false && (hasWhatsapp || hasCall || hasMessenger);
	const getMessengerUrl = (page) => {
		if (!page) return "#";
		if (page.startsWith("http")) return page;
		return `https://m.me/${page}`;
	};
	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	useEffect(() => {
		if (flash?.cart_open) setCartOpen(true);
	}, [flash]);
	useEffect(() => {
		const handleKeyDown = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key === "k") {
				e.preventDefault();
				document.getElementById("desktop-search")?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);
	const handleSearch = (e) => {
		e.preventDefault();
		window.location.href = `/shop${searchQ ? "?q=" + encodeURIComponent(searchQ) : ""}`;
	};
	const handleLogout = (e) => {
		e.preventDefault();
		router.post("/logout");
	};
	const metaDesc = description || app?.meta_description || "";
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		title || metaDesc ? /* @__PURE__ */ jsx(Head, {
			title: title || void 0,
			children: metaDesc && /* @__PURE__ */ jsx("meta", {
				"head-key": "description",
				name: "description",
				content: metaDesc
			})
		}) : null,
		showAnnouncementBar && /* @__PURE__ */ jsx("div", {
			className: "hidden md:block bg-[#f1f3f5] text-gray-700 text-xs border-b border-gray-200",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-end h-9 gap-4",
				children: safePromoLink ? /* @__PURE__ */ jsx("a", {
					href: safePromoLink,
					className: "hover:text-[#f15a24] mr-auto font-medium",
					dangerouslySetInnerHTML: { __html: cleanPromoText }
				}) : /* @__PURE__ */ jsx("span", {
					className: "mr-auto font-medium text-gray-700",
					dangerouslySetInnerHTML: { __html: cleanPromoText }
				})
			})
		}),
		/* @__PURE__ */ jsxs("header", {
			className: `sticky z-40 transition-all duration-300 ${isScrolled ? "top-0 sm:top-4 px-0 sm:px-4 lg:px-8 mb-4 pointer-events-none" : "top-0 px-0"}`,
			children: [/* @__PURE__ */ jsx("div", {
				className: `mx-auto max-w-7xl transition-all duration-300 ${isScrolled ? "bg-white/70 sm:bg-white/60 backdrop-blur-xl sm:border border-white/50 sm:shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:rounded-[2rem] px-4 md:px-6 pointer-events-auto border-b sm:border-b-0 border-gray-100" : "bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8"}`,
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex h-16 md:h-20 items-center justify-between gap-4 md:gap-6 lg:gap-10",
					children: [
						/* @__PURE__ */ jsx("button", {
							onClick: () => setMenuOpen(true),
							className: "md:hidden p-2 -ml-2 text-gray-800",
							"aria-label": "Menu",
							children: /* @__PURE__ */ jsx("svg", {
								className: "h-6 w-6",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									d: "M4 7h16M4 12h16M4 17h16"
								})
							})
						}),
						/* @__PURE__ */ jsx("a", {
							href: "/",
							className: "flex items-center gap-2 shrink-0 flex-1 md:flex-none justify-center md:justify-start",
							"aria-label": `${app?.name || "Store"} Home`,
							children: app?.logo_url ? /* @__PURE__ */ jsx("img", {
								src: app.logo_url,
								srcSet: app?.logo_mobile_url && (app?.logo_meta?.w || 512) > 192 ? `${app.logo_mobile_url} 192w, ${app.logo_url} ${app?.logo_meta?.w || 512}w` : void 0,
								sizes: app?.logo_mobile_url && (app?.logo_meta?.w || 512) > 192 ? `(max-width: 768px) 120px, ${app?.logo_meta?.header_w || 145}px` : void 0,
								alt: app?.name || "Logo",
								width: app?.logo_meta?.header_w || 137,
								height: "56",
								decoding: "async",
								className: "h-11 sm:h-12 md:h-14 w-auto max-w-[170px] sm:max-w-[200px] md:max-w-[220px] object-contain"
							}) : /* @__PURE__ */ jsx("span", {
								className: "text-[#f15a24] font-black text-2xl tracking-tight",
								children: app?.name || "Projoss"
							})
						}),
						/* @__PURE__ */ jsx("form", {
							onSubmit: handleSearch,
							className: "hidden md:flex flex-1 max-w-2xl min-w-0 group relative",
							role: "search",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex w-full items-center rounded-full bg-white/80 border border-gray-200/60 focus-within:border-[#f15a24] focus-within:ring-1 focus-within:ring-[#f15a24]/20 overflow-hidden transition-all shadow-sm h-11 pl-4 pr-2",
								children: [
									/* @__PURE__ */ jsxs("svg", {
										"aria-hidden": "true",
										className: "h-5 w-5 text-gray-500 shrink-0",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										viewBox: "0 0 24 24",
										children: [/* @__PURE__ */ jsx("circle", {
											cx: "11",
											cy: "11",
											r: "7"
										}), /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											d: "m20 20-3-3"
										})]
									}),
									/* @__PURE__ */ jsx("input", {
										id: "desktop-search",
										type: "text",
										value: searchQ,
										onChange: (e) => setSearchQ(e.target.value),
										"aria-label": "Search products",
										placeholder: "What are you looking for?",
										className: "flex-1 h-full px-3 text-sm bg-transparent border-none focus:outline-none focus:ring-0 text-gray-800 placeholder-gray-500"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "hidden lg:flex items-center gap-1 shrink-0 bg-white px-2 py-1.5 rounded-full border border-gray-100 shadow-sm",
										children: [/* @__PURE__ */ jsx("kbd", {
											className: "inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-gray-500 bg-gray-50 border border-gray-200 rounded",
											children: "⌘"
										}), /* @__PURE__ */ jsx("kbd", {
											className: "inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-gray-500 bg-gray-50 border border-gray-200 rounded",
											children: "K"
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-4 md:gap-6 shrink-0",
							children: [
								/* @__PURE__ */ jsx("button", {
									onClick: () => setSearchOpen(!searchOpen),
									className: "md:hidden p-2 text-gray-800",
									"aria-label": "Search",
									children: /* @__PURE__ */ jsxs("svg", {
										className: "h-6 w-6",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										viewBox: "0 0 24 24",
										children: [/* @__PURE__ */ jsx("circle", {
											cx: "11",
											cy: "11",
											r: "7"
										}), /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											d: "m20 20-3-3"
										})]
									})
								}),
								/* @__PURE__ */ jsxs(Link, {
									href: "/track",
									className: "hidden md:flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-[#f15a24] transition-colors group",
									children: [/* @__PURE__ */ jsxs("svg", {
										className: "h-6 w-6",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										viewBox: "0 0 24 24",
										children: [/* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
										}), /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
										})]
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[10px] font-semibold",
										children: "Track Order"
									})]
								}),
								auth?.user ? /* @__PURE__ */ jsxs("div", {
									className: "hidden md:block relative group",
									children: [/* @__PURE__ */ jsxs("button", {
										type: "button",
										"aria-label": `${auth.user.name.split(" ")[0]} account menu`,
										className: "flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-[#f15a24] transition-colors",
										children: [/* @__PURE__ */ jsxs("svg", {
											className: "h-6 w-6",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.8",
											viewBox: "0 0 24 24",
											children: [/* @__PURE__ */ jsx("circle", {
												cx: "12",
												cy: "8",
												r: "4"
											}), /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M4 21v-1a8 8 0 0116 0v1"
											})]
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[10px] font-semibold truncate max-w-[60px]",
											children: auth.user.name.split(" ")[0]
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "absolute right-0 top-full pt-2 hidden group-hover:block z-50",
										children: /* @__PURE__ */ jsxs("div", {
											className: "bg-white rounded-xl shadow-xl border border-gray-100 min-w-[180px] py-2",
											children: [
												/* @__PURE__ */ jsx(Link, {
													href: "/account",
													className: "flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50",
													children: "My Account"
												}),
												/* @__PURE__ */ jsx(Link, {
													href: "/account?tab=orders",
													className: "flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50",
													children: "My Orders"
												}),
												/* @__PURE__ */ jsx("hr", { className: "my-1 border-gray-100" }),
												/* @__PURE__ */ jsx("button", {
													onClick: handleLogout,
													className: "flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50",
													children: "Logout"
												})
											]
										})
									})]
								}) : /* @__PURE__ */ jsxs(Link, {
									href: "/login",
									className: "hidden md:flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-[#f15a24] transition-colors",
									children: [/* @__PURE__ */ jsxs("svg", {
										className: "h-6 w-6",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										viewBox: "0 0 24 24",
										children: [/* @__PURE__ */ jsx("circle", {
											cx: "12",
											cy: "8",
											r: "4"
										}), /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M4 21v-1a8 8 0 0116 0v1"
										})]
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[10px] font-semibold",
										children: "Sign In"
									})]
								}),
								/* @__PURE__ */ jsxs(Link, {
									href: "/wishlist",
									className: "hidden md:flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-[#f15a24] transition-colors",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "h-6 w-6",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
										})
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[10px] font-semibold",
										children: "Wishlist"
									})]
								}),
								/* @__PURE__ */ jsx(CartIcon, {
									count: cartCount,
									onClick: () => setCartOpen(true)
								})
							]
						})
					]
				})
			}), searchOpen && /* @__PURE__ */ jsx("div", {
				className: "md:hidden border-t border-gray-100 bg-white px-4 py-3 shadow-sm",
				children: /* @__PURE__ */ jsxs("form", {
					onSubmit: handleSearch,
					role: "search",
					className: "flex items-center rounded-lg bg-gray-100/80 border border-gray-200 focus-within:border-[#f15a24] focus-within:bg-white overflow-hidden transition-all",
					children: [/* @__PURE__ */ jsx("input", {
						type: "text",
						value: searchQ,
						onChange: (e) => setSearchQ(e.target.value),
						"aria-label": "Search products",
						placeholder: `Search in ${app?.name || "store"}...`,
						className: "flex-1 min-w-0 h-10 px-4 text-sm bg-transparent border-none focus:outline-none focus:ring-0",
						autoFocus: true
					}), /* @__PURE__ */ jsx("button", {
						type: "submit",
						"aria-label": "Submit search",
						className: "shrink-0 h-10 px-4 text-gray-600 hover:text-[#f15a24] flex items-center justify-center",
						children: /* @__PURE__ */ jsxs("svg", {
							className: "h-5 w-5",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							viewBox: "0 0 24 24",
							children: [/* @__PURE__ */ jsx("circle", {
								cx: "11",
								cy: "11",
								r: "7"
							}), /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								d: "m20 20-3-3"
							})]
						})
					})]
				})
			})]
		}),
		headerTemplate === "classic_dark" && categoryList.length > 0 && (() => {
			const primaryCats = categoryList.slice(0, 6);
			const overflowCats = categoryList.slice(6);
			const getChildren = (cat) => cat.children ? Array.isArray(cat.children) ? cat.children : Object.values(cat.children) : [];
			return /* @__PURE__ */ jsx("div", {
				className: "hidden lg:block header-nav-template-2 header-category-bar shadow-xs relative z-30",
				style: { backgroundColor: headerNavBg },
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 min-h-[44px] text-[13px] font-semibold",
					style: { color: headerNavText },
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-x-6 min-w-0",
						children: [primaryCats.map((cat) => {
							const subCats = getChildren(cat);
							return /* @__PURE__ */ jsxs("div", {
								className: "relative group h-full flex items-center shrink-0",
								children: [/* @__PURE__ */ jsxs("a", {
									href: `/category/${cat.slug}`,
									style: { color: activeCategory?.id === cat.id ? headerNavHover : headerNavText },
									className: `cat-nav-link flex items-center gap-1.5 whitespace-nowrap transition-colors py-3 hover:opacity-90 ${activeCategory?.id === cat.id ? "font-bold" : ""}`,
									children: [/* @__PURE__ */ jsx("span", {
										className: "truncate max-w-[170px]",
										children: cat.name
									}), subCats.length > 0 && /* @__PURE__ */ jsx("svg", {
										className: "w-3.5 h-3.5 opacity-75 shrink-0",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2.5",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ jsx("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M19 9l-7 7-7-7"
										})
									})]
								}), subCats.length > 0 && /* @__PURE__ */ jsx("div", {
									className: "subcat-flyout absolute left-0 top-[100%] hidden group-hover:block z-[999] min-w-[220px] pt-1",
									children: /* @__PURE__ */ jsx("div", {
										className: "bg-white rounded-xl shadow-xl border border-gray-100 py-2 flex flex-col relative before:absolute before:-top-4 before:left-0 before:w-full before:h-4 before:bg-transparent",
										children: subCats.map((child) => /* @__PURE__ */ jsx("a", {
											href: `/category/${child.slug}`,
											className: "px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:text-[var(--brand-primary,#f15a24)] hover:bg-orange-50 transition-colors",
											children: child.name
										}, child.id))
									})
								})]
							}, cat.id);
						}), overflowCats.length > 0 && /* @__PURE__ */ jsxs("div", {
							className: "relative group h-full flex items-center shrink-0",
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								style: { color: headerNavText },
								className: "cat-nav-link flex items-center gap-1.5 whitespace-nowrap transition-colors py-3 hover:opacity-90",
								children: [/* @__PURE__ */ jsx("span", { children: "More Categories" }), /* @__PURE__ */ jsx("svg", {
									className: "w-3.5 h-3.5 opacity-75",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.5",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M19 9l-7 7-7-7"
									})
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "subcat-flyout absolute left-0 top-[100%] hidden group-hover:block z-[999] min-w-[240px] pt-1",
								children: /* @__PURE__ */ jsx("div", {
									className: "bg-white rounded-xl shadow-xl border border-gray-100 py-2 max-h-[70vh] overflow-y-auto flex flex-col",
									children: overflowCats.map((cat) => /* @__PURE__ */ jsxs("a", {
										href: `/category/${cat.slug}`,
										className: `px-4 py-2.5 text-[13px] font-semibold hover:text-[var(--brand-primary,#f15a24)] hover:bg-orange-50 transition-colors flex items-center justify-between gap-2 ${activeCategory?.id === cat.id ? "text-[var(--brand-primary,#f15a24)] bg-orange-50/50" : "text-gray-700"}`,
										children: [/* @__PURE__ */ jsx("span", {
											className: "truncate",
											children: cat.name
										}), cat.products_count > 0 && /* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-medium text-gray-600 shrink-0",
											children: cat.products_count
										})]
									}, cat.id))
								})
							})]
						})]
					}), hasFlashSale && /* @__PURE__ */ jsxs("a", {
						href: "/shop?flash=1",
						style: { color: headerNavText },
						className: "cat-nav-link ml-auto flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors py-3 font-bold hover:opacity-90",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4 text-amber-300 shrink-0",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.2",
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M13 10V3L4 14h7v7l9-11h-7z"
							})
						}), /* @__PURE__ */ jsx("span", { children: "Offer Zone" })]
					})]
				})
			});
		})(),
		headerTemplate !== "classic_dark" && /* @__PURE__ */ jsx("nav", {
			className: "hidden lg:block bg-white border-b border-gray-200/80 relative z-30",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-[44px]",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex items-center",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative group/cat shrink-0",
						ref: catMenuRef,
						children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setCatMenuOpen(!catMenuOpen),
							className: `flex items-center gap-2.5 px-4 h-11 rounded-t-lg bg-[#f0f2f5] hover:bg-gray-200/80 text-gray-800 text-[13px] font-bold tracking-wider uppercase transition-colors select-none ${catMenuOpen ? "bg-gray-200/90" : ""}`,
							children: [
								/* @__PURE__ */ jsx("svg", {
									className: "w-4 h-4 text-gray-700",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M4 6.5h16M4 12h16M4 17.5h16"
									})
								}),
								/* @__PURE__ */ jsx("span", { children: "CATEGORIES" }),
								/* @__PURE__ */ jsx("svg", {
									className: `w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${catMenuOpen ? "rotate-180" : "group-hover/cat:rotate-180"}`,
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.5",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M19 9l-7 7-7-7"
									})
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							className: `absolute left-0 top-full z-[100] min-w-[260px] pt-1 transition-all duration-150 ${catMenuOpen ? "block" : "hidden group-hover/cat:block"}`,
							children: /* @__PURE__ */ jsx("div", {
								className: "bg-white rounded-b-xl rounded-tr-xl shadow-2xl border border-gray-100 py-2 flex flex-col divide-y divide-gray-50/80",
								children: categoryList.length > 0 ? categoryList.map((cat) => /* @__PURE__ */ jsxs("div", {
									className: "relative group/sub",
									children: [/* @__PURE__ */ jsxs("a", {
										href: `/category/${cat.slug}`,
										className: `flex items-center justify-between px-4 py-2.5 text-[13px] font-medium text-gray-700 hover:text-[var(--brand-primary,#f15a24)] hover:bg-orange-50/50 transition-colors ${activeCategory?.id === cat.id ? "text-[var(--brand-primary,#f15a24)] bg-orange-50/50 font-semibold" : ""}`,
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ jsx("span", {
												className: "w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-sm shrink-0 overflow-hidden text-gray-600",
												children: cat.image ? /* @__PURE__ */ jsx("img", {
													src: imageUrl(cat.image),
													alt: cat.name,
													width: "28",
													height: "28",
													loading: "lazy",
													decoding: "async",
													className: "w-full h-full object-cover"
												}) : cat.icon ? /* @__PURE__ */ jsx("span", {
													"aria-hidden": "true",
													className: "text-base leading-none",
													children: cat.icon
												}) : /* @__PURE__ */ jsx(CategoryVectorIcon, {
													slug: cat.slug,
													name: cat.name,
													className: "w-4 h-4 text-gray-600 group-hover/sub:text-[var(--brand-primary,#f15a24)]"
												})
											}), /* @__PURE__ */ jsx("span", {
												className: "truncate max-w-[170px]",
												children: cat.name
											})]
										}), cat.children && (Array.isArray(cat.children) ? cat.children.length > 0 : Object.keys(cat.children).length > 0) && /* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-gray-400 group-hover/sub:text-[var(--brand-primary,#f15a24)] shrink-0 transition-transform group-hover/sub:translate-x-0.5",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											viewBox: "0 0 24 24",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M9 5l7 7-7 7"
											})
										})]
									}), cat.children && (Array.isArray(cat.children) ? cat.children.length > 0 : Object.keys(cat.children).length > 0) && /* @__PURE__ */ jsx("div", {
										className: "absolute left-full top-0 pl-1.5 hidden group-hover/sub:block z-[101] min-w-[220px]",
										children: /* @__PURE__ */ jsx("div", {
											className: "bg-white rounded-xl shadow-2xl border border-gray-100 py-2 flex flex-col",
											children: (Array.isArray(cat.children) ? cat.children : Object.values(cat.children)).map((child) => /* @__PURE__ */ jsx("a", {
												href: `/category/${child.slug}`,
												className: "px-4 py-2 text-[13px] font-medium text-gray-600 hover:text-[var(--brand-primary,#f15a24)] hover:bg-gray-50 transition-colors",
												children: child.name
											}, child.id))
										})
									})]
								}, cat.id)) : /* @__PURE__ */ jsx("div", {
									className: "px-4 py-3 text-xs text-gray-400",
									children: "No categories found"
								})
							})
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center text-[13px] font-semibold text-gray-600 tracking-wider ml-5",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "hover:text-[var(--brand-primary,#f15a24)] transition-colors py-2 px-1",
								children: "HOME"
							}),
							/* @__PURE__ */ jsx("span", { className: "h-3.5 w-px bg-gray-200 mx-3 select-none" }),
							/* @__PURE__ */ jsx(Link, {
								href: "/shop",
								className: "hover:text-[var(--brand-primary,#f15a24)] transition-colors py-2 px-1",
								children: "SHOP"
							}),
							/* @__PURE__ */ jsx("span", { className: "h-3.5 w-px bg-gray-200 mx-3 select-none" }),
							/* @__PURE__ */ jsx(Link, {
								href: "/best-selling",
								className: "hover:text-[var(--brand-primary,#f15a24)] transition-colors py-2 px-1",
								children: "BEST SELLING"
							}),
							/* @__PURE__ */ jsx("span", { className: "h-3.5 w-px bg-gray-200 mx-3 select-none" }),
							/* @__PURE__ */ jsx(Link, {
								href: "/new-arrivals",
								className: "hover:text-[var(--brand-primary,#f15a24)] transition-colors py-2 px-1",
								children: "NEW ARRIVALS"
							}),
							/* @__PURE__ */ jsx("span", { className: "h-3.5 w-px bg-gray-200 mx-3 select-none" }),
							/* @__PURE__ */ jsx(Link, {
								href: "/brands",
								className: "hover:text-[var(--brand-primary,#f15a24)] transition-colors py-2 px-1",
								children: "BRANDS"
							}),
							/* @__PURE__ */ jsx("span", { className: "h-3.5 w-px bg-gray-200 mx-3 select-none" }),
							/* @__PURE__ */ jsxs(Link, {
								href: "/shop?flash=1",
								className: "flex items-center gap-1.5 hover:text-rose-600 transition-colors py-2 px-1 group/hot",
								children: [/* @__PURE__ */ jsx("span", {
									className: "w-5 h-5 rounded-full bg-gradient-to-tr from-rose-500 to-red-500 text-white flex items-center justify-center shadow-xs shrink-0 group-hover/hot:scale-110 transition-transform",
									children: /* @__PURE__ */ jsx("svg", {
										className: "w-3 h-3 fill-current",
										viewBox: "0 0 20 20",
										children: /* @__PURE__ */ jsx("path", {
											fillRule: "evenodd",
											d: "M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.527.82-1.173 1.559-1.874 2.257C6.808 6.74 5 8.788 5 11.5 5 15.09 7.91 18 11.5 18s6.5-2.91 6.5-6.5c0-2.433-1.071-4.225-2.316-5.592a17.65 17.65 0 01-1.789-2.28 1 1 0 00-1.5-.075zm-3.056 9.043c-.07-.35-.297-.68-.6-.88-.415-.27-.923-.27-1.33 0-.41.27-.61.73-.55 1.22.12 1.05 1.02 1.87 2.1 1.87.21 0 .42-.03.62-.09.33-.1.59-.34.7-.66.11-.32.06-.67-.14-.94-.23-.31-.56-.47-.8-.52z",
											clipRule: "evenodd"
										})
									})
								}), /* @__PURE__ */ jsx("span", {
									className: "font-bold text-gray-800 group-hover/hot:text-rose-600 transition-colors",
									children: "HOT OFFER"
								})]
							})
						]
					})]
				})
			})
		}),
		flash?.status && /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white border border-green-200 text-green-700 text-sm font-semibold px-4 py-3 rounded-lg shadow-sm flex items-center gap-2",
				children: [/* @__PURE__ */ jsx("svg", {
					className: "h-5 w-5 text-green-500",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					viewBox: "0 0 24 24",
					children: /* @__PURE__ */ jsx("path", {
						strokeLinecap: "round",
						strokeLinejoin: "round",
						d: "M5 13l4 4L19 7"
					})
				}), flash.status]
			})
		}),
		menuOpen && /* @__PURE__ */ jsxs("div", {
			className: "fixed inset-0 z-[60] lg:hidden",
			children: [/* @__PURE__ */ jsx("div", {
				className: "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity",
				onClick: () => setMenuOpen(false)
			}), /* @__PURE__ */ jsxs("div", {
				className: "absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white flex flex-col shadow-2xl overflow-hidden",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "h-16 flex items-center justify-between px-5 border-b bg-gray-50",
						children: [/* @__PURE__ */ jsx("div", {
							className: "flex items-center gap-2 font-black text-xl text-[#f15a24]",
							children: app?.logo_url ? /* @__PURE__ */ jsx("img", {
								src: app.logo_url,
								alt: app?.name || "Store logo",
								width: "88",
								height: "36",
								decoding: "async",
								className: "h-9 w-auto max-w-[160px] object-contain"
							}) : app?.name || "Projoss"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setMenuOpen(false),
							"aria-label": "Close navigation menu",
							className: "p-2 -mr-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-200 transition-colors",
							children: /* @__PURE__ */ jsx("svg", {
								"aria-hidden": "true",
								width: "24",
								height: "24",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								strokeLinecap: "round",
								children: /* @__PURE__ */ jsx("path", { d: "M18 6L6 18M6 6l12 12" })
							})
						})]
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: "flex-1 overflow-y-auto py-2",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "px-4 py-2 text-xs font-bold text-gray-600 uppercase tracking-wider",
								children: "Main Menu"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Home"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/shop",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Shop"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/best-selling",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Best Selling"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/new-arrivals",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "New Arrivals"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/brands",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Brands"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/shop?flash=1",
								className: "flex items-center px-6 py-3 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors font-semibold",
								children: "Hot Offer"
							}),
							categoryList.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
								className: "px-4 py-4 mt-2 text-xs font-bold text-gray-600 uppercase tracking-wider border-t border-gray-100",
								children: "Categories"
							}), categoryList.map((cat) => /* @__PURE__ */ jsxs("a", {
								href: `/category/${cat.slug}`,
								className: "flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors rounded-lg mx-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "w-9 h-9 shrink-0 rounded-xl overflow-hidden bg-gray-100 ring-1 ring-gray-200 flex items-center justify-center text-gray-600",
									children: cat.image ? /* @__PURE__ */ jsx("img", {
										src: imageUrl(cat.image),
										alt: cat.name,
										width: "36",
										height: "36",
										loading: "lazy",
										decoding: "async",
										className: "w-full h-full object-cover"
									}) : cat.icon ? /* @__PURE__ */ jsx("span", {
										"aria-hidden": "true",
										className: "text-lg leading-none",
										children: cat.icon
									}) : /* @__PURE__ */ jsx(CategoryVectorIcon, {
										slug: cat.slug,
										name: cat.name,
										className: "w-5 h-5 text-gray-600"
									})
								}), /* @__PURE__ */ jsx("span", { children: cat.name })]
							}, cat.id))] }),
							/* @__PURE__ */ jsx("div", {
								className: "px-4 py-4 mt-2 text-xs font-bold text-gray-600 uppercase tracking-wider border-t border-gray-100",
								children: "Support"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/contact",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Contact Us"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/track",
								className: "flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:text-[#f15a24] hover:bg-orange-50 transition-colors",
								children: "Track Order"
							})
						]
					}),
					!auth?.user ? /* @__PURE__ */ jsx("div", {
						className: "p-5 border-t border-gray-100 bg-gray-50",
						children: /* @__PURE__ */ jsx("a", {
							href: "/login",
							className: "flex items-center justify-center w-full py-3 bg-[#f15a24] hover:bg-[#e04708] text-white font-bold rounded-xl transition-colors shadow-sm",
							children: "Sign In / Register"
						})
					}) : /* @__PURE__ */ jsxs("div", {
						className: "p-5 border-t border-gray-100 bg-gray-50 space-y-3",
						children: [/* @__PURE__ */ jsx("a", {
							href: "/account",
							className: "flex items-center justify-center w-full py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:border-[#f15a24] hover:text-[#f15a24] transition-colors",
							children: "My Account"
						}), /* @__PURE__ */ jsx("button", {
							onClick: handleLogout,
							className: "flex w-full items-center justify-center py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors",
							children: "Logout"
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ jsx("main", {
			className: "bg-[#f8f9fa] min-h-screen pb-[70px] md:pb-0",
			children
		}),
		/* @__PURE__ */ jsx("footer", {
			className: "bg-transparent pb-8 pt-4 mb-[60px] md:mb-0",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-3xl border border-gray-100 shadow-sm px-6 sm:px-10 py-12 lg:py-16",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ jsx("a", {
									href: "/",
									"aria-label": `${app?.name || "Store"} Home`,
									className: "inline-flex items-center gap-2 mb-5",
									children: app?.logo_url ? /* @__PURE__ */ jsx("img", {
										src: app.logo_url,
										srcSet: app?.logo_mobile_url && (app?.logo_meta?.w || 512) > 192 ? `${app.logo_mobile_url} 192w, ${app.logo_url} ${app?.logo_meta?.w || 512}w` : void 0,
										sizes: app?.logo_mobile_url && (app?.logo_meta?.w || 512) > 192 ? `(max-width: 768px) 120px, ${app?.logo_meta?.footer_w || 125}px` : void 0,
										alt: `${app?.name || "Store"} logo`,
										width: app?.logo_meta?.footer_w || 122,
										height: "48",
										loading: "lazy",
										decoding: "async",
										className: "h-12 w-auto max-w-[200px] object-contain"
									}) : /* @__PURE__ */ jsx("span", {
										className: "text-[#f15a24] font-black text-xl",
										children: app?.name
									})
								}), /* @__PURE__ */ jsx("p", {
									className: "text-gray-600 text-sm leading-relaxed max-w-md",
									children: app?.settings?.footer_text || app?.footer_text || "Your one-stop marketplace for quality products at great prices. We deliver the best items directly to your doorstep with care."
								})]
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								className: "font-bold text-gray-900 text-base mb-5 uppercase tracking-wider",
								children: "Quick Links"
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-3 text-sm text-gray-600",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/shop",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Shop All"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/contact",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Contact Us"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/track",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Track Order"
									}) })
								]
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								className: "font-bold text-gray-900 text-base mb-5 uppercase tracking-wider",
								children: "Legal & Policy"
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-3 text-sm text-gray-600",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/terms",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Terms & Conditions"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/privacy",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Privacy Policy"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "/refund-policy",
										className: "hover:text-[#f15a24] transition-colors",
										children: "Refund Policy"
									}) })
								]
							})] })
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "border-t border-gray-100 mt-12 pt-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("p", {
							className: "text-gray-600 text-sm font-medium",
							children: [
								"© ",
								(/* @__PURE__ */ new Date()).getFullYear(),
								" ",
								app?.name || "Projoss",
								". All rights reserved."
							]
						}), footerCreditEnabled && /* @__PURE__ */ jsxs("a", {
							href: footerCreditUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-2 border border-gray-100 bg-white rounded-full px-3 py-1.5 shadow-sm hover:shadow-md hover:border-gray-200 transition-all",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-[11px] font-extrabold text-slate-600 tracking-wider",
								children: footerCreditPrefix
							}), /* @__PURE__ */ jsx("span", {
								style: { backgroundColor: "var(--brand-primary-contrast, #9f490e)" },
								className: "text-white text-[11px] font-extrabold px-3 py-1 rounded-full tracking-wider",
								children: footerCreditName
							})]
						})]
					})]
				})
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			style: { backgroundColor: "var(--brand-primary-contrast, #9f490e)" },
			className: "md:hidden fixed bottom-0 left-0 right-0 text-white flex justify-around items-center h-[60px] z-[45] shadow-[0_-4px_10px_rgba(0,0,0,0.1)] pb-safe",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/",
					className: "flex flex-col items-center justify-center w-full h-full text-white hover:bg-black/15 transition-colors",
					children: [/* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "h-5 w-5 mb-1",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
						})
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-bold tracking-wide",
						children: "Home"
					})]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setMenuOpen(true),
					className: "flex flex-col items-center justify-center w-full h-full text-white hover:bg-black/15 transition-colors",
					children: [/* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "h-5 w-5 mb-1",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M4 6h16M4 12h16M4 18h16"
						})
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-bold tracking-wide",
						children: "Menu"
					})]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setCartOpen(true),
					className: "flex flex-col items-center justify-center w-full h-full text-white hover:bg-black/15 transition-colors relative",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ jsx("svg", {
							"aria-hidden": "true",
							className: "h-5 w-5 mb-1",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
							})
						}), cartCount > 0 && /* @__PURE__ */ jsx("span", {
							className: "absolute -top-1 -right-2 bg-black text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full",
							children: cartCount
						})]
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-bold tracking-wide",
						children: "Cart"
					})]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setSearchOpen(true);
						window.scrollTo({
							top: 0,
							behavior: "smooth"
						});
					},
					className: "flex flex-col items-center justify-center w-full h-full text-white hover:bg-black/15 transition-colors",
					children: [/* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "h-5 w-5 mb-1",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						})
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-bold tracking-wide",
						children: "Search"
					})]
				}),
				/* @__PURE__ */ jsxs("a", {
					href: auth?.user ? "/account" : "/login",
					className: "flex flex-col items-center justify-center w-full h-full text-white hover:bg-black/15 transition-colors",
					children: [/* @__PURE__ */ jsx("svg", {
						"aria-hidden": "true",
						className: "h-5 w-5 mb-1",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
						})
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-bold tracking-wide",
						children: "Account"
					})]
				})
			]
		}),
		/* @__PURE__ */ jsx(CartDrawer, {
			isOpen: cartOpen,
			onClose: () => setCartOpen(false)
		}),
		showChat && /* @__PURE__ */ jsxs("div", {
			ref: chatRef,
			className: "fixed bottom-[80px] right-4 md:bottom-6 md:right-6 z-[999] flex flex-col items-end gap-2",
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "10px",
					alignItems: "flex-end",
					overflow: "hidden",
					maxHeight: chatOpen ? "300px" : "0",
					opacity: chatOpen ? 1 : 0,
					transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease"
				},
				children: [
					hasWhatsapp && /* @__PURE__ */ jsxs("a", {
						href: `https://wa.me/${chatSettings.whatsapp_number.replace(/[^0-9]/g, "")}`,
						target: "_blank",
						rel: "noopener noreferrer",
						title: "Chat on WhatsApp",
						className: "group flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("span", {
							className: "bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
							children: "WhatsApp"
						}), /* @__PURE__ */ jsx("div", {
							className: "w-12 h-12 rounded-full shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95",
							style: { background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" },
							children: /* @__PURE__ */ jsx("svg", {
								viewBox: "0 0 32 32",
								className: "w-6 h-6",
								fill: "white",
								xmlns: "http://www.w3.org/2000/svg",
								children: /* @__PURE__ */ jsx("path", { d: "M16 2C8.28 2 2 8.28 2 16c0 2.44.65 4.73 1.78 6.72L2 30l7.52-1.74A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.5a11.43 11.43 0 01-5.86-1.62l-.42-.25-4.46 1.03 1.06-4.35-.28-.45A11.47 11.47 0 014.5 16C4.5 9.6 9.6 4.5 16 4.5S27.5 9.6 27.5 16 22.4 27.5 16 27.5zm6.29-8.56c-.34-.17-2.03-1-2.35-1.11-.32-.12-.55-.17-.78.17-.23.34-.9 1.11-1.1 1.34-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.12-.23.06-.43-.03-.6-.09-.17-.78-1.88-1.07-2.57-.28-.68-.57-.58-.78-.59h-.66c-.23 0-.6.09-.91.43-.31.34-1.2 1.17-1.2 2.86s1.23 3.32 1.4 3.55c.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.13.66-.1 2.03-.83 2.32-1.63.29-.8.29-1.49.2-1.63-.09-.14-.32-.23-.66-.4z" })
							})
						})]
					}),
					hasCall && /* @__PURE__ */ jsxs("a", {
						href: `tel:${chatSettings.call_number}`,
						title: "Call us",
						className: "group flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("span", {
							className: "bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
							children: "Call Now"
						}), /* @__PURE__ */ jsx("div", {
							className: "w-12 h-12 rounded-full shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95",
							style: { background: "linear-gradient(135deg, #34d399 0%, #059669 100%)" },
							children: /* @__PURE__ */ jsx("svg", {
								viewBox: "0 0 24 24",
								className: "w-6 h-6",
								fill: "white",
								xmlns: "http://www.w3.org/2000/svg",
								children: /* @__PURE__ */ jsx("path", { d: "M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6.5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" })
							})
						})]
					}),
					hasMessenger && /* @__PURE__ */ jsxs("a", {
						href: getMessengerUrl(chatSettings.messenger_page),
						target: "_blank",
						rel: "noopener noreferrer",
						title: "Chat on Messenger",
						className: "group flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("span", {
							className: "bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
							children: "Messenger"
						}), /* @__PURE__ */ jsx("div", {
							className: "w-12 h-12 rounded-full shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95",
							style: { background: "linear-gradient(135deg, #0084ff 0%, #a033ff 100%)" },
							children: /* @__PURE__ */ jsx("svg", {
								viewBox: "0 0 32 32",
								className: "w-6 h-6",
								fill: "white",
								xmlns: "http://www.w3.org/2000/svg",
								children: /* @__PURE__ */ jsx("path", { d: "M16 2C8.27 2 2 7.8 2 14.93c0 3.9 1.85 7.38 4.76 9.76V30l4.59-2.52A14.86 14.86 0 0016 27.86c7.73 0 14-5.8 14-12.93C30 7.8 23.73 2 16 2zm1.41 17.41l-3.57-3.8-6.97 3.8 7.66-8.13 3.66 3.8 6.88-3.8-7.66 8.13z" })
							})
						})]
					})
				]
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setChatOpen((o) => !o),
				"aria-label": chatOpen ? "Close support chat menu" : "Open support chat menu",
				title: chatOpen ? "Close" : "Chat with us",
				className: "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center border-4 border-white cursor-pointer",
				style: {
					background: chatOpen ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" : "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
					transform: chatOpen ? "rotate(45deg)" : "rotate(0deg)",
					transition: "background 0.3s ease, transform 0.35s cubic-bezier(0.4,0,0.2,1)"
				},
				children: chatOpen ? /* @__PURE__ */ jsx("svg", {
					viewBox: "0 0 24 24",
					className: "w-6 h-6",
					fill: "none",
					stroke: "white",
					strokeWidth: "2.5",
					strokeLinecap: "round",
					xmlns: "http://www.w3.org/2000/svg",
					children: /* @__PURE__ */ jsx("path", { d: "M6 18L18 6M6 6l12 12" })
				}) : /* @__PURE__ */ jsx("svg", {
					viewBox: "0 0 24 24",
					className: "w-7 h-7",
					fill: "white",
					xmlns: "http://www.w3.org/2000/svg",
					children: /* @__PURE__ */ jsx("path", { d: "M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z" })
				})
			})]
		}),
		/* @__PURE__ */ jsx(VisitorPopupModal, { popup })
	] });
}
//#endregion
export { trackViewItem as a, trackPurchase as i, trackAddToCart as n, trackInitiateCheckout as r, StorefrontLayout as t };
