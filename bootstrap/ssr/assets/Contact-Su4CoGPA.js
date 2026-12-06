import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head, useForm, usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Pages/Storefront/Contact.jsx
function ContactPage({ phone, email, address, hours, fields }) {
	const { flash } = usePage().props;
	const initialData = { fields: {} };
	(fields || []).forEach((f) => {
		initialData.fields[f.key] = "";
	});
	const { data, setData, post, processing, errors, reset } = useForm(initialData);
	const submit = (e) => {
		e.preventDefault();
		post("/contact", {
			preserveScroll: true,
			onSuccess: () => reset()
		});
	};
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		/* @__PURE__ */ jsx(Head, { title: "Contact Us" }),
		/* @__PURE__ */ jsx("div", {
			className: "bg-white border-b border-gray-100 py-16 sm:py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "text-4xl sm:text-5xl font-black text-gray-900 tracking-tight mb-4",
					children: "Contact Us"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-lg text-gray-500 max-w-2xl mx-auto",
					children: "Have a question or need help? We're here for you. Reach out to our team below."
				})]
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid lg:grid-cols-3 gap-12 lg:gap-16",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-8 lg:col-span-1",
					children: [
						address && /* @__PURE__ */ jsxs("div", {
							className: "bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "bg-[#f15a24]/10 text-[#f15a24] p-3 rounded-2xl shrink-0",
								children: /* @__PURE__ */ jsxs("svg", {
									className: "w-6 h-6",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									viewBox: "0 0 24 24",
									children: [/* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
									}), /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
									})]
								})
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "text-lg font-bold text-gray-900 mb-1",
								children: "Our Store"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm text-gray-600 leading-relaxed whitespace-pre-wrap",
								children: address
							})] })]
						}),
						phone && /* @__PURE__ */ jsxs("div", {
							className: "bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "bg-[#f15a24]/10 text-[#f15a24] p-3 rounded-2xl shrink-0",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-6 h-6",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
									})
								})
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "text-lg font-bold text-gray-900 mb-1",
								children: "Phone Number"
							}), /* @__PURE__ */ jsx("a", {
								href: `tel:${phone}`,
								className: "text-sm text-gray-600 hover:text-[#f15a24] font-medium transition-colors",
								children: phone
							})] })]
						}),
						email && /* @__PURE__ */ jsxs("div", {
							className: "bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "bg-[#f15a24]/10 text-[#f15a24] p-3 rounded-2xl shrink-0",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-6 h-6",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									})
								})
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "text-lg font-bold text-gray-900 mb-1",
								children: "Email Address"
							}), /* @__PURE__ */ jsx("a", {
								href: `mailto:${email}`,
								className: "text-sm text-gray-600 hover:text-[#f15a24] font-medium transition-colors",
								children: email
							})] })]
						}),
						hours && /* @__PURE__ */ jsxs("div", {
							className: "bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "bg-[#f15a24]/10 text-[#f15a24] p-3 rounded-2xl shrink-0",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-6 h-6",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									})
								})
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "text-lg font-bold text-gray-900 mb-1",
								children: "Business Hours"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm text-gray-600 whitespace-pre-wrap leading-relaxed",
								children: hours
							})] })]
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "lg:col-span-2",
					children: /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "text-2xl font-black text-gray-900 mb-6",
								children: "Send us a message"
							}),
							flash?.status && /* @__PURE__ */ jsxs("div", {
								className: "mb-6 bg-green-50 border border-green-100 text-green-700 p-4 rounded-xl text-sm font-bold flex items-center gap-3",
								children: [/* @__PURE__ */ jsx("svg", {
									className: "w-5 h-5 text-green-500 shrink-0",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
									})
								}), flash.status]
							}),
							/* @__PURE__ */ jsxs("form", {
								onSubmit: submit,
								className: "space-y-5",
								children: [fields?.map((field) => /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("label", {
										className: "block text-sm font-bold text-gray-900 mb-2",
										children: [
											field.label,
											" ",
											field.is_required && /* @__PURE__ */ jsx("span", {
												className: "text-[#f15a24]",
												children: "*"
											})
										]
									}),
									field.type === "textarea" ? /* @__PURE__ */ jsx("textarea", {
										required: field.is_required,
										value: data.fields[field.key] || "",
										onChange: (e) => setData("fields", {
											...data.fields,
											[field.key]: e.target.value
										}),
										rows: 4,
										className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium"
									}) : /* @__PURE__ */ jsx("input", {
										type: field.type === "email" ? "email" : field.type === "tel" ? "tel" : "text",
										required: field.is_required,
										value: data.fields[field.key] || "",
										onChange: (e) => setData("fields", {
											...data.fields,
											[field.key]: e.target.value
										}),
										className: "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-[#f15a24] focus:ring-[#f15a24] font-medium"
									}),
									errors[`fields.${field.key}`] && /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs font-bold text-red-500",
										children: errors[`fields.${field.key}`]
									})
								] }, field.id)), /* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: processing,
									className: "w-full md:w-auto px-8 py-3.5 bg-[#f15a24] hover:bg-[#d94a1a] text-white rounded-xl font-bold transition-all disabled:opacity-75 mt-4 shadow-lg shadow-[#f15a24]/30",
									children: processing ? "Sending..." : "Send Message"
								})]
							})
						]
					})
				})]
			})
		})
	] });
}
//#endregion
export { ContactPage as default };
