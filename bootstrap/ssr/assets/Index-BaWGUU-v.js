import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/ContactFields/Index.jsx
function ContactFormFieldsPage({ fields, types }) {
	const handleToggle = (id) => router.patch(`/admin/contact-fields/${id}/toggle`, {}, { preserveScroll: true });
	const handleDelete = (field) => {
		if (field.is_system) return alert("Default system fields cannot be deleted. You can deactivate them instead.");
		window.showConfirm(`Delete field "${field.label}"?`, () => {
			router.delete(`/admin/contact-fields/${field.id}`);
		});
	};
	const typeLabel = (key) => types?.[key] || key;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Contact Form Fields" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Contact Form Fields",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm text-gray-500",
					children: "Manage the fields shown on your store's contact page."
				}), /* @__PURE__ */ jsxs("a", {
					href: "/admin/contact-fields/create",
					className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
					}), "Add Field"]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: /* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
							className: "bg-gray-50/50",
							children: [
								"Label",
								"Key",
								"Type",
								"Required",
								"Position",
								"Status",
								"Actions"
							].map((h) => /* @__PURE__ */ jsx("th", {
								className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "Actions" ? "text-right" : ""}`,
								children: h
							}, h))
						}) }), /* @__PURE__ */ jsx("tbody", {
							className: "divide-y divide-gray-50",
							children: (fields || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: "7",
								className: "px-5 py-12 text-center text-gray-400",
								children: "No fields found."
							}) }) : (fields || []).map((field) => /* @__PURE__ */ jsxs("tr", {
								className: "hover:bg-gray-50/50 transition-colors",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "font-semibold text-gray-800",
											children: field.label
										}), field.is_system && /* @__PURE__ */ jsx("span", {
											className: "text-[10px] font-medium text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full",
											children: "system"
										})] })
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5 text-gray-400 font-mono text-xs",
										children: field.key
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsx("span", {
											className: "px-2 py-0.5 text-xs font-medium rounded-full bg-blue-50 text-blue-600 capitalize",
											children: typeLabel(field.type)
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: field.is_required ? /* @__PURE__ */ jsx("span", {
											className: "px-2 py-0.5 text-xs font-medium rounded-full bg-orange-50 text-orange-600",
											children: "Required"
										}) : /* @__PURE__ */ jsx("span", {
											className: "text-gray-300 text-xs",
											children: "Optional"
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5 text-gray-500",
										children: field.position ?? 0
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5",
										children: /* @__PURE__ */ jsx("button", {
											onClick: () => handleToggle(field.id),
											disabled: field.is_system && field.is_active && [
												"name",
												"email",
												"message"
											].includes(field.key),
											className: `px-2.5 py-1 text-xs font-medium rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${field.is_active ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`,
											children: field.is_active ? "Active" : "Hidden"
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-5 py-3.5 text-right",
										children: /* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-end gap-1.5",
											children: [/* @__PURE__ */ jsx("a", {
												href: `/admin/contact-fields/${field.id}/edit`,
												className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
												children: "Edit"
											}), !field.is_system && /* @__PURE__ */ jsx("button", {
												onClick: () => handleDelete(field),
												className: "px-2.5 py-1 text-xs bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-medium transition-colors",
												children: "Delete"
											})]
										})
									})
								]
							}, field.id))
						})]
					})
				})
			})]
		})
	})] });
}
//#endregion
export { ContactFormFieldsPage as default };
