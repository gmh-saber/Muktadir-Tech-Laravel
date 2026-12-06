import { Head, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Auth/Login.jsx
function AdminLogin({ app }) {
	const { data, setData, post, processing, errors } = useForm({
		email: "",
		password: ""
	});
	const submit = (e) => {
		e.preventDefault();
		post("/admin/login");
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Admin Login" }), /* @__PURE__ */ jsx("div", {
		className: "min-h-screen bg-gradient-to-br from-[#1a1d2e] to-[#2d3154] flex items-center justify-center p-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-md",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "text-center mb-8",
					children: [
						app?.logo_url ? /* @__PURE__ */ jsx("img", {
							src: app.logo_url,
							alt: "",
							className: "h-14 w-14 rounded-2xl object-contain mx-auto mb-4"
						}) : /* @__PURE__ */ jsx("div", {
							className: "h-14 w-14 rounded-2xl bg-orange-500 flex items-center justify-center mx-auto mb-4",
							children: /* @__PURE__ */ jsx("span", {
								className: "text-white font-bold text-2xl",
								children: "S"
							})
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "text-2xl font-bold text-white",
							children: [app?.name || "Projoss", " Admin"]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-white/40 text-sm mt-1",
							children: "Sign in to your admin account"
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: submit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-sm font-medium text-white/80 mb-2",
									children: "Email Address"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "email",
									value: data.email,
									onChange: (e) => setData("email", e.target.value),
									className: "w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition text-sm",
									placeholder: "admin@example.com",
									required: true
								}),
								errors.email && /* @__PURE__ */ jsx("p", {
									className: "text-red-300 text-xs mt-1",
									children: errors.email
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-sm font-medium text-white/80 mb-2",
									children: "Password"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "password",
									value: data.password,
									onChange: (e) => setData("password", e.target.value),
									className: "w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition text-sm",
									placeholder: "••••••••",
									required: true
								}),
								errors.password && /* @__PURE__ */ jsx("p", {
									className: "text-red-300 text-xs mt-1",
									children: errors.password
								})
							] }),
							errors.email && !errors.password && /* @__PURE__ */ jsx("div", {
								className: "bg-red-500/20 border border-red-500/30 text-red-200 text-sm px-4 py-3 rounded-xl",
								children: errors.email
							}),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing,
								className: "w-full h-11 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm",
								children: processing ? "Signing in…" : "Sign In"
							})
						]
					})
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-center text-white/30 text-xs mt-6",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						app?.name,
						". Admin Portal."
					]
				})
			]
		})
	})] });
}
//#endregion
export { AdminLogin as default };
