import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/ContactFields/Form.jsx
var inputClass = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300";
function Field({ label, error, children, hint }) {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("label", {
			className: "block text-sm font-medium text-gray-700 mb-1.5",
			children: label
		}),
		children,
		hint && /* @__PURE__ */ jsx("p", {
			className: "text-xs text-gray-400 mt-1",
			children: hint
		}),
		error && /* @__PURE__ */ jsx("p", {
			className: "text-red-500 text-xs mt-1",
			children: error
		})
	] });
}
function ContactFieldPage({ field, types }) {
	const isEdit = !!field.id;
	const [typeValue, setTypeValue] = useState(field.type || "text");
	const { data, setData, post, put, processing, errors } = useForm({
		label: field.label || "",
		type: field.type || "text",
		placeholder: field.placeholder || "",
		help_text: field.help_text || "",
		position: field.position ?? 0,
		accept: field.accept || ".pdf,.jpg,.jpeg,.png,.doc,.docx",
		max_size_kb: field.max_size_kb || 4096,
		options_text: (field.options || []).join("\n"),
		is_required: field.is_required ?? false,
		is_active: field.is_active ?? true
	});
	const handleTypeChange = (e) => {
		const val = e.target.value;
		setTypeValue(val);
		setData("type", val);
	};
	const submit = (e) => {
		e.preventDefault();
		if (isEdit) put(`/admin/contact-fields/${field.id}`);
		else post("/admin/contact-fields");
	};
	const showFileFields = typeValue === "file";
	const showOptionsField = typeValue === "select";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: isEdit ? `Edit Field: ${field.label}` : "Add Contact Field" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: isEdit ? "Edit Contact Field" : "Add Contact Field",
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "max-w-2xl space-y-5",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/admin/contact-fields",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Contact Form Fields"]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
							children: "Field Details"
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Label (visible to users)",
							error: errors.label,
							children: /* @__PURE__ */ jsx("input", {
								value: data.label,
								onChange: (e) => setData("label", e.target.value),
								className: inputClass,
								required: true,
								placeholder: "e.g. Phone Number"
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsxs(Field, {
								label: "Field Type",
								error: errors.type,
								children: [/* @__PURE__ */ jsx("select", {
									value: data.type,
									onChange: handleTypeChange,
									className: inputClass,
									disabled: isEdit && field.is_system,
									children: types && Object.entries(types).map(([k, v]) => /* @__PURE__ */ jsx("option", {
										value: k,
										children: v
									}, k))
								}), isEdit && field.is_system && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-gray-400 mt-1",
									children: "Type cannot be changed for system fields."
								})]
							}), /* @__PURE__ */ jsx(Field, {
								label: "Position (order on form)",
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
							label: "Placeholder text",
							error: errors.placeholder,
							children: /* @__PURE__ */ jsx("input", {
								value: data.placeholder,
								onChange: (e) => setData("placeholder", e.target.value),
								className: inputClass,
								placeholder: "e.g. Enter your phone number"
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Help text (shown below the field)",
							error: errors.help_text,
							children: /* @__PURE__ */ jsx("input", {
								value: data.help_text,
								onChange: (e) => setData("help_text", e.target.value),
								className: inputClass,
								placeholder: "e.g. We'll only use this for delivery updates."
							})
						}),
						showOptionsField && /* @__PURE__ */ jsx(Field, {
							label: "Options (one per line)",
							error: errors.options_text,
							hint: "Each line becomes a selectable option in the dropdown.",
							children: /* @__PURE__ */ jsx("textarea", {
								value: data.options_text,
								onChange: (e) => setData("options_text", e.target.value),
								rows: 5,
								className: `${inputClass} font-mono text-xs`,
								placeholder: "Option A\nOption B\nOption C"
							})
						}),
						showFileFields && /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: "Accepted file types",
								error: errors.accept,
								hint: "Comma-separated MIME or extensions",
								children: /* @__PURE__ */ jsx("input", {
									value: data.accept,
									onChange: (e) => setData("accept", e.target.value),
									className: inputClass,
									placeholder: ".pdf,.jpg,.png"
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: "Max file size (KB)",
								error: errors.max_size_kb,
								children: /* @__PURE__ */ jsx("input", {
									type: "number",
									min: "64",
									max: "10240",
									value: data.max_size_kb,
									onChange: (e) => setData("max_size_kb", e.target.value),
									className: inputClass
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex gap-6 pt-2",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-3 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: data.is_required,
									onChange: (e) => setData("is_required", e.target.checked),
									disabled: isEdit && field.is_system && [
										"name",
										"email",
										"message"
									].includes(field.key),
									className: "h-4 w-4 accent-orange-500 rounded"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-sm text-gray-700",
									children: "Required field"
								})]
							}), /* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-3 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: data.is_active,
									onChange: (e) => setData("is_active", e.target.checked),
									disabled: isEdit && field.is_system && [
										"name",
										"email",
										"message"
									].includes(field.key),
									className: "h-4 w-4 accent-orange-500 rounded"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-sm text-gray-700",
									children: "Active (show on form)"
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: processing,
						className: "px-6 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors",
						children: processing ? "Saving…" : isEdit ? "Update Field" : "Add Field"
					}), isEdit && !field.is_system && /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							window.showConfirm(`Delete field "${field.label}"?`, () => router.delete(`/admin/contact-fields/${field.id}`));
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
export { ContactFieldPage as default };
