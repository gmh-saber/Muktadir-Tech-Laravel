import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { t as ProductCard } from "./ProductCard-4A66QWB9.js";
import { Head, Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
//#region resources/js/Pages/Storefront/Wishlist.jsx
function Wishlist() {
	const [wishlist, setWishlist] = useState([]);
	useEffect(() => {
		const saved = localStorage.getItem("projoss_wishlist");
		if (saved) try {
			setWishlist(JSON.parse(saved));
		} catch (e) {
			console.error("Failed to parse wishlist", e);
		}
		const handleUpdate = () => {
			const updated = localStorage.getItem("projoss_wishlist");
			setWishlist(updated ? JSON.parse(updated) : []);
		};
		window.addEventListener("wishlist-updated", handleUpdate);
		return () => window.removeEventListener("wishlist-updated", handleUpdate);
	}, []);
	const clearWishlist = () => {
		if (confirm("Are you sure you want to clear your wishlist?")) {
			localStorage.removeItem("projoss_wishlist");
			setWishlist([]);
			window.dispatchEvent(new Event("wishlist-updated"));
		}
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "My Wishlist" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-7xl mx-auto px-4 py-8 md:py-12",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-col sm:flex-row items-center justify-between gap-4 mb-8",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight",
				children: "My Wishlist"
			}), wishlist.length > 0 && /* @__PURE__ */ jsx("button", {
				onClick: clearWishlist,
				className: "text-sm font-semibold text-red-500 hover:text-red-700 hover:underline",
				children: "Clear Wishlist"
			})]
		}), wishlist.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5",
			children: wishlist.map((product) => /* @__PURE__ */ jsx(ProductCard, { product }, product.id))
		}) : /* @__PURE__ */ jsxs("div", {
			className: "text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-5xl mb-4 block",
					children: "💖"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-bold text-gray-900 mb-2",
					children: "Your wishlist is empty"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-500 mb-6 max-w-md mx-auto",
					children: "Looks like you haven't added any products to your wishlist yet. Explore our store to find your favorites!"
				}),
				/* @__PURE__ */ jsx(Link, {
					href: "/shop",
					className: "inline-block bg-[#f15a24] text-white font-bold py-3 px-8 rounded-xl shadow hover:bg-[#d94b1a] transition-colors",
					children: "Continue Shopping"
				})
			]
		})]
	})] });
}
//#endregion
export { Wishlist as default };
