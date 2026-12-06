import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Admins/Password.jsx
var inputClass = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300";
function AdminPassword() {
	const { data, setData, put, processing, errors } = useForm({
		current_password: "",
		password: "",
		password_confirmation: ""
	});
	const submit = (e) => {
		e.preventDefault();
		put("/admin/admins/password", { onSuccess: () => setData({
			current_password: "",
			password: "",
			password_confirmation: ""
		}) });
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Change Password" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Change Password",
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "max-w-xl space-y-5",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/admin/admins",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Administrators"]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900 pb-3 border-b border-gray-50",
							children: "Security Settings"
						}),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("label", {
								className: "block text-sm font-medium text-gray-700 mb-1.5",
								children: ["Current Password ", /* @__PURE__ */ jsx("span", {
									className: "text-red-400",
									children: "*"
								})]
							}),
							/* @__PURE__ */ jsx("input", {
								type: "password",
								value: data.current_password,
								onChange: (e) => setData("current_password", e.target.value),
								className: inputClass,
								required: true
							}),
							errors.current_password && /* @__PURE__ */ jsx("p", {
								className: "text-red-500 text-xs mt-1",
								children: errors.current_password
							})
						] }),
						/* @__PURE__ */ jsxs("div", {
							className: "pt-2",
							children: [
								/* @__PURE__ */ jsxs("label", {
									className: "block text-sm font-medium text-gray-700 mb-1.5",
									children: ["New Password ", /* @__PURE__ */ jsx("span", {
										className: "text-red-400",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									type: "password",
									value: data.password,
									onChange: (e) => setData("password", e.target.value),
									className: inputClass,
									required: true
								}),
								errors.password && /* @__PURE__ */ jsx("p", {
									className: "text-red-500 text-xs mt-1",
									children: errors.password
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
							className: "block text-sm font-medium text-gray-700 mb-1.5",
							children: ["Confirm New Password ", /* @__PURE__ */ jsx("span", {
								className: "text-red-400",
								children: "*"
							})]
						}), /* @__PURE__ */ jsx("input", {
							type: "password",
							value: data.password_confirmation,
							onChange: (e) => setData("password_confirmation", e.target.value),
							className: inputClass,
							required: true
						})] })
					]
				}),
				/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("button", {
					type: "submit",
					disabled: processing,
					className: "px-6 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors",
					children: processing ? "Updating…" : "Update Password"
				}) })
			]
		})
	})] });
}
//#endregion
export { AdminPassword as default };
