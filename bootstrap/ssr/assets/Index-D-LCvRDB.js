import { r as imageUrl } from "./utils-B7t-WX31.js";
import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Brands/Index.jsx
function BrandsIndex({ brands, filters, metrics }) {
	const [search, setSearch] = useState(filters?.q || "");
	const [statusFilter, setStatusFilter] = useState(filters?.status || "");
	const [modalOpen, setModalOpen] = useState(false);
	const [editingBrand, setEditingBrand] = useState(null);
	const [deleteModal, setDeleteModal] = useState(null);
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		slug: "",
		description: "",
		website: "",
		is_active: true,
		is_featured: false,
		logo_file: null,
		logo_preview: null,
		remove_logo: false
	});
	const openCreateModal = () => {
		setEditingBrand(null);
		setFormData({
			name: "",
			slug: "",
			description: "",
			website: "",
			is_active: true,
			is_featured: false,
			logo_file: null,
			logo_preview: null,
			remove_logo: false
		});
		setModalOpen(true);
	};
	const openEditModal = (brand) => {
		setEditingBrand(brand);
		setFormData({
			name: brand.name || "",
			slug: brand.slug || "",
			description: brand.description || "",
			website: brand.website || "",
			is_active: !!brand.is_active,
			is_featured: !!brand.is_featured,
			logo_file: null,
			logo_preview: brand.logo_path ? imageUrl(brand.logo_path) : null,
			remove_logo: false
		});
		setModalOpen(true);
	};
	const handleNameChange = (val) => {
		setFormData((prev) => ({
			...prev,
			name: val,
			slug: !editingBrand ? val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") : prev.slug
		}));
	};
	const handleSearch = (e) => {
		e.preventDefault();
		router.get("/admin/brands", {
			q: search,
			status: statusFilter
		}, {
			preserveState: true,
			replace: true
		});
	};
	const handleFilterChange = (val) => {
		setStatusFilter(val);
		router.get("/admin/brands", {
			q: search,
			status: val
		}, {
			preserveState: true,
			replace: true
		});
	};
	const handleLogoChange = (file) => {
		if (!file) return;
		setFormData((prev) => ({
			...prev,
			logo_file: file,
			logo_preview: URL.createObjectURL(file),
			remove_logo: false
		}));
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setLoading(true);
		const data = new FormData();
		data.append("name", formData.name);
		if (formData.slug) data.append("slug", formData.slug);
		if (formData.description) data.append("description", formData.description);
		if (formData.website) data.append("website", formData.website);
		data.append("is_active", formData.is_active ? "1" : "0");
		data.append("is_featured", formData.is_featured ? "1" : "0");
		if (formData.logo_file) data.append("logo", formData.logo_file);
		if (formData.remove_logo) data.append("remove_logo", "1");
		if (editingBrand) {
			data.append("_method", "PUT");
			router.post(`/admin/brands/${editingBrand.id}`, data, {
				onSuccess: () => {
					setModalOpen(false);
					setLoading(false);
				},
				onError: () => setLoading(false)
			});
		} else router.post("/admin/brands", data, {
			onSuccess: () => {
				setModalOpen(false);
				setLoading(false);
			},
			onError: () => setLoading(false)
		});
	};
	const toggleBrandStatus = (brand) => {
		router.patch(`/admin/brands/${brand.id}/toggle`, {}, { preserveScroll: true });
	};
	const executeDelete = () => {
		if (!deleteModal) return;
		router.delete(`/admin/brands/${deleteModal.id}`, { onSuccess: () => setDeleteModal(null) });
	};
	const brandList = brands?.data || [];
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Brands Management" }), /* @__PURE__ */ jsxs(AdminLayout, {
		title: "Brands (ব্র্যান্ডস)",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
							className: "text-xl font-extrabold text-gray-900 tracking-tight",
							children: "Marketplace Brands"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-500 mt-0.5",
							children: "Manage product manufacturers and brands. Products can be assigned to brands for easy filtering."
						})] }), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: openCreateModal,
							className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md shadow-orange-500/20 flex items-center gap-2 cursor-pointer shrink-0",
							children: [/* @__PURE__ */ jsx("svg", {
								width: "16",
								height: "16",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.5",
								children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
							}), /* @__PURE__ */ jsx("span", { children: "Add New Brand" })]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold text-gray-500 block",
									children: "Total Brands"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-2xl font-black text-gray-900 mt-1 block",
									children: metrics?.total || 0
								})] }), /* @__PURE__ */ jsx("div", {
									className: "w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center",
									children: /* @__PURE__ */ jsxs("svg", {
										width: "18",
										height: "18",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: [
											/* @__PURE__ */ jsx("path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" }),
											/* @__PURE__ */ jsx("path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" }),
											/* @__PURE__ */ jsx("path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" }),
											/* @__PURE__ */ jsx("path", { d: "M10 6h4" }),
											/* @__PURE__ */ jsx("path", { d: "M10 10h4" }),
											/* @__PURE__ */ jsx("path", { d: "M10 14h4" }),
											/* @__PURE__ */ jsx("path", { d: "M10 18h4" })
										]
									})
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold text-gray-500 block",
									children: "Active Brands"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-2xl font-black text-emerald-600 mt-1 block",
									children: metrics?.active || 0
								})] }), /* @__PURE__ */ jsx("div", {
									className: "w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center",
									children: /* @__PURE__ */ jsx("svg", {
										width: "18",
										height: "18",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
									})
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold text-gray-500 block",
									children: "Featured on Home"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-2xl font-black text-blue-600 mt-1 block",
									children: metrics?.featured || 0
								})] }), /* @__PURE__ */ jsx("div", {
									className: "w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center",
									children: /* @__PURE__ */ jsx("svg", {
										width: "18",
										height: "18",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ jsx("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("form", {
							onSubmit: handleSearch,
							className: "relative w-full sm:max-w-md",
							children: [/* @__PURE__ */ jsx("input", {
								type: "text",
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search by brand name or slug...",
								className: "w-full pl-9 pr-4 py-2 text-xs sm:text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all"
							}), /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4 text-gray-400 absolute left-3 top-3",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: "2",
									d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
								})
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "flex items-center gap-2 w-full sm:w-auto justify-end",
							children: /* @__PURE__ */ jsxs("select", {
								value: statusFilter,
								onChange: (e) => handleFilterChange(e.target.value),
								className: "border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-300",
								children: [
									/* @__PURE__ */ jsx("option", {
										value: "",
										children: "All Statuses"
									}),
									/* @__PURE__ */ jsx("option", {
										value: "active",
										children: "Active Only"
									}),
									/* @__PURE__ */ jsx("option", {
										value: "inactive",
										children: "Inactive Only"
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
						children: [/* @__PURE__ */ jsx("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ jsxs("table", {
								className: "w-full text-left text-sm",
								children: [/* @__PURE__ */ jsx("thead", {
									className: "bg-gray-50/75 border-b border-gray-100 text-xs font-bold text-gray-600 uppercase tracking-wider",
									children: /* @__PURE__ */ jsxs("tr", { children: [
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4 w-16",
											children: "Logo"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4",
											children: "Brand Name"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4",
											children: "Slug (URL)"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4 text-center",
											children: "Products"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4 text-center",
											children: "Featured"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4 text-center",
											children: "Status"
										}),
										/* @__PURE__ */ jsx("th", {
											className: "py-3.5 px-4 text-right",
											children: "Actions"
										})
									] })
								}), /* @__PURE__ */ jsx("tbody", {
									className: "divide-y divide-gray-50",
									children: brandList.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
										colSpan: "7",
										className: "py-12 text-center text-gray-400",
										children: /* @__PURE__ */ jsxs("div", {
											className: "max-w-xs mx-auto",
											children: [
												/* @__PURE__ */ jsx("svg", {
													className: "w-12 h-12 mx-auto text-gray-300 mb-3",
													fill: "none",
													viewBox: "0 0 24 24",
													stroke: "currentColor",
													children: /* @__PURE__ */ jsx("path", {
														strokeLinecap: "round",
														strokeLinejoin: "round",
														strokeWidth: "1",
														d: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
													})
												}),
												/* @__PURE__ */ jsx("p", {
													className: "font-semibold text-gray-700",
													children: "No brands found"
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-xs text-gray-500 mt-1",
													children: "Create your first brand to organize products."
												})
											]
										})
									}) }) : brandList.map((brand) => /* @__PURE__ */ jsxs("tr", {
										className: "hover:bg-gray-50/50 transition-colors",
										children: [
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4",
												children: /* @__PURE__ */ jsx("div", {
													className: "w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center p-1 overflow-hidden shrink-0 shadow-2xs",
													children: brand.logo_path ? /* @__PURE__ */ jsx("img", {
														src: imageUrl(brand.logo_path),
														alt: brand.name,
														className: "w-full h-full object-contain"
													}) : /* @__PURE__ */ jsx("span", {
														className: "text-sm font-bold text-gray-400 uppercase",
														children: brand.name.substring(0, 2)
													})
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4",
												children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
													className: "font-bold text-gray-900 block",
													children: brand.name
												}), brand.description && /* @__PURE__ */ jsx("span", {
													className: "text-xs text-gray-400 truncate block max-w-xs mt-0.5",
													children: brand.description
												})] })
											}),
											/* @__PURE__ */ jsxs("td", {
												className: "py-3 px-4 font-mono text-xs text-gray-500",
												children: ["/shop?brand=", brand.slug]
											}),
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4 text-center",
												children: /* @__PURE__ */ jsxs("a", {
													href: `/admin/products?brand=${encodeURIComponent(brand.name)}`,
													className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-700 text-xs font-bold transition-colors",
													title: "View products under this brand",
													children: [/* @__PURE__ */ jsx("span", { children: brand.products_count ?? 0 }), /* @__PURE__ */ jsx("span", {
														className: "text-[10px] font-normal text-gray-400",
														children: "items"
													})]
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4 text-center",
												children: brand.is_featured ? /* @__PURE__ */ jsx("span", {
													className: "inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200",
													children: "★ Featured"
												}) : /* @__PURE__ */ jsx("span", {
													className: "text-gray-300 text-xs",
													children: "—"
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4 text-center",
												children: /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => toggleBrandStatus(brand),
													className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${brand.is_active ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100" : "bg-gray-100 text-gray-500 border border-gray-200 hover:bg-gray-200"}`,
													children: [/* @__PURE__ */ jsx("span", { className: `w-1.5 h-1.5 rounded-full ${brand.is_active ? "bg-emerald-500" : "bg-gray-400"}` }), brand.is_active ? "Active" : "Inactive"]
												})
											}),
											/* @__PURE__ */ jsx("td", {
												className: "py-3 px-4 text-right",
												children: /* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-end gap-1.5",
													children: [/* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => openEditModal(brand),
														className: "p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer",
														title: "Edit Brand",
														children: /* @__PURE__ */ jsx("svg", {
															className: "w-4 h-4",
															fill: "none",
															viewBox: "0 0 24 24",
															stroke: "currentColor",
															children: /* @__PURE__ */ jsx("path", {
																strokeLinecap: "round",
																strokeLinejoin: "round",
																strokeWidth: "2",
																d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
															})
														})
													}), /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => setDeleteModal(brand),
														className: "p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",
														title: "Delete Brand",
														children: /* @__PURE__ */ jsx("svg", {
															className: "w-4 h-4",
															fill: "none",
															viewBox: "0 0 24 24",
															stroke: "currentColor",
															children: /* @__PURE__ */ jsx("path", {
																strokeLinecap: "round",
																strokeLinejoin: "round",
																strokeWidth: "2",
																d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
															})
														})
													})]
												})
											})
										]
									}, brand.id))
								})]
							})
						}), brands?.links?.length > 3 && /* @__PURE__ */ jsxs("div", {
							className: "p-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500",
							children: [/* @__PURE__ */ jsxs("span", { children: [
								"Showing ",
								brands.from || 0,
								" to ",
								brands.to || 0,
								" of ",
								brands.total,
								" brands"
							] }), /* @__PURE__ */ jsx("div", {
								className: "flex items-center gap-1",
								children: brands.links.map((link, idx) => /* @__PURE__ */ jsx("button", {
									disabled: !link.url || link.active,
									onClick: () => link.url && router.get(link.url),
									dangerouslySetInnerHTML: { __html: link.label },
									className: `px-3 py-1.5 rounded-lg font-medium transition-colors ${link.active ? "bg-orange-500 text-white font-bold" : link.url ? "hover:bg-gray-100 text-gray-700" : "opacity-40 cursor-not-allowed text-gray-400"}`
								}, idx))
							})]
						})]
					})
				]
			}),
			modalOpen && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 overflow-hidden space-y-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between pb-3 border-b border-gray-100",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "text-lg font-bold text-gray-900",
							children: editingBrand ? "Edit Brand" : "Create New Brand"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-500 mt-0.5",
							children: editingBrand ? "Update brand details, logo, and active visibility." : "Add a new brand to associate with your catalog."
						})] }), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setModalOpen(false),
							className: "w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors cursor-pointer",
							children: "✕"
						})]
					}), /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "text-xs font-bold text-gray-700 block mb-1.5",
								children: "Brand Name *"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								required: true,
								value: formData.name,
								onChange: (e) => handleNameChange(e.target.value),
								placeholder: "e.g. Apple, Nike, Samsung",
								className: "w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "text-xs font-bold text-gray-700 block mb-1.5",
								children: "Slug (URL identifier)"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								value: formData.slug,
								onChange: (e) => setFormData((prev) => ({
									...prev,
									slug: e.target.value
								})),
								placeholder: "auto-generated-from-name",
								className: "w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-mono text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-300"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "text-xs font-bold text-gray-700 block mb-1.5",
								children: "Brand Logo Image"
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3",
								children: [formData.logo_preview && !formData.remove_logo ? /* @__PURE__ */ jsxs("div", {
									className: "relative w-16 h-16 rounded-xl border border-gray-200 p-1.5 bg-gray-50 flex items-center justify-center shrink-0",
									children: [/* @__PURE__ */ jsx("img", {
										src: formData.logo_preview,
										alt: "Preview",
										className: "w-full h-full object-contain"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setFormData((prev) => ({
											...prev,
											remove_logo: true,
											logo_file: null
										})),
										className: "absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-xs hover:bg-red-600 cursor-pointer",
										children: "✕"
									})]
								}) : null, /* @__PURE__ */ jsxs("label", {
									className: "flex-1 border-2 border-dashed border-gray-200 hover:border-orange-400 bg-gray-50/50 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer transition-colors",
									children: [
										/* @__PURE__ */ jsx("svg", {
											className: "w-5 h-5 text-gray-400 mb-1",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												strokeWidth: "2",
												d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
											})
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-xs font-semibold text-gray-700",
											children: "Click to upload brand logo"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[10px] text-gray-400",
											children: "PNG, JPG, SVG or WEBP up to 3MB"
										}),
										/* @__PURE__ */ jsx("input", {
											type: "file",
											accept: "image/*",
											className: "hidden",
											onChange: (e) => handleLogoChange(e.target.files?.[0])
										})
									]
								})]
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "text-xs font-bold text-gray-700 block mb-1.5",
								children: "Description (Optional)"
							}), /* @__PURE__ */ jsx("textarea", {
								rows: 2,
								value: formData.description,
								onChange: (e) => setFormData((prev) => ({
									...prev,
									description: e.target.value
								})),
								placeholder: "Short summary about the brand...",
								className: "w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
							})] }),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-2 gap-3 pt-1",
								children: [/* @__PURE__ */ jsxs("label", {
									className: "flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors",
									children: [/* @__PURE__ */ jsx("input", {
										type: "checkbox",
										checked: formData.is_active,
										onChange: (e) => setFormData((prev) => ({
											...prev,
											is_active: e.target.checked
										})),
										className: "h-4 w-4 text-orange-600 rounded focus:ring-orange-500"
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "text-xs font-bold text-gray-900 block",
										children: "Active Status"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[10px] text-gray-400 block",
										children: "Visible in catalog"
									})] })]
								}), /* @__PURE__ */ jsxs("label", {
									className: "flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors",
									children: [/* @__PURE__ */ jsx("input", {
										type: "checkbox",
										checked: formData.is_featured,
										onChange: (e) => setFormData((prev) => ({
											...prev,
											is_featured: e.target.checked
										})),
										className: "h-4 w-4 text-orange-600 rounded focus:ring-orange-500"
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "text-xs font-bold text-gray-900 block",
										children: "Featured"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[10px] text-gray-400 block",
										children: "Show in brands section"
									})] })]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-end gap-2.5 pt-4 border-t border-gray-100",
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setModalOpen(false),
									className: "px-4 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: loading,
									className: "px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/20 disabled:opacity-50 cursor-pointer",
									children: loading ? "Saving..." : editingBrand ? "Update Brand" : "Create Brand"
								})]
							})
						]
					})]
				})
			}),
			deleteModal && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-lg mx-auto",
							children: "!"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "text-center",
							children: [/* @__PURE__ */ jsxs("h4", {
								className: "font-bold text-gray-900",
								children: [
									"Delete Brand \"",
									deleteModal.name,
									"\"?"
								]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-500 mt-1",
								children: "Products attached to this brand will remain intact without a brand. This action cannot be undone."
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-center gap-2 pt-2",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setDeleteModal(null),
								className: "px-4 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50",
								children: "Cancel"
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: executeDelete,
								className: "px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold",
								children: "Yes, Delete"
							})]
						})
					]
				})
			})
		]
	})] });
}
//#endregion
export { BrandsIndex as default };
