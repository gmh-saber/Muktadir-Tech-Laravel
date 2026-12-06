import { n as fileToBase64 } from "./utils-B7t-WX31.js";
import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Categories/Form.jsx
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
function CategoryForm({ category, parents = [] }) {
	const isEdit = !!category.id;
	const [submitting, setSubmitting] = useState(false);
	const { data, setData, post, put, processing, errors } = useForm({
		name: category.name || "",
		slug: category.slug || "",
		parent_id: category.parent_id || "",
		icon: category.icon || "",
		description: category.description || "",
		position: category.position || 0,
		is_active: category.is_active ?? true,
		meta_title: category.meta_title || "",
		meta_description: category.meta_description || "",
		meta_keywords: category.meta_keywords || "",
		image_file: null
	});
	const submit = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		try {
			const formData = new FormData();
			Object.entries(data).forEach(([k, v]) => {
				if (k === "image_file") return;
				if (typeof v === "boolean") formData.append(k, v ? "1" : "0");
				else formData.append(k, v ?? "");
			});
			if (data.image_file) {
				const b64 = await fileToBase64(data.image_file);
				formData.append("image_file_b64", b64);
				formData.append("image_file_name", data.image_file.name || "category.jpg");
			}
			const options = {
				forceFormData: true,
				onFinish: () => setSubmitting(false),
				onError: () => setSubmitting(false)
			};
			if (isEdit) {
				formData.append("_method", "PUT");
				router.post(`/admin/categories/${category.id}`, formData, options);
			} else router.post("/admin/categories", formData, options);
		} catch (err) {
			setSubmitting(false);
			console.error(err);
		}
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: isEdit ? `Edit: ${category.name}` : "Add Category" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: isEdit ? "Edit Category" : "Add Category",
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "max-w-3xl space-y-5",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/admin/categories",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Categories"]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
							children: "Category Details"
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Name",
							required: true,
							error: errors.name,
							children: /* @__PURE__ */ jsx("input", {
								value: data.name,
								onChange: (e) => setData("name", e.target.value),
								className: inputClass,
								required: true
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: "Slug (URL)",
								error: errors.slug,
								children: /* @__PURE__ */ jsx("input", {
									value: data.slug,
									onChange: (e) => setData("slug", e.target.value),
									className: inputClass,
									placeholder: "auto-generated from name"
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: "Parent Category",
								error: errors.parent_id,
								children: /* @__PURE__ */ jsxs("select", {
									value: data.parent_id,
									onChange: (e) => setData("parent_id", e.target.value),
									className: inputClass,
									children: [/* @__PURE__ */ jsx("option", {
										value: "",
										children: "None (Top-Level)"
									}), parents.map((p) => /* @__PURE__ */ jsx("option", {
										value: p.id,
										children: p.name
									}, p.id))]
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: "Icon (emoji)",
								error: errors.icon,
								children: /* @__PURE__ */ jsx("input", {
									value: data.icon,
									onChange: (e) => setData("icon", e.target.value),
									className: inputClass,
									placeholder: "e.g. 🎽 or 📱"
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: "Position",
								error: errors.position,
								children: /* @__PURE__ */ jsx("input", {
									type: "number",
									min: "0",
									value: data.position,
									onChange: (e) => setData("position", e.target.value),
									className: inputClass
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Description",
							error: errors.description,
							children: /* @__PURE__ */ jsx("textarea", {
								value: data.description,
								onChange: (e) => setData("description", e.target.value),
								rows: 3,
								className: inputClass
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-2 gap-4",
							children: /* @__PURE__ */ jsx(Field, {
								label: "Image",
								error: errors.image_file,
								children: /* @__PURE__ */ jsx("input", {
									type: "file",
									accept: "image/*",
									onChange: (e) => setData("image_file", e.target.files[0]),
									className: inputClass
								})
							})
						}),
						isEdit && category.image && /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("img", {
								src: category.image.startsWith("http") ? category.image : `/${category.image}`,
								alt: "",
								className: "h-16 w-16 rounded-xl object-cover border border-gray-100"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-gray-400",
								children: "Current image"
							})]
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-3 cursor-pointer",
							children: [/* @__PURE__ */ jsx("input", {
								type: "checkbox",
								checked: data.is_active,
								onChange: (e) => setData("is_active", e.target.checked),
								className: "h-4 w-4 accent-orange-500 rounded"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-sm text-gray-700",
								children: "Active (visible on store)"
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
							children: "SEO"
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Meta Title",
							error: errors.meta_title,
							children: /* @__PURE__ */ jsx("input", {
								value: data.meta_title,
								onChange: (e) => setData("meta_title", e.target.value),
								className: inputClass
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Meta Description",
							error: errors.meta_description,
							children: /* @__PURE__ */ jsx("textarea", {
								value: data.meta_description,
								onChange: (e) => setData("meta_description", e.target.value),
								rows: 2,
								className: inputClass
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Meta Keywords",
							error: errors.meta_keywords,
							children: /* @__PURE__ */ jsx("input", {
								value: data.meta_keywords,
								onChange: (e) => setData("meta_keywords", e.target.value),
								className: inputClass
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: processing || submitting,
						className: "px-6 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors",
						children: processing || submitting ? "Saving…" : isEdit ? "Update Category" : "Create Category"
					}), isEdit && /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							window.showConfirm(`Delete "${category.name}"?`, () => router.delete(`/admin/categories/${category.id}`));
						},
						className: "px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm font-medium rounded-xl transition-colors",
						children: "Delete"
					})]
				})
			]
		})
	})] });
}
//#endregion
export { CategoryForm as default };
