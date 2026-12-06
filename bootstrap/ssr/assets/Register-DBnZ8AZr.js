import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link, useForm } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Pages/Storefront/Auth/Register.jsx
function RegisterPage() {
	const { data, setData, post, processing, errors } = useForm({
		name: "",
		email: "",
		phone: "",
		password: "",
		password_confirmation: ""
	});
	const submit = (e) => {
		e.preventDefault();
		post("/register");
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, {
		title: "Register",
		children: [/* @__PURE__ */ jsx(Head, { title: "Create an Account" }), /* @__PURE__ */ jsx("main", {
			className: "max-w-xl mx-auto px-4 py-16 sm:py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "text-center mb-8",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-3xl font-extrabold text-gray-900 mb-2",
							children: "Create an Account"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm font-medium text-gray-500",
							children: "Join us to manage your orders easily"
						})]
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: submit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
									children: "Full Name"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									required: true,
									autoFocus: true,
									value: data.name,
									onChange: (e) => setData("name", e.target.value),
									className: `w-full border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:outline-none transition-all ${errors.name ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50 text-red-900" : "border-gray-200 focus:border-[#f15a24] focus:ring-[#f15a24]/20 bg-gray-50 hover:bg-white"}`,
									placeholder: "John Doe"
								}),
								errors.name && /* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-xs font-bold text-red-500",
									children: errors.name
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
									children: "Email Address"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "email",
									required: true,
									value: data.email,
									onChange: (e) => setData("email", e.target.value),
									className: `w-full border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:outline-none transition-all ${errors.email ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50 text-red-900" : "border-gray-200 focus:border-[#f15a24] focus:ring-[#f15a24]/20 bg-gray-50 hover:bg-white"}`,
									placeholder: "you@example.com"
								}),
								errors.email && /* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-xs font-bold text-red-500",
									children: errors.email
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
									children: "Phone Number (Optional)"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "tel",
									value: data.phone,
									onChange: (e) => setData("phone", e.target.value),
									className: `w-full border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:outline-none transition-all ${errors.phone ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50 text-red-900" : "border-gray-200 focus:border-[#f15a24] focus:ring-[#f15a24]/20 bg-gray-50 hover:bg-white"}`,
									placeholder: "e.g., 01XXXXXXXXX"
								}),
								errors.phone && /* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-xs font-bold text-red-500",
									children: errors.phone
								})
							] }),
							/* @__PURE__ */ jsxs("div", {
								className: "grid sm:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
										children: "Password"
									}),
									/* @__PURE__ */ jsx("input", {
										type: "password",
										required: true,
										value: data.password,
										onChange: (e) => setData("password", e.target.value),
										className: `w-full border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:outline-none transition-all ${errors.password ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50 text-red-900" : "border-gray-200 focus:border-[#f15a24] focus:ring-[#f15a24]/20 bg-gray-50 hover:bg-white"}`,
										placeholder: "••••••••"
									}),
									errors.password && /* @__PURE__ */ jsx("p", {
										className: "mt-1.5 text-xs font-bold text-red-500",
										children: errors.password
									})
								] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
									children: "Confirm Password"
								}), /* @__PURE__ */ jsx("input", {
									type: "password",
									required: true,
									value: data.password_confirmation,
									onChange: (e) => setData("password_confirmation", e.target.value),
									className: `w-full border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:outline-none transition-all border-gray-200 focus:border-[#f15a24] focus:ring-[#f15a24]/20 bg-gray-50 hover:bg-white`,
									placeholder: "••••••••"
								})] })]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing,
								className: "w-full bg-[#f15a24] hover:bg-[#d94a1a] text-white font-extrabold text-sm sm:text-base py-3.5 rounded-xl shadow-lg shadow-[#f15a24]/25 transition-all hover:-translate-y-0.5 mt-6 disabled:opacity-70 disabled:hover:translate-y-0",
								children: processing ? "Creating Account..." : "Create Account"
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 text-center border-t border-gray-100 pt-6",
						children: /* @__PURE__ */ jsxs("p", {
							className: "text-sm font-medium text-gray-500",
							children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ jsx(Link, {
									href: "/login",
									className: "font-bold text-[#f15a24] hover:text-[#d94a1a]",
									children: "Log in"
								})
							]
						})
					})
				]
			})
		})]
	});
}
//#endregion
export { RegisterPage as default };
