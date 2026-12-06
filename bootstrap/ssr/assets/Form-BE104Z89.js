import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Coupons/Form.jsx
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
function CouponForm({ coupon }) {
	const isEdit = !!coupon.id;
	const { data, setData, post, put, processing, errors } = useForm({
		code: coupon.code || "",
		description: coupon.description || "",
		type: coupon.type || "percentage",
		value: coupon.value || "",
		min_order_amount: coupon.min_order_amount || "",
		max_discount: coupon.max_discount || "",
		max_uses: coupon.max_uses || "",
		starts_at: coupon.starts_at ? coupon.starts_at.slice(0, 16) : "",
		expires_at: coupon.expires_at ? coupon.expires_at.slice(0, 16) : "",
		is_active: coupon.is_active ?? true
	});
	const submit = (e) => {
		e.preventDefault();
		const payload = {
			...data,
			is_active: data.is_active ? "1" : "0"
		};
		if (isEdit) put(`/admin/coupons/${coupon.id}`, { data: payload });
		else post("/admin/coupons", { data: payload });
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: isEdit ? `Edit: ${coupon.code}` : "Add Coupon" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: isEdit ? "Edit Coupon" : "Add Coupon",
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "max-w-3xl space-y-5",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/admin/coupons",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Coupons"]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
							children: "Coupon Details"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: "Code",
								required: true,
								error: errors.code,
								children: /* @__PURE__ */ jsx("input", {
									value: data.code,
									onChange: (e) => setData("code", e.target.value.toUpperCase()),
									className: inputClass,
									required: true,
									placeholder: "e.g. SAVE20"
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: "Type",
								required: true,
								error: errors.type,
								children: /* @__PURE__ */ jsxs("select", {
									value: data.type,
									onChange: (e) => setData("type", e.target.value),
									className: inputClass,
									children: [/* @__PURE__ */ jsx("option", {
										value: "percentage",
										children: "Percentage (%)"
									}), /* @__PURE__ */ jsx("option", {
										value: "fixed",
										children: "Fixed Amount (৳)"
									})]
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Description",
							error: errors.description,
							children: /* @__PURE__ */ jsx("input", {
								value: data.description,
								onChange: (e) => setData("description", e.target.value),
								className: inputClass,
								placeholder: "Optional description"
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ jsx(Field, {
									label: `Value ${data.type === "percentage" ? "(%)" : "(৳)"}`,
									required: true,
									error: errors.value,
									children: /* @__PURE__ */ jsx("input", {
										type: "number",
										min: "0.01",
										step: "0.01",
										value: data.value,
										onChange: (e) => setData("value", e.target.value),
										className: inputClass,
										required: true
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Min Order Amount",
									error: errors.min_order_amount,
									children: /* @__PURE__ */ jsx("input", {
										type: "number",
										min: "0",
										step: "0.01",
										value: data.min_order_amount,
										onChange: (e) => setData("min_order_amount", e.target.value),
										className: inputClass,
										placeholder: "Optional"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Max Discount",
									error: errors.max_discount,
									children: /* @__PURE__ */ jsx("input", {
										type: "number",
										min: "0",
										step: "0.01",
										value: data.max_discount,
										onChange: (e) => setData("max_discount", e.target.value),
										className: inputClass,
										placeholder: "Optional"
									})
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ jsx(Field, {
									label: "Max Uses",
									error: errors.max_uses,
									children: /* @__PURE__ */ jsx("input", {
										type: "number",
										min: "1",
										value: data.max_uses,
										onChange: (e) => setData("max_uses", e.target.value),
										className: inputClass,
										placeholder: "Unlimited"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Starts At",
									error: errors.starts_at,
									children: /* @__PURE__ */ jsx("input", {
										type: "datetime-local",
										value: data.starts_at,
										onChange: (e) => setData("starts_at", e.target.value),
										className: inputClass
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Expires At",
									error: errors.expires_at,
									children: /* @__PURE__ */ jsx("input", {
										type: "datetime-local",
										value: data.expires_at,
										onChange: (e) => setData("expires_at", e.target.value),
										className: inputClass
									})
								})
							]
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
								children: "Active"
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
						children: processing ? "Saving…" : isEdit ? "Update Coupon" : "Create Coupon"
					}), isEdit && /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							window.showConfirm(`Delete coupon "${coupon.code}"?`, () => router.delete(`/admin/coupons/${coupon.id}`));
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
export { CouponForm as default };
