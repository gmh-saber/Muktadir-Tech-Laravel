import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, Link, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
//#region resources/js/Pages/Admin/Orders/Create.jsx
function OrderCreate({ initialProducts = [], shipInside = 60, shipOutside = 120, taxPercent = 0 }) {
	const { data, setData, post, processing, errors } = useForm({
		customer_name: "",
		customer_phone: "",
		customer_email: "",
		shipping_address: "",
		city: "",
		postal_code: "",
		shipping_zone: "inside_dhaka",
		items: [],
		discount_amount: 0,
		shipping_charge: shipInside,
		internal_note: "",
		delivery_note: ""
	});
	const [searchTerm, setSearchTerm] = useState("");
	const [searchResults, setSearchResults] = useState(initialProducts);
	const [isSearching, setIsSearching] = useState(false);
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const searchTimeout = useRef(null);
	const searchContainerRef = useRef(null);
	const [fraudResult, setFraudResult] = useState(null);
	const [isCheckingFraud, setIsCheckingFraud] = useState(false);
	const [cartItems, setCartItems] = useState([]);
	useEffect(() => {
		setData("items", cartItems.map((i) => ({
			product_id: i.id,
			qty: i.qty,
			price: parseFloat(i.price) || 0
		})));
	}, [cartItems]);
	useEffect(() => {
		setData("shipping_charge", data.shipping_zone === "inside_dhaka" ? shipInside : shipOutside);
	}, [
		data.shipping_zone,
		shipInside,
		shipOutside
	]);
	useEffect(() => {
		const phone = (data.customer_phone || "").trim();
		if (phone.length >= 11) {
			setIsCheckingFraud(true);
			const timer = setTimeout(() => {
				fetch("/admin/orders/check-fraud", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						"X-CSRF-TOKEN": document.querySelector("meta[name=\"csrf-token\"]")?.content || "",
						"Accept": "application/json"
					},
					body: JSON.stringify({ phone })
				}).then((res) => res.json()).then((result) => {
					setFraudResult(result?.provider ? result : null);
				}).catch(() => setFraudResult(null)).finally(() => setIsCheckingFraud(false));
			}, 600);
			return () => clearTimeout(timer);
		}
		setFraudResult(null);
		setIsCheckingFraud(false);
	}, [data.customer_phone]);
	useEffect(() => {
		const handleClickOutside = (e) => {
			if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) setDropdownOpen(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	const handleSearch = (term) => {
		setSearchTerm(term);
		setDropdownOpen(true);
		if (searchTimeout.current) clearTimeout(searchTimeout.current);
		if (!term.trim()) {
			setSearchResults(initialProducts);
			return;
		}
		setIsSearching(true);
		searchTimeout.current = setTimeout(() => {
			fetch(`/admin/orders/product-search?q=${encodeURIComponent(term)}`).then((res) => res.json()).then((results) => {
				setSearchResults(results);
				setIsSearching(false);
			}).catch(() => setIsSearching(false));
		}, 250);
	};
	const addToCart = (product) => {
		if (product.stock_quantity < 1) {
			alert("This product is out of stock.");
			return;
		}
		setCartItems((prev) => {
			const exists = prev.find((i) => i.id === product.id);
			if (exists) {
				if (exists.qty + 1 > product.stock_quantity) {
					alert(`Cannot add more than available stock (${product.stock_quantity}).`);
					return prev;
				}
				return prev.map((i) => i.id === product.id ? {
					...i,
					qty: i.qty + 1
				} : i);
			}
			return [...prev, {
				...product,
				qty: 1,
				price: product.price
			}];
		});
		setSearchTerm("");
		setDropdownOpen(false);
	};
	const updateQty = (id, newQty) => {
		if (newQty < 1) return;
		setCartItems((prev) => prev.map((i) => {
			if (i.id === id) {
				if (newQty > i.stock_quantity) {
					alert(`Cannot exceed available stock (${i.stock_quantity}).`);
					return i;
				}
				return {
					...i,
					qty: newQty
				};
			}
			return i;
		}));
	};
	const updatePrice = (id, newPrice) => {
		const p = parseFloat(newPrice);
		setCartItems((prev) => prev.map((i) => {
			if (i.id === id) return {
				...i,
				price: isNaN(p) ? 0 : Math.max(0, p)
			};
			return i;
		}));
	};
	const removeFromCart = (id) => {
		setCartItems((prev) => prev.filter((i) => i.id !== id));
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (cartItems.length === 0) {
			alert("Please select at least one product for this order.");
			return;
		}
		post("/admin/orders", { preserveScroll: true });
	};
	const subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) || 0) * item.qty, 0);
	const discount = parseFloat(data.discount_amount || 0);
	const shipping = parseFloat(data.shipping_charge || 0);
	const taxable = Math.max(0, subtotal - discount);
	const tax = Math.round(taxable * taxPercent / 100);
	const total = taxable + shipping + tax;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Create Order" }), /* @__PURE__ */ jsx(AdminLayout, { children: /* @__PURE__ */ jsxs("div", {
		className: "w-full max-w-7xl mx-auto space-y-6 min-w-0",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ jsx(Link, {
				href: "/admin/orders",
				className: "p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors",
				children: /* @__PURE__ */ jsx("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 19l-7-7 7-7" })
				})
			}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-xl font-bold text-gray-900",
				children: "Create Manual Order"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-sm text-gray-500 mt-0.5",
				children: "Select products, set custom pricing & create order on behalf of customer"
			})] })]
		}), /* @__PURE__ */ jsxs("form", {
			onSubmit: handleSubmit,
			className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "lg:col-span-2 space-y-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-visible",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "p-5 border-b border-gray-50",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								className: "text-base font-semibold text-gray-900",
								children: "Select Products"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 mt-0.5",
								children: "Search or click to select products and customize prices"
							})] }), cartItems.length > 0 && /* @__PURE__ */ jsxs("span", {
								className: "text-xs bg-orange-100 text-orange-700 font-bold px-2.5 py-1 rounded-full",
								children: [
									cartItems.length,
									" ",
									cartItems.length === 1 ? "item" : "items",
									" in order"
								]
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-4 relative",
							ref: searchContainerRef,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ jsxs("svg", {
										className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400",
										width: "16",
										height: "16",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										children: [/* @__PURE__ */ jsx("circle", {
											cx: "11",
											cy: "11",
											r: "8"
										}), /* @__PURE__ */ jsx("path", { d: "M21 21l-4.35-4.35" })]
									}),
									/* @__PURE__ */ jsx("input", {
										type: "text",
										placeholder: "Click to browse or search products by name / SKU...",
										value: searchTerm,
										onFocus: () => setDropdownOpen(true),
										onChange: (e) => handleSearch(e.target.value),
										className: "w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
									}),
									isSearching ? /* @__PURE__ */ jsx("div", {
										className: "absolute right-3.5 top-1/2 -translate-y-1/2",
										children: /* @__PURE__ */ jsxs("svg", {
											className: "animate-spin h-4 w-4 text-orange-500",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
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
										})
									}) : /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setDropdownOpen(!dropdownOpen),
										className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1",
										children: /* @__PURE__ */ jsx("svg", {
											width: "14",
											height: "14",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.5",
											children: /* @__PURE__ */ jsx("path", { d: "M6 9l6 6 6-6" })
										})
									})
								]
							}), dropdownOpen && /* @__PURE__ */ jsx("div", {
								className: "absolute z-20 mt-2 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 max-h-80 overflow-y-auto divide-y divide-gray-50",
								children: searchResults.length === 0 ? /* @__PURE__ */ jsxs("div", {
									className: "p-4 text-center text-xs text-gray-400",
									children: [
										"No products found matching “",
										searchTerm,
										"”"
									]
								}) : searchResults.map((product) => {
									const isAdded = cartItems.some((i) => i.id === product.id);
									return /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => addToCart(product),
										className: `w-full flex items-center gap-3.5 p-3.5 text-left hover:bg-orange-50/50 transition-colors ${isAdded ? "bg-orange-50/30" : ""}`,
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "h-11 w-11 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden border border-gray-100 flex items-center justify-center",
												children: product.image ? /* @__PURE__ */ jsx("img", {
													src: product.image.startsWith("http") ? product.image : `/${product.image}`,
													alt: product.name,
													className: "h-full w-full object-cover"
												}) : /* @__PURE__ */ jsx("svg", {
													className: "h-5 w-5 text-gray-400",
													fill: "none",
													viewBox: "0 0 24 24",
													stroke: "currentColor",
													children: /* @__PURE__ */ jsx("path", {
														strokeLinecap: "round",
														strokeLinejoin: "round",
														strokeWidth: "2",
														d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
													})
												})
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex-1 min-w-0",
												children: [/* @__PURE__ */ jsx("p", {
													className: "text-sm font-semibold text-gray-900 truncate",
													children: product.name
												}), /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2 mt-0.5",
													children: [
														/* @__PURE__ */ jsxs("span", {
															className: "text-xs text-gray-400 font-mono",
															children: ["SKU: ", product.sku || "N/A"]
														}),
														/* @__PURE__ */ jsx("span", {
															className: "text-xs text-gray-300",
															children: "•"
														}),
														/* @__PURE__ */ jsxs("span", {
															className: `text-xs font-semibold ${product.stock_quantity > 5 ? "text-green-600" : product.stock_quantity > 0 ? "text-amber-600" : "text-red-500"}`,
															children: ["Stock: ", product.stock_quantity]
														})
													]
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "text-right shrink-0",
												children: [/* @__PURE__ */ jsxs("p", {
													className: "text-sm font-extrabold text-gray-900",
													children: ["৳", Number(product.price).toLocaleString()]
												}), isAdded ? /* @__PURE__ */ jsx("span", {
													className: "text-[10px] text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded",
													children: "Added +"
												}) : /* @__PURE__ */ jsx("span", {
													className: "text-[10px] text-orange-600 font-bold bg-orange-50 px-1.5 py-0.5 rounded",
													children: "+ Add"
												})]
											})
										]
									}, product.id);
								})
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "p-5",
						children: [cartItems.length === 0 ? /* @__PURE__ */ jsxs("div", {
							className: "text-center py-10 text-gray-400 bg-gray-50/50 rounded-xl border border-dashed border-gray-200",
							children: [
								/* @__PURE__ */ jsx("svg", {
									className: "mx-auto h-10 w-10 mb-2 opacity-40 text-gray-400",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.5",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
									})
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-medium text-gray-600",
									children: "No products added to order yet"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-400 mt-1",
									children: "Search or select from the dropdown above to add products"
								})
							]
						}) : /* @__PURE__ */ jsxs("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "hidden sm:grid sm:grid-cols-12 gap-3 text-xs font-semibold text-gray-400 uppercase pb-2 border-b border-gray-100",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "col-span-5",
										children: "Product"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-3 text-center",
										children: "Unit Price (Editable)"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-2 text-center",
										children: "Quantity"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "col-span-2 text-right",
										children: "Subtotal"
									})
								]
							}), cartItems.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "p-3 bg-gray-50/70 hover:bg-gray-50 rounded-xl border border-gray-100 flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-3 transition-colors",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "sm:col-span-5 flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ jsx("div", {
											className: "h-10 w-10 rounded-lg bg-white overflow-hidden border border-gray-200 flex-shrink-0 flex items-center justify-center",
											children: item.image ? /* @__PURE__ */ jsx("img", {
												src: item.image.startsWith("http") ? item.image : `/${item.image}`,
												alt: item.name,
												className: "h-full w-full object-cover"
											}) : /* @__PURE__ */ jsx("svg", {
												className: "h-5 w-5 text-gray-400",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													strokeWidth: "2",
													d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
												})
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ jsx("p", {
												className: "text-sm font-semibold text-gray-900 truncate",
												children: item.name
											}), /* @__PURE__ */ jsxs("p", {
												className: "text-xs text-gray-400 font-mono",
												children: ["Stock: ", item.stock_quantity]
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "sm:col-span-3 flex items-center justify-between sm:justify-center gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "sm:hidden text-xs text-gray-500",
											children: "Price:"
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex items-center bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-orange-500/30 focus-within:border-orange-500 transition-all shadow-sm",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-xs font-bold text-gray-400 mr-1",
												children: "৳"
											}), /* @__PURE__ */ jsx("input", {
												type: "number",
												min: "0",
												step: "any",
												value: item.price,
												onChange: (e) => updatePrice(item.id, e.target.value),
												className: "w-20 text-sm font-bold text-gray-900 bg-transparent border-none p-0 focus:outline-none",
												title: "Custom Unit Price"
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "sm:col-span-2 flex items-center justify-between sm:justify-center gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "sm:hidden text-xs text-gray-500",
											children: "Qty:"
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex items-center bg-white rounded-lg border border-gray-200 shadow-sm",
											children: [
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => updateQty(item.id, item.qty - 1),
													className: "px-2.5 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors font-bold text-sm",
													children: "-"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-sm font-bold w-7 text-center",
													children: item.qty
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => updateQty(item.id, item.qty + 1),
													className: "px-2.5 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors font-bold text-sm",
													children: "+"
												})
											]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "sm:col-span-2 flex items-center justify-between sm:justify-end gap-2",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "sm:hidden text-xs text-gray-500",
												children: "Subtotal:"
											}),
											/* @__PURE__ */ jsxs("span", {
												className: "text-sm font-extrabold text-gray-900",
												children: ["৳", Number((parseFloat(item.price) || 0) * item.qty).toLocaleString()]
											}),
											/* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => removeFromCart(item.id),
												className: "p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-1",
												title: "Remove item",
												children: /* @__PURE__ */ jsx("svg", {
													width: "15",
													height: "15",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2",
													children: /* @__PURE__ */ jsx("path", { d: "M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" })
												})
											})
										]
									})
								]
							}, item.id))]
						}), errors.items && /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-red-500",
							children: errors.items
						})]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-base font-semibold text-gray-900",
						children: "Customer Details"
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "Full Name *"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									required: true,
									value: data.customer_name,
									onChange: (e) => setData("customer_name", e.target.value),
									placeholder: "Customer Name",
									className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
								}),
								errors.customer_name && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-red-500",
									children: errors.customer_name
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "Phone Number *"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "tel",
									required: true,
									placeholder: "01XXXXXXXXX",
									value: data.customer_phone,
									onChange: (e) => setData("customer_phone", e.target.value),
									className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
								}),
								errors.customer_phone && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-red-500",
									children: errors.customer_phone
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-2 min-h-[24px]",
									children: isCheckingFraud ? /* @__PURE__ */ jsxs("div", {
										className: "flex items-center text-xs text-gray-500",
										children: [/* @__PURE__ */ jsxs("svg", {
											className: "animate-spin h-3.5 w-3.5 mr-1 text-orange-500",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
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
												d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
											})]
										}), "Checking Fraud API..."]
									}) : fraudResult ? /* @__PURE__ */ jsxs("div", {
										className: "flex items-center space-x-2 flex-wrap gap-y-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: `inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${fraudResult.risk_level === "safe" ? "bg-green-100 text-green-800" : fraudResult.risk_level === "medium" ? "bg-yellow-100 text-yellow-800" : fraudResult.risk_level === "high" ? "bg-orange-100 text-orange-800" : "bg-red-100 text-red-800"}`,
											children: fraudResult.risk_label
										}), /* @__PURE__ */ jsxs("span", {
											className: "text-xs text-gray-500",
											children: [
												fraudResult.provider === "steadfast" ? "Steadfast" : "BD Courier",
												":",
												" ",
												fraudResult.metrics?.find((m) => m.label === "Trust Score" || m.label === "Success Ratio")?.value || "Unknown"
											]
										})]
									}) : null
								})
							] }),
							/* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
										children: "Email Address (Optional)"
									}),
									/* @__PURE__ */ jsx("input", {
										type: "email",
										placeholder: "customer@example.com",
										value: data.customer_email,
										onChange: (e) => setData("customer_email", e.target.value),
										className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
									}),
									errors.customer_email && /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs text-red-500",
										children: errors.customer_email
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
										children: "Delivery Address *"
									}),
									/* @__PURE__ */ jsx("textarea", {
										required: true,
										rows: "2",
										placeholder: "House, Road, Area, District...",
										value: data.shipping_address,
										onChange: (e) => setData("shipping_address", e.target.value),
										className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all resize-none"
									}),
									errors.shipping_address && /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs text-red-500",
										children: errors.shipping_address
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
									children: "City *"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									required: true,
									placeholder: "e.g. Dhaka, Chittagong",
									value: data.city,
									onChange: (e) => setData("city", e.target.value),
									className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
								}),
								errors.city && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-red-500",
									children: errors.city
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Shipping Zone"
							}), /* @__PURE__ */ jsxs("select", {
								value: data.shipping_zone,
								onChange: (e) => setData("shipping_zone", e.target.value),
								className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all",
								children: [/* @__PURE__ */ jsxs("option", {
									value: "inside_dhaka",
									children: [
										"Inside Dhaka (৳",
										shipInside,
										")"
									]
								}), /* @__PURE__ */ jsxs("option", {
									value: "outside_dhaka",
									children: [
										"Outside Dhaka (৳",
										shipOutside,
										")"
									]
								})]
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Postal Code (Optional)"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								placeholder: "e.g. 1216",
								value: data.postal_code,
								onChange: (e) => setData("postal_code", e.target.value),
								className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Internal Note (Optional)"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								placeholder: "Private note for staff",
								value: data.internal_note,
								onChange: (e) => setData("internal_note", e.target.value),
								className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5",
								children: "Customer Delivery Note (Optional)"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								placeholder: "Special delivery note from customer",
								value: data.delivery_note,
								onChange: (e) => setData("delivery_note", e.target.value),
								className: "w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
							})] })
						]
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "space-y-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "text-base font-semibold text-gray-900",
							children: "Order Summary"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-gray-600",
									children: [/* @__PURE__ */ jsxs("span", { children: [
										"Subtotal (",
										cartItems.length,
										" ",
										cartItems.length === 1 ? "item" : "items",
										")"
									] }), /* @__PURE__ */ jsxs("span", {
										className: "font-semibold text-gray-900",
										children: ["৳", Number(subtotal).toLocaleString()]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between items-center text-gray-600",
									children: [/* @__PURE__ */ jsx("span", { children: "Discount" }), /* @__PURE__ */ jsxs("div", {
										className: "w-28 relative",
										children: [/* @__PURE__ */ jsx("span", {
											className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs",
											children: "৳"
										}), /* @__PURE__ */ jsx("input", {
											type: "number",
											min: "0",
											step: "any",
											value: data.discount_amount,
											onChange: (e) => setData("discount_amount", e.target.value),
											className: "w-full bg-gray-50 border border-gray-200 rounded-lg pl-6 pr-2 py-1 text-right text-sm font-semibold focus:bg-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
										})]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between items-center text-gray-600",
									children: [/* @__PURE__ */ jsx("span", { children: "Shipping" }), /* @__PURE__ */ jsxs("div", {
										className: "w-28 relative",
										children: [/* @__PURE__ */ jsx("span", {
											className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs",
											children: "৳"
										}), /* @__PURE__ */ jsx("input", {
											type: "number",
											min: "0",
											step: "any",
											value: data.shipping_charge,
											onChange: (e) => setData("shipping_charge", e.target.value),
											className: "w-full bg-gray-50 border border-gray-200 rounded-lg pl-6 pr-2 py-1 text-right text-sm font-semibold focus:bg-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
										})]
									})]
								}),
								taxPercent > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-gray-600",
									children: [/* @__PURE__ */ jsxs("span", { children: [
										"Tax (",
										taxPercent,
										"%)"
									] }), /* @__PURE__ */ jsxs("span", {
										className: "font-semibold text-gray-900",
										children: ["৳", Number(tax).toLocaleString()]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "border-t border-gray-100 pt-3 mt-3 flex justify-between items-center",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-bold text-gray-900 text-base",
										children: "Grand Total"
									}), /* @__PURE__ */ jsxs("span", {
										className: "text-xl font-black text-orange-600",
										children: ["৳", Number(total).toLocaleString()]
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "pt-2",
							children: [/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing || cartItems.length === 0,
								className: "w-full py-3.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-all shadow-sm shadow-orange-200 flex items-center justify-center gap-2",
								children: processing ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
									className: "animate-spin h-4 w-4 text-white",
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
										d: "M4 12a8 8 0 018-8v8H4z"
									})]
								}), "Creating Order..."] }) : "Create Order"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-center text-xs text-gray-400 mt-2.5",
								children: "Order will be created as pre-confirmed with Cash on Delivery."
							})]
						})
					]
				})
			})]
		})]
	}) })] });
}
//#endregion
export { OrderCreate as default };
