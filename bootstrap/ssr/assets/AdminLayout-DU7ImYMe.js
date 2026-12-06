import { t as accessibleColors } from "./utils-B7t-WX31.js";
import { router, usePage } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
//#region resources/js/lib/adminTheme.js
var ADMIN_THEME_PRESETS = [
	{
		id: "orange",
		name: "Vibrant Orange",
		badge: "Shopzy Signature",
		primary: "#f97316",
		hover: "#ea580c",
		light: "#fff7ed",
		border: "#fed7aa",
		shadow: "rgba(249, 115, 22, 0.25)"
	},
	{
		id: "indigo",
		name: "Royal Indigo",
		badge: "Modern SaaS",
		primary: "#6366f1",
		hover: "#4f46e5",
		light: "#eef2ff",
		border: "#c7d2fe",
		shadow: "rgba(99, 102, 241, 0.25)"
	},
	{
		id: "blue",
		name: "Ocean Cyan",
		badge: "Clean Tech",
		primary: "#0284c7",
		hover: "#0369a1",
		light: "#f0f9ff",
		border: "#bae6fd",
		shadow: "rgba(2, 132, 199, 0.25)"
	},
	{
		id: "emerald",
		name: "Emerald Green",
		badge: "Fresh & Trust",
		primary: "#10b981",
		hover: "#059669",
		light: "#ecfdf5",
		border: "#a7f3d0",
		shadow: "rgba(16, 185, 129, 0.25)"
	},
	{
		id: "violet",
		name: "Luxury Violet",
		badge: "Creative & Bold",
		primary: "#8b5cf6",
		hover: "#7c3aed",
		light: "#f5f3ff",
		border: "#ddd6fe",
		shadow: "rgba(139, 92, 246, 0.25)"
	},
	{
		id: "rose",
		name: "Rose Crimson",
		badge: "Passionate & Chic",
		primary: "#f43f5e",
		hover: "#e11d48",
		light: "#fff1f2",
		border: "#fecdd3",
		shadow: "rgba(244, 63, 94, 0.25)"
	},
	{
		id: "amber",
		name: "Amber Gold",
		badge: "Prestige & Warm",
		primary: "#f59e0b",
		hover: "#d97706",
		light: "#fffbeb",
		border: "#fde68a",
		shadow: "rgba(245, 158, 11, 0.25)"
	},
	{
		id: "slate",
		name: "Slate Charcoal",
		badge: "Minimalist Dark",
		primary: "#334155",
		hover: "#1e293b",
		light: "#f1f5f9",
		border: "#cbd5e1",
		shadow: "rgba(51, 65, 85, 0.25)"
	}
];
/**
* Convert a hex color string to RGB values
*/
function hexToRgb(hex) {
	if (!hex) return {
		r: 249,
		g: 115,
		b: 22
	};
	let clean = hex.replace("#", "").trim();
	if (clean.length === 3) clean = clean.split("").map((c) => c + c).join("");
	const num = parseInt(clean, 16);
	if (isNaN(num) || clean.length !== 6) return {
		r: 249,
		g: 115,
		b: 22
	};
	return {
		r: num >> 16 & 255,
		g: num >> 8 & 255,
		b: num & 255
	};
}
var LINK_COLOR_PRESETS = [
	{
		id: "match",
		name: "Match Theme",
		hex: null,
		desc: "Uses primary theme color"
	},
	{
		id: "blue",
		name: "Royal Blue",
		hex: "#2563eb",
		desc: "Standard hyperlinked blue"
	},
	{
		id: "cyan",
		name: "Ocean Cyan",
		hex: "#0284c7",
		desc: "Clean high-contrast cyan"
	},
	{
		id: "emerald",
		name: "Emerald Teal",
		hex: "#059669",
		desc: "Fresh organic green"
	},
	{
		id: "indigo",
		name: "Royal Indigo",
		hex: "#4f46e5",
		desc: "Modern vibrant indigo"
	},
	{
		id: "violet",
		name: "Amethyst Violet",
		hex: "#7c3aed",
		desc: "Creative luxury purple"
	},
	{
		id: "rose",
		name: "Crimson Rose",
		hex: "#e11d48",
		desc: "Vivid striking red"
	},
	{
		id: "amber",
		name: "Sunset Amber",
		hex: "#d97706",
		desc: "Warm prestige tone"
	},
	{
		id: "slate",
		name: "Dark Slate",
		hex: "#1e293b",
		desc: "Deep subtle dark"
	}
];
/**
* Generate a complete theme palette from any arbitrary primary hex color and optional link color
*/
function generateThemePalette(primaryHex, presetId = "custom", linkHex = null) {
	const matchingPreset = ADMIN_THEME_PRESETS.find((p) => p.id === presetId || p.primary.toLowerCase() === primaryHex?.toLowerCase());
	const { r, g, b } = hexToRgb(primaryHex || "#f97316");
	const hoverR = Math.max(0, Math.floor(r * .85));
	const hoverG = Math.max(0, Math.floor(g * .85));
	const hoverB = Math.max(0, Math.floor(b * .85));
	const hoverHex = `#${((1 << 24) + (hoverR << 16) + (hoverG << 8) + hoverB).toString(16).slice(1)}`;
	const lightR = Math.min(255, Math.floor(r * .08 + 255 * .92));
	const lightG = Math.min(255, Math.floor(g * .08 + 255 * .92));
	const lightB = Math.min(255, Math.floor(b * .08 + 255 * .92));
	const lightHex = `#${((1 << 24) + (lightR << 16) + (lightG << 8) + lightB).toString(16).slice(1)}`;
	const borderR = Math.min(255, Math.floor(r * .25 + 191.25));
	const borderG = Math.min(255, Math.floor(g * .25 + 191.25));
	const borderB = Math.min(255, Math.floor(b * .25 + 191.25));
	const borderHex = `#${((1 << 24) + (borderR << 16) + (borderG << 8) + borderB).toString(16).slice(1)}`;
	const contrastFill = accessibleColors(primaryHex || "#f97316", "#ffffff").backgroundColor;
	const activeLink = linkHex && linkHex.trim() !== "" ? linkHex : contrastFill;
	const linkRgb = hexToRgb(activeLink || primaryHex);
	const linkHoverR = Math.max(0, Math.floor(linkRgb.r * .8));
	const linkHoverG = Math.max(0, Math.floor(linkRgb.g * .8));
	const linkHoverB = Math.max(0, Math.floor(linkRgb.b * .8));
	const linkHoverHex = `#${((1 << 24) + (linkHoverR << 16) + (linkHoverG << 8) + linkHoverB).toString(16).slice(1)}`;
	return {
		id: presetId,
		name: matchingPreset?.name || (presetId === "custom" ? "Custom Color" : "Theme"),
		badge: matchingPreset?.badge || "Custom",
		primary: primaryHex,
		contrastFill,
		hover: hoverHex,
		light: lightHex,
		border: borderHex,
		shadow: `rgba(${r}, ${g}, ${b}, 0.25)`,
		link: activeLink,
		linkHover: linkHoverHex,
		isCustomLink: Boolean(linkHex && linkHex.trim() !== "")
	};
}
/**
* Apply CSS custom properties to the document root element
*/
function applyAdminTheme(palette) {
	if (typeof document === "undefined" || !palette) return;
	const root = document.documentElement;
	root.style.setProperty("--admin-primary", palette.primary);
	root.style.setProperty("--admin-primary-hover", palette.hover);
	root.style.setProperty("--admin-primary-light", palette.light);
	root.style.setProperty("--admin-primary-border", palette.border);
	root.style.setProperty("--admin-primary-shadow", palette.shadow);
	root.style.setProperty("--brand-primary", palette.primary);
	root.style.setProperty("--brand-primary-contrast", palette.contrastFill || palette.primary);
	root.style.setProperty("--brand-primary-hover", palette.hover);
	root.style.setProperty("--brand-primary-light", palette.light);
	root.style.setProperty("--brand-primary-border", palette.border);
	root.style.setProperty("--brand-primary-shadow", palette.shadow);
	const linkColor = palette.link || palette.primary;
	const linkHover = palette.linkHover || palette.hover;
	root.style.setProperty("--brand-link", linkColor);
	root.style.setProperty("--brand-link-hover", linkHover);
	const rgb = hexToRgb(palette.primary);
	root.style.setProperty("--brand-primary-subtle", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`);
	root.style.setProperty("--brand-primary-5", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.05)`);
	root.style.setProperty("--brand-primary-20", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2)`);
}
var HEADER_NAV_COLOR_PRESETS = [
	{
		id: "emerald",
		name: "Forest Emerald",
		bg: "#0A2A22",
		text: "#ffffff",
		hover: "#fbbf24",
		badge: "Design 2 Default"
	},
	{
		id: "navy",
		name: "Midnight Navy",
		bg: "#0f172a",
		text: "#ffffff",
		hover: "#38bdf8",
		badge: "Deep Blue"
	},
	{
		id: "slate",
		name: "Charcoal Slate",
		bg: "#1e293b",
		text: "#f8fafc",
		hover: "#f97316",
		badge: "High Contrast"
	},
	{
		id: "black",
		name: "Pitch Black",
		bg: "#111827",
		text: "#ffffff",
		hover: "#22c55e",
		badge: "Monochrome Modern"
	},
	{
		id: "white",
		name: "Clean White",
		bg: "#ffffff",
		text: "#1f2937",
		hover: "#f97316",
		badge: "Minimalist Bright"
	}
];
function applyHeaderNavTheme(bg, text, hover) {
	if (typeof document === "undefined") return;
	const root = document.documentElement;
	if (bg) root.style.setProperty("--header-nav-bg", bg);
	if (text) root.style.setProperty("--header-nav-text", text);
	if (hover) root.style.setProperty("--header-nav-hover", hover);
}
var STORAGE_KEY = "shopzy_admin_theme";
function getLocalAdminTheme() {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function setLocalAdminTheme(theme) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
	} catch (err) {
		console.error("Failed to save admin theme to localStorage", err);
	}
}
//#endregion
//#region resources/js/Layouts/AdminLayout.jsx
var SIDEBAR_SCROLL_KEY = "projoss_admin_sidebar_scroll";
var SIDEBAR_GROUPS_KEY = "projoss_admin_sidebar_groups";
function readSidebarScroll() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.sessionStorage.getItem(SIDEBAR_SCROLL_KEY);
		if (raw === null) return null;
		const parsed = Number(raw);
		return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
	} catch {
		return null;
	}
}
function writeSidebarScroll(top) {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.setItem(SIDEBAR_SCROLL_KEY, String(Math.max(0, Math.round(top))));
	} catch {}
}
function readSidebarGroups() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.sessionStorage.getItem(SIDEBAR_GROUPS_KEY);
		const parsed = raw ? JSON.parse(raw) : null;
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function writeSidebarGroup(key, isOpen) {
	if (typeof window === "undefined") return;
	try {
		const next = {
			...readSidebarGroups(),
			[key]: Boolean(isOpen)
		};
		window.sessionStorage.setItem(SIDEBAR_GROUPS_KEY, JSON.stringify(next));
	} catch {}
}
var navGroups = [
	{
		label: "OVERVIEW",
		items: [{
			key: "dashboard",
			label: "Dashboard",
			href: "/admin",
			pattern: /^\/admin$/,
			icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
		}, {
			key: "analytics",
			label: "Analytics & Reports",
			href: "/admin/analytics",
			pattern: /^\/admin\/analytics/,
			icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
		}]
	},
	{
		label: "STORE & PRODUCTS",
		collapsible: [{
			key: "products-group",
			label: "Products & Stock",
			defaultOpen: true,
			icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9z",
			children: [
				{
					key: "products",
					label: "All Products",
					href: "/admin/products",
					pattern: /^\/admin\/products$/,
					perm: "products.view"
				},
				{
					key: "product-add",
					label: "Add New Product",
					href: "/admin/products/create",
					pattern: /^\/admin\/products\/create/,
					perm: "products.create"
				},
				{
					key: "inventory",
					label: "Inventory / Stock",
					href: "/admin/inventory",
					pattern: /^\/admin\/inventory/,
					perm: "products.view"
				},
				{
					key: "categories",
					label: "Categories",
					href: "/admin/categories",
					pattern: /^\/admin\/categories/,
					perm: "catalog.manage"
				},
				{
					key: "brands",
					label: "Brands (ব্র্যান্ডস)",
					href: "/admin/brands",
					pattern: /^\/admin\/brands/,
					perm: "catalog.manage"
				}
			]
		}]
	},
	{
		label: "SALES",
		collapsible: [{
			key: "orders-group",
			label: "Orders",
			defaultOpen: false,
			icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
			badge: "pending_orders",
			children: [
				{
					key: "orders",
					label: "All Orders",
					href: "/admin/orders",
					pattern: /^\/admin\/orders$/,
					badge: "pending_orders",
					perm: "orders.view"
				},
				{
					key: "order-create",
					label: "Create Order",
					href: "/admin/orders/create",
					pattern: /^\/admin\/orders\/create/,
					perm: "orders.view"
				},
				{
					key: "abandoned",
					label: "Abandoned Carts",
					href: "/admin/abandoned-checkouts",
					pattern: /^\/admin\/abandoned-checkouts/,
					perm: "customers.manage"
				}
			]
		}, {
			key: "crm-group",
			label: "Customer CRM",
			defaultOpen: false,
			icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
			children: [{
				key: "customers",
				label: "All Customers",
				href: "/admin/customers",
				pattern: /^\/admin\/customers/,
				perm: "customers.manage"
			}, {
				key: "reviews",
				label: "Customer Reviews",
				href: "/admin/reviews",
				pattern: /^\/admin\/reviews/,
				badge: "pending_reviews",
				perm: "reviews.manage"
			}]
		}]
	},
	{
		label: "STOREFRONT UI",
		collapsible: [{
			key: "storefront-ui-group",
			label: "Storefront & Design",
			defaultOpen: false,
			icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
			children: [
				{
					key: "banners",
					label: "Banners & Sliders",
					href: "/admin/banners",
					pattern: /^\/admin\/banners/,
					perm: "catalog.manage"
				},
				{
					key: "landing",
					label: "Landing Pages",
					href: "/admin/landing-pages",
					pattern: /^\/admin\/landing-pages/,
					perm: "marketing.manage"
				},
				{
					key: "flash-sale",
					label: "Flash Sale UI",
					href: "/admin/flash-sale",
					pattern: /^\/admin\/flash-sale/,
					perm: "marketing.manage"
				},
				{
					key: "popup-notif",
					label: "Popup & Announcement",
					href: "/admin/popup-notification",
					pattern: /^\/admin\/popup-notification/,
					perm: "marketing.manage"
				},
				{
					key: "features",
					label: "Features & Badges",
					href: "/admin/features",
					pattern: /^\/admin\/features/,
					perm: "catalog.manage"
				},
				{
					key: "product-button",
					label: "Quick Order & CTA Buttons",
					href: "/admin/product-button",
					pattern: /^\/admin\/product-button/,
					perm: "settings.manage"
				},
				{
					key: "contact-fields",
					label: "Contact Form Fields",
					href: "/admin/contact-fields",
					pattern: /^\/admin\/contact-fields/,
					perm: "settings.manage"
				}
			]
		}]
	},
	{
		label: "MARKETING & ADS",
		items: [{
			key: "tracking",
			label: "Pixel & Tracking",
			href: "/admin/tracking",
			pattern: /^\/admin\/tracking/,
			icon: "M12 2v4M12 18v4M2 12h4M18 12h4M12 19a7 7 0 100-14 7 7 0 000 14zM12 15a3 3 0 100-6 3 3 0 000 6z"
		}],
		collapsible: [{
			key: "marketing-group",
			label: "Marketing & Comms",
			defaultOpen: false,
			icon: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",
			children: [
				{
					key: "coupons",
					label: "Coupons & Discounts",
					href: "/admin/coupons",
					pattern: /^\/admin\/coupons/,
					perm: "marketing.manage"
				},
				{
					key: "messages",
					label: "Contact Messages",
					href: "/admin/messages",
					pattern: /^\/admin\/messages/,
					badge: "new_messages",
					perm: "messages.manage"
				},
				{
					key: "email-templates",
					label: "Email Templates",
					href: "/admin/email-templates",
					pattern: /^\/admin\/email-templates/,
					perm: "settings.manage"
				},
				{
					key: "telegram-alerts",
					label: "Telegram Alerts",
					href: "/admin/settings?tab=telegram",
					pattern: /^\/admin\/settings\?tab=telegram/,
					perm: "settings.manage"
				}
			]
		}]
	},
	{
		label: "SYSTEM",
		items: [
			{
				key: "media",
				label: "Media Manager",
				href: "/admin/media",
				pattern: /^\/admin\/media/,
				icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
				perm: "media.manage"
			},
			{
				key: "fake-order-guard",
				label: "Fraud Guard",
				href: "/admin/fake-order-guard",
				pattern: /^\/admin\/(fake-order-guard|blocked-devices|blocked-phones)/,
				icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
				perm: "fraud_guard.manage"
			},
			{
				key: "admins",
				label: "Staff & Roles",
				href: "/admin/admins",
				pattern: /^\/admin\/admins/,
				icon: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1",
				perm: "admins.manage"
			},
			{
				key: "settings",
				label: "Settings",
				href: "/admin/settings",
				pattern: /^\/admin\/settings/,
				icon: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
				perm: "settings.manage"
			}
		]
	}
];
function NavIcon({ d, size = 16 }) {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: "shrink-0",
		children: d.split("M").filter(Boolean).map((seg, i) => /* @__PURE__ */ jsx("path", { d: `M${seg}` }, i))
	});
}
function Chevron({ open }) {
	return /* @__PURE__ */ jsx("svg", {
		width: "12",
		height: "12",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: `shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`,
		children: /* @__PURE__ */ jsx("path", { d: "M9 18l6-6-6-6" })
	});
}
function CollapsibleItem({ item, isActive, admin_badges, hasPerm, palette, isDarkSidebar }) {
	if (!item.children || item.children.length === 0) {
		if (!hasPerm(item.perm)) return null;
		const active = isActive(item.pattern);
		const badge = item.badge && admin_badges ? admin_badges[item.badge] : 0;
		return /* @__PURE__ */ jsxs("a", {
			href: item.href,
			"data-nav-active": active ? "true" : void 0,
			style: active ? {
				backgroundColor: palette.primary,
				color: "#ffffff",
				boxShadow: `0 2px 8px ${palette.shadow}`
			} : void 0,
			className: `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm mb-0.5 transition-all font-medium
          ${active ? "font-semibold" : isDarkSidebar ? "text-slate-300 hover:bg-slate-800/70 hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
			children: [
				/* @__PURE__ */ jsx(NavIcon, { d: item.icon }),
				/* @__PURE__ */ jsx("span", {
					className: "flex-1",
					children: item.label
				}),
				badge > 0 && /* @__PURE__ */ jsx("span", {
					style: active ? {
						backgroundColor: "#ffffff",
						color: palette.primary
					} : {
						backgroundColor: isDarkSidebar ? "#334155" : palette.light,
						color: isDarkSidebar ? "#ffffff" : palette.primary
					},
					className: "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
					children: badge > 99 ? "99+" : badge
				})
			]
		}, item.key);
	}
	const visibleChildren = item.children.filter((c) => hasPerm(c.perm));
	if (visibleChildren.length === 0) return null;
	const childActive = visibleChildren.some((c) => isActive(c.pattern));
	const [open, setOpen] = useState(() => {
		if (childActive) return true;
		const saved = readSidebarGroups();
		return typeof saved[item.key] === "boolean" ? saved[item.key] : Boolean(item.defaultOpen);
	});
	useEffect(() => {
		if (childActive && !open) setOpen(true);
	}, [childActive]);
	const badge = item.badge && admin_badges ? admin_badges[item.badge] : 0;
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("button", {
		onClick: () => setOpen((o) => {
			const next = !o;
			writeSidebarGroup(item.key, next);
			return next;
		}),
		style: childActive ? {
			backgroundColor: isDarkSidebar ? "rgba(51, 65, 85, 0.4)" : palette.light,
			color: isDarkSidebar ? "#ffffff" : palette.primary
		} : void 0,
		className: `w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all mb-0.5 group
          ${childActive ? "font-semibold" : isDarkSidebar ? "text-slate-300 hover:bg-slate-800/70 hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
		children: [
			/* @__PURE__ */ jsx(NavIcon, { d: item.icon }),
			/* @__PURE__ */ jsx("span", {
				className: "flex-1 text-left",
				children: item.label
			}),
			badge > 0 && /* @__PURE__ */ jsx("span", {
				style: {
					backgroundColor: palette.primary,
					color: "#ffffff"
				},
				className: "text-[10px] font-bold px-1.5 py-0.5 rounded-full mr-1",
				children: badge > 99 ? "99+" : badge
			}),
			/* @__PURE__ */ jsx(Chevron, { open })
		]
	}), /* @__PURE__ */ jsx("div", {
		className: `overflow-hidden transition-all duration-200 ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`,
		children: /* @__PURE__ */ jsx("div", {
			className: `ml-3 pl-3 border-l ${isDarkSidebar ? "border-slate-800" : "border-gray-100"} space-y-0.5 mb-1`,
			children: visibleChildren.map((child) => {
				const active = isActive(child.pattern);
				const childBadge = child.badge && admin_badges ? admin_badges[child.badge] : 0;
				return /* @__PURE__ */ jsxs("a", {
					href: child.href,
					"data-nav-active": active ? "true" : void 0,
					style: active ? {
						backgroundColor: palette.primary,
						color: "#ffffff",
						boxShadow: `0 2px 8px ${palette.shadow}`
					} : void 0,
					className: `flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm transition-all
                  ${active ? "font-semibold" : isDarkSidebar ? "text-slate-400 hover:text-white hover:bg-slate-800/50" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"}`,
					children: [/* @__PURE__ */ jsx("span", {
						className: "flex-1",
						children: child.label
					}), childBadge > 0 && /* @__PURE__ */ jsx("span", {
						style: active ? {
							backgroundColor: "#ffffff",
							color: palette.primary
						} : {
							backgroundColor: isDarkSidebar ? "#334155" : palette.light,
							color: isDarkSidebar ? "#ffffff" : palette.primary
						},
						className: "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
						children: childBadge > 99 ? "99+" : childBadge
					})]
				}, child.key);
			})
		})
	})] });
}
function AdminLayout({ children, title }) {
	const { url, props } = usePage();
	const { auth, app, flash, testing_mode, admin_badges } = props;
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [confirmModal, setConfirmModal] = useState(null);
	const serverTheme = props.admin_theme || {
		preset: "orange",
		primary_color: "#f97316",
		link_color: "",
		sidebar_style: "light"
	};
	const [themeState, setThemeState] = useState(() => {
		const local = getLocalAdminTheme();
		if (local && local.primary_color) return local;
		return serverTheme;
	});
	const [themeOpen, setThemeOpen] = useState(false);
	const [saveLoading, setSaveLoading] = useState(false);
	const [saveNotice, setSaveNotice] = useState(null);
	const themeDropdownRef = useRef(null);
	const sidebarNavRef = useRef(null);
	const isRestoringSidebarRef = useRef(false);
	const restoreSidebarScroll = ({ ensureActiveVisible = true } = {}) => {
		const nav = sidebarNavRef.current;
		if (!nav) return null;
		isRestoringSidebarRef.current = true;
		const savedTop = readSidebarScroll();
		if (savedTop !== null) nav.scrollTop = savedTop;
		if (ensureActiveVisible) {
			const activeEls = Array.from(nav.querySelectorAll("[data-nav-active=\"true\"]"));
			if (activeEls.length > 0) {
				const navRect = nav.getBoundingClientRect();
				const pad = 12;
				const isInView = (el) => {
					const r = el.getBoundingClientRect();
					return navRect.height > 0 && r.top >= navRect.top + pad && r.bottom <= navRect.bottom - pad;
				};
				if (!activeEls.some(isInView) && navRect.height > 0) {
					const targetRect = activeEls[0].getBoundingClientRect();
					const nextTop = nav.scrollTop + (targetRect.top - navRect.top) - (navRect.height - targetRect.height) / 2;
					const maxTop = Math.max(0, nav.scrollHeight - nav.clientHeight);
					nav.scrollTop = Math.max(0, Math.min(maxTop, Math.round(nextTop)));
					writeSidebarScroll(nav.scrollTop);
				}
			}
		}
		return requestAnimationFrame(() => {
			isRestoringSidebarRef.current = false;
		});
	};
	useLayoutEffect(() => {
		const rafId = restoreSidebarScroll({ ensureActiveVisible: true });
		return () => {
			if (rafId !== null) cancelAnimationFrame(rafId);
			isRestoringSidebarRef.current = false;
		};
	}, [url]);
	useEffect(() => {
		let scrollBeforeVisit = null;
		const persistCurrent = () => {
			if (sidebarNavRef.current) writeSidebarScroll(sidebarNavRef.current.scrollTop);
		};
		const offBefore = router.on("before", () => {
			if (sidebarNavRef.current) {
				scrollBeforeVisit = sidebarNavRef.current.scrollTop;
				writeSidebarScroll(scrollBeforeVisit);
			}
		});
		const offFinish = router.on("finish", () => {
			if (scrollBeforeVisit === null) return;
			const expectedTop = scrollBeforeVisit;
			scrollBeforeVisit = null;
			requestAnimationFrame(() => {
				const nav = sidebarNavRef.current;
				if (!nav) return;
				if (Math.abs(nav.scrollTop - expectedTop) > 2) {
					isRestoringSidebarRef.current = true;
					nav.scrollTop = expectedTop;
					writeSidebarScroll(expectedTop);
					requestAnimationFrame(() => {
						isRestoringSidebarRef.current = false;
					});
				}
			});
		});
		window.addEventListener("pagehide", persistCurrent);
		window.addEventListener("beforeunload", persistCurrent);
		return () => {
			offBefore();
			offFinish();
			window.removeEventListener("pagehide", persistCurrent);
			window.removeEventListener("beforeunload", persistCurrent);
		};
	}, []);
	const palette = generateThemePalette(themeState.primary_color, themeState.preset, themeState.link_color);
	const isDarkSidebar = themeState.sidebar_style === "dark";
	useEffect(() => {
		applyAdminTheme(palette);
		setLocalAdminTheme(themeState);
	}, [
		themeState.primary_color,
		themeState.preset,
		themeState.link_color,
		themeState.sidebar_style
	]);
	useEffect(() => {
		const handleClickOutside = (e) => {
			if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target)) setThemeOpen(false);
		};
		if (themeOpen) document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [themeOpen]);
	const handleSelectPreset = (preset) => {
		const updated = {
			...themeState,
			preset: preset.id,
			primary_color: preset.primary
		};
		setThemeState(updated);
		setLocalAdminTheme(updated);
		applyAdminTheme(generateThemePalette(preset.primary, preset.id, updated.link_color));
	};
	const handleCustomColor = (hex) => {
		const updated = {
			...themeState,
			preset: "custom",
			primary_color: hex
		};
		setThemeState(updated);
		setLocalAdminTheme(updated);
		applyAdminTheme(generateThemePalette(hex, "custom", updated.link_color));
	};
	const handleCustomLinkColor = (hex) => {
		const updated = {
			...themeState,
			link_color: hex
		};
		setThemeState(updated);
		setLocalAdminTheme(updated);
		applyAdminTheme(generateThemePalette(updated.primary_color, updated.preset, hex));
	};
	const handleSidebarToggle = (style) => {
		const updated = {
			...themeState,
			sidebar_style: style
		};
		setThemeState(updated);
		setLocalAdminTheme(updated);
	};
	const handleSaveTheme = () => {
		setSaveLoading(true);
		setSaveNotice(null);
		router.put("/admin/settings/admin_theme", {
			admin_theme_preset: themeState.preset,
			admin_primary_color: themeState.primary_color,
			admin_link_color: themeState.link_color || "",
			admin_sidebar_style: themeState.sidebar_style,
			header_template: themeState.header_template || app?.header_template || "modern_tabbed"
		}, {
			preserveScroll: true,
			preserveState: true,
			onSuccess: () => {
				setSaveLoading(false);
				setSaveNotice("Theme saved permanently as default!");
				setTimeout(() => setSaveNotice(null), 3500);
			},
			onError: () => {
				setSaveLoading(false);
				setSaveNotice("Failed to save theme to server.");
			}
		});
	};
	const handleResetTheme = () => {
		const defaultTheme = {
			preset: "orange",
			primary_color: "#f97316",
			link_color: "",
			sidebar_style: "light"
		};
		setThemeState(defaultTheme);
		setLocalAdminTheme(defaultTheme);
		applyAdminTheme(generateThemePalette("#f97316", "orange", ""));
	};
	const user = auth?.user;
	const isSuperAdmin = user?.is_super_admin || user?.role === "admin";
	const userPerms = Array.isArray(user?.permissions) ? user.permissions : [];
	const hasPerm = (perm) => {
		if (isSuperAdmin) return true;
		if (!perm) return true;
		return userPerms.includes(perm);
	};
	useEffect(() => {
		window.showConfirm = (message, onConfirm) => {
			setConfirmModal({
				message,
				onConfirm
			});
		};
		return () => {
			delete window.showConfirm;
		};
	}, []);
	const isActive = (pattern) => pattern.test(url);
	const handleLogout = (e) => {
		e.preventDefault();
		router.post("/admin/logout");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-slate-50 flex font-sans",
		children: [
			sidebarOpen && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm",
				onClick: () => setSidebarOpen(false)
			}),
			/* @__PURE__ */ jsxs("aside", {
				className: `
        fixed lg:sticky lg:top-0 lg:self-start inset-y-0 left-0 z-50
        w-60 h-screen border-r flex flex-col shadow-sm transition-all duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${isDarkSidebar ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-gray-100 text-gray-800"}
      `,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: `h-14 flex items-center gap-2.5 px-4 border-b shrink-0 ${isDarkSidebar ? "border-slate-800" : "border-gray-100"}`,
						children: [/* @__PURE__ */ jsx("a", {
							href: "/admin",
							className: "flex items-center gap-2.5 min-w-0 flex-1",
							children: app?.has_custom_logo && app?.logo_url || app?.logo_url && !app?.logo_url?.includes("theme/logo.svg") && !app?.logo_url?.includes("theme/favicon.svg") ? /* @__PURE__ */ jsx("img", {
								src: app.logo_url,
								alt: app?.name || "Logo",
								className: "h-8 max-h-9 w-auto max-w-[160px] object-contain shrink-0"
							}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
								className: "h-7 w-7 rounded-lg flex items-center justify-center shrink-0 shadow-xs",
								style: { backgroundColor: palette.primary },
								children: /* @__PURE__ */ jsx("span", {
									className: "text-white font-bold text-xs",
									children: (app?.name || "S").charAt(0).toUpperCase()
								})
							}), /* @__PURE__ */ jsx("span", {
								className: `font-bold text-sm truncate ${isDarkSidebar ? "text-white" : "text-gray-900"}`,
								children: app?.name || "Shopzy"
							})] })
						}), /* @__PURE__ */ jsx("button", {
							onClick: () => setSidebarOpen(false),
							className: `lg:hidden p-1 rounded-md ${isDarkSidebar ? "text-slate-400 hover:text-white" : "text-gray-400 hover:text-gray-600"}`,
							children: /* @__PURE__ */ jsx("svg", {
								width: "16",
								height: "16",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", { d: "M18 6L6 18M6 6l12 12" })
							})
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "px-3 pt-3 shrink-0",
						children: /* @__PURE__ */ jsxs("a", {
							href: "/",
							target: "_blank",
							className: `flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all border border-dashed ${isDarkSidebar ? "text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800/80 hover:border-slate-700" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50 border-gray-200 hover:border-gray-300"}`,
							children: [/* @__PURE__ */ jsx("svg", {
								width: "12",
								height: "12",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", { d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" })
							}), "View Store"]
						})
					}),
					/* @__PURE__ */ jsx("nav", {
						ref: sidebarNavRef,
						onScroll: () => {
							if (isRestoringSidebarRef.current || !sidebarNavRef.current) return;
							writeSidebarScroll(sidebarNavRef.current.scrollTop);
						},
						onClickCapture: () => {
							if (sidebarNavRef.current) writeSidebarScroll(sidebarNavRef.current.scrollTop);
						},
						className: "flex-1 overflow-y-auto py-3 px-3 space-y-0 min-h-0",
						children: navGroups.map((group) => {
							const visibleDirectItems = group.items ? group.items.filter((item) => hasPerm(item.perm)) : [];
							const visibleCollapsibles = group.collapsible ? group.collapsible.filter((item) => {
								if (item.children) return item.children.some((c) => hasPerm(c.perm));
								return hasPerm(item.perm);
							}) : [];
							if (visibleDirectItems.length === 0 && visibleCollapsibles.length === 0) return null;
							return /* @__PURE__ */ jsxs("div", {
								className: "mb-3",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: `px-3 text-[9px] font-bold uppercase tracking-widest mb-1.5 ${isDarkSidebar ? "text-slate-500" : "text-gray-400"}`,
										children: group.label
									}),
									visibleDirectItems.map((item) => {
										const active = isActive(item.pattern);
										const badge = item.badge && admin_badges ? admin_badges[item.badge] : 0;
										return /* @__PURE__ */ jsxs("a", {
											href: item.href,
											"data-nav-active": active ? "true" : void 0,
											style: active ? {
												backgroundColor: palette.primary,
												color: "#ffffff",
												boxShadow: `0 2px 8px ${palette.shadow}`
											} : void 0,
											className: `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm mb-0.5 transition-all font-medium
                        ${active ? "font-semibold" : isDarkSidebar ? "text-slate-300 hover:bg-slate-800/70 hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
											children: [
												/* @__PURE__ */ jsx(NavIcon, { d: item.icon }),
												/* @__PURE__ */ jsx("span", {
													className: "flex-1",
													children: item.label
												}),
												badge > 0 && /* @__PURE__ */ jsx("span", {
													style: active ? {
														backgroundColor: "#ffffff",
														color: palette.primary
													} : {
														backgroundColor: isDarkSidebar ? "#334155" : palette.light,
														color: isDarkSidebar ? "#ffffff" : palette.primary
													},
													className: "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
													children: badge > 99 ? "99+" : badge
												})
											]
										}, item.key);
									}),
									visibleCollapsibles.map((item) => /* @__PURE__ */ jsx(CollapsibleItem, {
										item,
										isActive,
										admin_badges,
										hasPerm,
										palette,
										isDarkSidebar
									}, item.key))
								]
							}, group.label);
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: `border-t p-3 shrink-0 ${isDarkSidebar ? "border-slate-800" : "border-gray-100"}`,
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2.5 px-2 py-1.5",
							children: [
								/* @__PURE__ */ jsx("img", {
									src: `https://ui-avatars.com/api/?name=${encodeURIComponent(auth?.user?.name || "Admin")}&background=${palette.primary.replace("#", "")}&color=fff&size=64`,
									className: "h-8 w-8 rounded-full shrink-0 ring-1 ring-black/10",
									alt: ""
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ jsx("p", {
										className: `text-sm font-semibold truncate ${isDarkSidebar ? "text-white" : "text-gray-800"}`,
										children: auth?.user?.name || "Admin"
									}), /* @__PURE__ */ jsx("p", {
										className: `text-[10px] truncate ${isDarkSidebar ? "text-slate-500" : "text-gray-400"}`,
										children: auth?.user?.email
									})]
								}),
								/* @__PURE__ */ jsx("button", {
									onClick: handleLogout,
									title: "Log out",
									className: `h-7 w-7 rounded-lg flex items-center justify-center transition-colors ${isDarkSidebar ? "text-slate-400 hover:text-red-400 hover:bg-slate-800" : "text-gray-400 hover:text-red-500 hover:bg-red-50"}`,
									children: /* @__PURE__ */ jsx("svg", {
										width: "14",
										height: "14",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										children: /* @__PURE__ */ jsx("path", { d: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" })
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex-1 flex flex-col min-w-0",
				children: [
					/* @__PURE__ */ jsxs("header", {
						className: "h-14 bg-white border-b border-gray-100 flex items-center gap-3 px-4 sm:px-6 shrink-0 sticky top-0 z-30 shadow-sm",
						children: [
							/* @__PURE__ */ jsx("button", {
								onClick: () => setSidebarOpen(true),
								className: "lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors",
								children: /* @__PURE__ */ jsx("svg", {
									width: "18",
									height: "18",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", { d: "M3 12h18M3 6h18M3 18h18" })
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex-1",
								children: title && /* @__PURE__ */ jsx("h1", {
									className: "text-base font-bold text-gray-800",
									children: title
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 sm:gap-3",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "relative",
										ref: themeDropdownRef,
										children: [/* @__PURE__ */ jsxs("button", {
											type: "button",
											onClick: () => setThemeOpen(!themeOpen),
											className: "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-all shadow-xs cursor-pointer",
											title: "Change Admin Colors & Theme",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-xs shrink-0",
													style: { backgroundColor: palette.primary }
												}),
												/* @__PURE__ */ jsx("span", {
													className: "hidden sm:inline font-medium",
													children: palette.name
												}),
												/* @__PURE__ */ jsx("svg", {
													width: "12",
													height: "12",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2.5",
													className: `transition-transform duration-200 text-gray-400 ${themeOpen ? "rotate-180" : ""}`,
													children: /* @__PURE__ */ jsx("path", { d: "M6 9l6 6 6-6" })
												})
											]
										}), themeOpen && /* @__PURE__ */ jsxs("div", {
											className: "absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-4 animate-in fade-in zoom-in-95 duration-150",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between pb-3 border-b border-gray-100",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ jsx("div", {
															className: "w-7 h-7 rounded-lg flex items-center justify-center text-white",
															style: { backgroundColor: palette.primary },
															children: /* @__PURE__ */ jsxs("svg", {
																width: "14",
																height: "14",
																viewBox: "0 0 24 24",
																fill: "none",
																stroke: "currentColor",
																strokeWidth: "2.5",
																children: [
																	/* @__PURE__ */ jsx("circle", {
																		cx: "12",
																		cy: "12",
																		r: "10"
																	}),
																	/* @__PURE__ */ jsx("path", { d: "m4.93 4.93 4.24 4.24" }),
																	/* @__PURE__ */ jsx("path", { d: "m14.83 9.17 4.24-4.24" }),
																	/* @__PURE__ */ jsx("path", { d: "m14.83 14.83 4.24 4.24" }),
																	/* @__PURE__ */ jsx("path", { d: "m9.17 14.83-4.24 4.24" })
																]
															})
														}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
															className: "text-sm font-bold text-gray-900",
															children: "Admin Appearance"
														}), /* @__PURE__ */ jsx("p", {
															className: "text-[11px] text-gray-400",
															children: "Color presets & custom theme"
														})] })]
													}), /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => setThemeOpen(false),
														className: "text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100",
														children: /* @__PURE__ */ jsx("svg", {
															width: "14",
															height: "14",
															viewBox: "0 0 24 24",
															fill: "none",
															stroke: "currentColor",
															strokeWidth: "2",
															children: /* @__PURE__ */ jsx("path", { d: "M18 6L6 18M6 6l12 12" })
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "py-3",
													children: [/* @__PURE__ */ jsx("p", {
														className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2",
														children: "Ready-made Color Schemes"
													}), /* @__PURE__ */ jsx("div", {
														className: "grid grid-cols-4 gap-2",
														children: ADMIN_THEME_PRESETS.map((preset) => {
															const isSelected = themeState.preset === preset.id;
															return /* @__PURE__ */ jsxs("button", {
																type: "button",
																onClick: () => handleSelectPreset(preset),
																className: `group flex flex-col items-center p-2 rounded-xl border text-center transition-all cursor-pointer ${isSelected ? "border-gray-900 bg-gray-50 shadow-xs" : "border-gray-100 hover:border-gray-300 hover:bg-gray-50/70"}`,
																children: [/* @__PURE__ */ jsx("div", {
																	className: "relative w-6 h-6 rounded-full flex items-center justify-center shadow-xs",
																	style: { backgroundColor: preset.primary },
																	children: isSelected && /* @__PURE__ */ jsx("svg", {
																		width: "12",
																		height: "12",
																		viewBox: "0 0 24 24",
																		fill: "none",
																		stroke: "#ffffff",
																		strokeWidth: "3.5",
																		strokeLinecap: "round",
																		strokeLinejoin: "round",
																		children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
																	})
																}), /* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-medium text-gray-700 mt-1.5 truncate max-w-full leading-tight",
																	children: preset.name.split(" ")[1] || preset.name
																})]
															}, preset.id);
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "py-2.5 border-t border-gray-100",
													children: [/* @__PURE__ */ jsx("p", {
														className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2",
														children: "Custom Color Picker"
													}), /* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ jsx("div", {
																className: "relative w-9 h-9 rounded-xl border border-gray-200 overflow-hidden shrink-0 shadow-xs",
																children: /* @__PURE__ */ jsx("input", {
																	type: "color",
																	value: palette.primary,
																	onChange: (e) => handleCustomColor(e.target.value),
																	className: "absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer"
																})
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex-1 relative",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-400 font-bold",
																	children: "#"
																}), /* @__PURE__ */ jsx("input", {
																	type: "text",
																	value: themeState.primary_color.replace("#", ""),
																	onChange: (e) => {
																		const val = e.target.value.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6);
																		handleCustomColor("#" + val);
																	},
																	placeholder: "f97316",
																	className: "w-full pl-6 pr-3 py-1.5 text-xs font-mono font-semibold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300",
																	maxLength: 6
																})]
															}),
															/* @__PURE__ */ jsx("div", {
																className: "px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs shrink-0",
																style: { backgroundColor: palette.primary },
																children: "Live"
															})
														]
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "py-2.5 border-t border-gray-100",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "flex items-center justify-between mb-2",
														children: [/* @__PURE__ */ jsx("p", {
															className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider",
															children: "Link Text Color"
														}), themeState.link_color && /* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => handleCustomLinkColor(""),
															className: "text-[10px] text-gray-400 hover:text-gray-700 underline cursor-pointer",
															children: "Match Theme"
														})]
													}), /* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ jsx("div", {
																className: "relative w-9 h-9 rounded-xl border border-gray-200 overflow-hidden shrink-0 shadow-xs",
																children: /* @__PURE__ */ jsx("input", {
																	type: "color",
																	value: palette.link || palette.primary,
																	onChange: (e) => handleCustomLinkColor(e.target.value),
																	className: "absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer"
																})
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex-1 relative",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-400 font-bold",
																	children: "#"
																}), /* @__PURE__ */ jsx("input", {
																	type: "text",
																	value: (themeState.link_color || "").replace("#", ""),
																	onChange: (e) => {
																		const val = e.target.value.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6);
																		handleCustomLinkColor(val ? "#" + val : "");
																	},
																	placeholder: palette.primary.replace("#", ""),
																	className: "w-full pl-6 pr-3 py-1.5 text-xs font-mono font-semibold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300",
																	maxLength: 6
																})]
															}),
															/* @__PURE__ */ jsx("div", {
																className: "px-2.5 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs shrink-0",
																style: { backgroundColor: palette.link || palette.primary },
																children: "Link"
															})
														]
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "py-2.5 border-t border-gray-100",
													children: [/* @__PURE__ */ jsx("p", {
														className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2",
														children: "Sidebar Mode"
													}), /* @__PURE__ */ jsxs("div", {
														className: "grid grid-cols-2 gap-2",
														children: [/* @__PURE__ */ jsxs("button", {
															type: "button",
															onClick: () => handleSidebarToggle("light"),
															className: `flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${themeState.sidebar_style !== "dark" ? "border-gray-900 bg-gray-50 text-gray-900 shadow-xs" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`,
															children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-white border border-gray-300" }), "Light Sidebar"]
														}), /* @__PURE__ */ jsxs("button", {
															type: "button",
															onClick: () => handleSidebarToggle("dark"),
															className: `flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${themeState.sidebar_style === "dark" ? "border-gray-900 bg-slate-900 text-white shadow-xs" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`,
															children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" }), "Dark Sidebar"]
														})]
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "py-2.5 border-t border-gray-100",
													children: [/* @__PURE__ */ jsx("p", {
														className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2",
														children: "Header Design Template"
													}), /* @__PURE__ */ jsxs("div", {
														className: "grid grid-cols-2 gap-2",
														children: [/* @__PURE__ */ jsxs("button", {
															type: "button",
															onClick: () => {
																const updated = {
																	...themeState,
																	header_template: "modern_tabbed"
																};
																setThemeState(updated);
																setLocalAdminTheme(updated);
															},
															className: `flex flex-col items-start p-2 rounded-xl text-left border transition-all cursor-pointer ${(themeState.header_template || app?.header_template || "modern_tabbed") === "modern_tabbed" ? "border-gray-900 bg-gray-50 text-gray-900 shadow-xs font-bold" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`,
															children: [/* @__PURE__ */ jsx("span", {
																className: "text-[11px] font-bold text-gray-800",
																children: "Design 1"
															}), /* @__PURE__ */ jsx("span", {
																className: "text-[10px] text-gray-500",
																children: "Modern Tabbed"
															})]
														}), /* @__PURE__ */ jsxs("button", {
															type: "button",
															onClick: () => {
																const updated = {
																	...themeState,
																	header_template: "classic_dark"
																};
																setThemeState(updated);
																setLocalAdminTheme(updated);
															},
															className: `flex flex-col items-start p-2 rounded-xl text-left border transition-all cursor-pointer ${(themeState.header_template || app?.header_template) === "classic_dark" ? "border-gray-900 bg-gray-50 text-gray-900 shadow-xs font-bold" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`,
															children: [/* @__PURE__ */ jsx("span", {
																className: "text-[11px] font-bold text-gray-800",
																children: "Design 2"
															}), /* @__PURE__ */ jsx("span", {
																className: "text-[10px] text-gray-500",
																children: "Classic Strip"
															})]
														})]
													})]
												}),
												saveNotice && /* @__PURE__ */ jsxs("div", {
													className: "mt-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl flex items-center gap-1.5 animate-in fade-in",
													children: [/* @__PURE__ */ jsx("svg", {
														width: "14",
														height: "14",
														viewBox: "0 0 24 24",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "2.5",
														children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
													}), saveNotice]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "pt-3 mt-2 border-t border-gray-100 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: handleResetTheme,
														className: "text-xs font-medium text-gray-400 hover:text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors",
														children: "Reset"
													}), /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: handleSaveTheme,
														disabled: saveLoading,
														style: { backgroundColor: palette.primary },
														className: "px-3.5 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90 transition-all cursor-pointer disabled:opacity-50",
														children: saveLoading ? "Saving..." : "Save as Default"
													})]
												})
											]
										})]
									}),
									admin_badges?.pending_orders > 0 && /* @__PURE__ */ jsxs("a", {
										href: "/admin/orders?status=pending_verification",
										className: "hidden sm:flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full hover:bg-amber-100 transition-colors",
										children: [
											/* @__PURE__ */ jsxs("svg", {
												width: "12",
												height: "12",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												children: [/* @__PURE__ */ jsx("circle", {
													cx: "12",
													cy: "12",
													r: "10"
												}), /* @__PURE__ */ jsx("path", { d: "M12 6v6l4 2" })]
											}),
											admin_badges.pending_orders,
											" pending"
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("img", {
											src: `https://ui-avatars.com/api/?name=${encodeURIComponent(auth?.user?.name || "Admin")}&background=${palette.primary.replace("#", "")}&color=fff&size=64`,
											className: "h-8 w-8 rounded-full ring-1 ring-black/10",
											alt: ""
										}), /* @__PURE__ */ jsx("span", {
											className: "hidden md:block text-sm font-medium text-gray-700",
											children: auth?.user?.name
										})]
									})
								]
							})
						]
					}),
					testing_mode && /* @__PURE__ */ jsxs("div", {
						className: "bg-amber-50 border-b border-amber-200 text-amber-800 text-xs px-6 py-2 text-center font-medium flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ jsx("svg", {
							width: "12",
							height: "12",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							children: /* @__PURE__ */ jsx("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })
						}), "Testing mode is ON — write actions are disabled."]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "px-4 sm:px-6 pt-4 space-y-2.5",
						children: [
							flash?.status && /* @__PURE__ */ jsxs("div", {
								className: "bg-green-50 border border-green-200 text-green-700 text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("svg", {
									width: "15",
									height: "15",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", { d: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3" })
								}), flash.status]
							}),
							flash?.error && /* @__PURE__ */ jsxs("div", {
								className: "bg-red-50 border border-red-200 text-red-700 text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2",
								children: [/* @__PURE__ */ jsxs("svg", {
									width: "15",
									height: "15",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: [/* @__PURE__ */ jsx("circle", {
										cx: "12",
										cy: "12",
										r: "10"
									}), /* @__PURE__ */ jsx("path", { d: "M15 9l-6 6M9 9l6 6" })]
								}), flash.error]
							}),
							props.errors && Object.keys(props.errors).length > 0 && /* @__PURE__ */ jsx("div", {
								className: "bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-xl",
								children: /* @__PURE__ */ jsx("ul", {
									className: "list-disc list-inside space-y-1",
									children: Object.values(props.errors).flat().map((err, i) => /* @__PURE__ */ jsx("li", { children: err }, i))
								})
							})
						]
					}),
					/* @__PURE__ */ jsx("main", {
						className: "flex-1 p-4 sm:p-6",
						children
					})
				]
			}),
			confirmModal && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "w-11 h-11 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4",
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-5 h-5",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
								})
							})
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "text-lg font-bold text-gray-900 mb-1.5",
							children: "Confirm Action"
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-gray-500 text-sm mb-5",
							children: [
								confirmModal.message,
								/* @__PURE__ */ jsx("br", {}),
								"This action cannot be undone."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-2.5",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setConfirmModal(null),
								className: "px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors",
								children: "Cancel"
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => {
									confirmModal.onConfirm();
									setConfirmModal(null);
								},
								className: "px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors",
								children: "Yes, confirm"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { applyAdminTheme as a, setLocalAdminTheme as c, LINK_COLOR_PRESETS as i, ADMIN_THEME_PRESETS as n, applyHeaderNavTheme as o, HEADER_NAV_COLOR_PRESETS as r, generateThemePalette as s, AdminLayout as t };
