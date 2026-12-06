import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, Link, useForm } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Pages/Storefront/Auth/Login.jsx
function LoginPage() {
	const { data, setData, post, processing, errors } = useForm({
		email: "",
		password: "",
		remember: false
	});
	const submit = (e) => {
		e.preventDefault();
		post("/login");
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, {
		title: "Login",
		children: [/* @__PURE__ */ jsx(Head, { title: "Login" }), /* @__PURE__ */ jsx("main", {
			className: "max-w-md mx-auto px-4 py-16 sm:py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "text-center mb-8",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-3xl font-extrabold text-gray-900 mb-2",
							children: "Welcome Back!"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm font-medium text-gray-500",
							children: "Log in to your account to continue"
						})]
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: submit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
									children: "Email Address"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "email",
									required: true,
									autoFocus: true,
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
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between items-center mb-1.5",
									children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-bold text-gray-700 uppercase tracking-wide",
										children: "Password"
									}), /* @__PURE__ */ jsx(Link, {
										href: "/forgot-password",
										className: "text-xs font-bold text-[#f15a24] hover:text-[#d94a1a]",
										children: "Forgot Password?"
									})]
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
							] }),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ jsx("input", {
									id: "remember",
									type: "checkbox",
									checked: data.remember,
									onChange: (e) => setData("remember", e.target.checked),
									className: "w-4 h-4 rounded border-gray-300 text-[#f15a24] focus:ring-[#f15a24]"
								}), /* @__PURE__ */ jsx("label", {
									htmlFor: "remember",
									className: "ml-2 block text-sm font-semibold text-gray-600 select-none cursor-pointer",
									children: "Remember me"
								})]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing,
								className: "w-full bg-[#f15a24] hover:bg-[#d94a1a] text-white font-extrabold text-sm sm:text-base py-3.5 rounded-xl shadow-lg shadow-[#f15a24]/25 transition-all hover:-translate-y-0.5 mt-4 disabled:opacity-70 disabled:hover:translate-y-0",
								children: processing ? "Logging in..." : "Log In"
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 text-center border-t border-gray-100 pt-6",
						children: /* @__PURE__ */ jsxs("p", {
							className: "text-sm font-medium text-gray-500",
							children: [
								"Don't have an account?",
								" ",
								/* @__PURE__ */ jsx(Link, {
									href: "/register",
									className: "font-bold text-[#f15a24] hover:text-[#d94a1a]",
									children: "Sign up"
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
export { LoginPage as default };
