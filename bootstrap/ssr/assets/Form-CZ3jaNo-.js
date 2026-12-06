import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import SectionEditor from "./SectionEditor-CsXCFgp5.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/LandingPages/Form.jsx
var inputClass = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300";
function Field({ label, error, children, required }) {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("label", {
			className: "block text-sm font-medium text-gray-700 mb-1.5",
			children: [label, required && /* @__PURE__ */ jsx("span", {
				className: "text-red-400 ml-0.5",
				children: "*"
			})]
		}),
		children,
		error && /* @__PURE__ */ jsx("p", {
			className: "text-red-500 text-xs mt-1",
			children: error
		})
	] });
}
function DesignChooser({ designs }) {
	const handleChoose = (designKey) => {
		router.get("/admin/landing-pages/create", { design: designKey });
	};
	const handleToggle = (designKey) => {
		router.patch(`/admin/landing-pages/designs/${designKey}/toggle`, {}, { preserveScroll: true });
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Choose Landing Page Design" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Create Landing Page",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-lg font-semibold text-gray-900",
					children: "Choose a Design"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm text-gray-500 mt-0.5",
					children: "Select a design template to start your landing page."
				})] }), /* @__PURE__ */ jsxs("a", {
					href: "/admin/landing-pages",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Back"]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
				children: designs && Object.entries(designs).map(([key, design]) => /* @__PURE__ */ jsxs("div", {
					className: `bg-white rounded-2xl border-2 transition-all overflow-hidden ${design.visible ? "border-gray-100 hover:border-orange-200 shadow-sm" : "border-dashed border-gray-200 opacity-60"}`,
					children: [
						design.preview_url && /* @__PURE__ */ jsx("img", {
							src: design.preview_url,
							alt: design.label,
							className: "w-full h-40 object-cover object-top"
						}),
						!design.preview_url && /* @__PURE__ */ jsx("div", {
							className: "w-full h-40 bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center",
							children: /* @__PURE__ */ jsx("span", {
								className: "text-4xl",
								children: "🎨"
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "p-4 space-y-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "font-semibold text-gray-900",
									children: design.label
								}), design.description && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-500 mt-0.5",
									children: design.description
								})] }), /* @__PURE__ */ jsx("span", {
									className: `shrink-0 px-2 py-0.5 text-xs font-medium rounded-full ${design.visible ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`,
									children: design.visible ? "Visible" : "Hidden"
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex gap-2",
								children: [
									design.visible && /* @__PURE__ */ jsx("button", {
										onClick: () => handleChoose(key),
										className: "flex-1 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors",
										children: "Use this design"
									}),
									/* @__PURE__ */ jsx("button", {
										onClick: () => handleToggle(key),
										className: "px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-medium transition-colors",
										children: design.visible ? "Hide" : "Show"
									}),
									design.preview_url && /* @__PURE__ */ jsx("a", {
										href: `/admin/landing-pages/designs/${key}/preview`,
										target: "_blank",
										rel: "noopener",
										className: "px-3 py-2 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors",
										children: "Preview"
									})
								]
							})]
						})
					]
				}, key))
			})]
		})
	})] });
}
function LandingPageForm({ page, choosingDesign, designs, products, sections, c }) {
	if (choosingDesign) return /* @__PURE__ */ jsx(DesignChooser, { designs });
	const p = page || {};
	const isEdit = !!p.id;
	const { data, setData, post, put, processing, errors } = useForm({
		title: p.title || "",
		slug: p.slug || "",
		product_id: p.product_id || "",
		is_active: p.is_active ?? true,
		meta_title: c?.meta_title || "",
		meta_description: c?.meta_description || ""
	});
	const submitSetup = (e) => {
		e.preventDefault();
		if (isEdit) put(`/admin/landing-pages/${p.id}`, {
			preserveScroll: true,
			onSuccess: () => {
				router.reload({ only: [
					"page",
					"c",
					"sections"
				] });
			}
		});
		else post("/admin/landing-pages");
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: isEdit ? `Edit: ${p.title}` : "Create Landing Page" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: isEdit ? "Edit Landing Page" : "Create Landing Page",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-4xl space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsxs("a", {
					href: "/admin/landing-pages",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Landing Pages"]
				}), isEdit && /* @__PURE__ */ jsx("a", {
					href: `/lp/${p.slug}`,
					target: "_blank",
					rel: "noopener",
					className: "px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium rounded-lg transition-colors",
					children: "Preview Live Page"
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-5 items-start",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "md:col-span-2 space-y-5",
					children: [isEdit && sections && Object.entries(sections).filter(([k]) => k !== "setup").map(([key, meta]) => /* @__PURE__ */ jsx(SectionEditor, {
						pageId: p.id,
						sectionKey: key,
						meta,
						initialContent: c
					}, key)), !isEdit && /* @__PURE__ */ jsx("div", {
						className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center",
						children: /* @__PURE__ */ jsx("p", {
							className: "text-gray-500",
							children: "Please create the page first to edit design sections."
						})
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "space-y-5 sticky top-24",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: submitSetup,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
									children: "Page Setup"
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Title",
									required: true,
									error: errors.title,
									children: /* @__PURE__ */ jsx("input", {
										value: data.title,
										onChange: (e) => setData("title", e.target.value),
										className: inputClass,
										required: true
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "URL Slug",
									error: errors.slug,
									children: /* @__PURE__ */ jsx("input", {
										value: data.slug,
										onChange: (e) => setData("slug", e.target.value),
										className: inputClass,
										placeholder: "Leave blank to auto-generate"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Linked Product",
									required: true,
									error: errors.product_id,
									children: /* @__PURE__ */ jsxs("select", {
										value: data.product_id,
										onChange: (e) => setData("product_id", e.target.value),
										className: inputClass,
										required: true,
										children: [/* @__PURE__ */ jsx("option", {
											value: "",
											children: "Select a product..."
										}), products?.map((prod) => /* @__PURE__ */ jsxs("option", {
											value: prod.id,
											children: [
												prod.name,
												" (৳",
												prod.sale_price || prod.regular_price,
												")"
											]
										}, prod.id))]
									})
								}),
								/* @__PURE__ */ jsxs("label", {
									className: "flex items-center gap-3 cursor-pointer pt-2",
									children: [/* @__PURE__ */ jsx("input", {
										type: "checkbox",
										checked: data.is_active,
										onChange: (e) => setData("is_active", e.target.checked),
										className: "h-4 w-4 accent-orange-500 rounded"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-sm font-medium text-gray-700",
										children: "Published (Visible)"
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 space-y-4",
									children: [/* @__PURE__ */ jsx(Field, {
										label: "Meta Title",
										error: errors.meta_title,
										children: /* @__PURE__ */ jsx("input", {
											value: data.meta_title,
											onChange: (e) => setData("meta_title", e.target.value),
											className: inputClass,
											placeholder: "Defaults to page title"
										})
									}), /* @__PURE__ */ jsx(Field, {
										label: "Meta Description",
										error: errors.meta_description,
										children: /* @__PURE__ */ jsx("textarea", {
											value: data.meta_description,
											onChange: (e) => setData("meta_description", e.target.value),
											rows: 3,
											className: inputClass
										})
									})]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mt-5",
							children: [/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing,
								className: "w-full py-3 bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors cursor-pointer",
								children: processing ? "Saving..." : "Save Page Setup (Title & URL)"
							}), isEdit && /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => {
									if (confirm("Are you sure you want to delete this landing page?")) router.delete(`/admin/landing-pages/${p.id}`);
								},
								className: "w-full mt-3 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium rounded-xl transition-colors cursor-pointer",
								children: "Delete Page"
							})]
						})]
					})
				})]
			})]
		})
	})] });
}
//#endregion
export { LandingPageForm as default };
