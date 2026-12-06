import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/BlockedPhones/Index.jsx
function BlockedPhonesIndex({ blockedPhones }) {
	const { data, setData, post, processing, errors, reset } = useForm({
		phone: "",
		reason: ""
	});
	const addBlock = (e) => {
		e.preventDefault();
		post("/admin/blocked-phones", { onSuccess: () => reset() });
	};
	const removeBlock = (id) => {
		if (confirm("Remove this phone number block?")) router.delete(`/admin/blocked-phones/${id}`);
	};
	return /* @__PURE__ */ jsxs(AdminLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Blocked Phone Numbers" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto space-y-6",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold text-gray-900",
				children: "📞 Blocked Phone Numbers"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-gray-500 mt-1 text-sm",
				children: "Block specific Bangladeshi phone numbers from placing orders."
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-semibold text-gray-800 mb-4",
					children: "Block a Phone Number"
				}), /* @__PURE__ */ jsxs("form", {
					onSubmit: addBlock,
					className: "flex flex-col sm:flex-row items-start gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-sm font-medium text-gray-700 mb-1",
									children: "BD Phone Number"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									value: data.phone,
									onChange: (e) => setData("phone", e.target.value),
									className: "w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all",
									placeholder: "e.g. 01712345678",
									required: true
								}),
								errors.phone && /* @__PURE__ */ jsx("div", {
									className: "text-red-500 text-sm mt-1",
									children: errors.phone
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-sm font-medium text-gray-700 mb-1",
									children: "Reason (Optional)"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									value: data.reason,
									onChange: (e) => setData("reason", e.target.value),
									className: "w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all",
									placeholder: "e.g. Repeated fake orders"
								}),
								errors.reason && /* @__PURE__ */ jsx("div", {
									className: "text-red-500 text-sm mt-1",
									children: errors.reason
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "sm:pt-7",
							children: /* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: processing,
								className: "h-11 px-6 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-medium rounded-xl whitespace-nowrap",
								children: "Block Number"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-left text-sm whitespace-nowrap",
					children: [/* @__PURE__ */ jsx("thead", {
						className: "bg-gray-50 text-gray-600 font-medium border-b border-gray-100",
						children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4",
								children: "Phone Number"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4",
								children: "Reason"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4",
								children: "Blocked At"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4 text-right",
								children: "Actions"
							})
						] })
					}), /* @__PURE__ */ jsxs("tbody", {
						className: "divide-y divide-gray-50 text-gray-700",
						children: [blockedPhones.data.map((bp) => /* @__PURE__ */ jsxs("tr", {
							className: "hover:bg-gray-50/50",
							children: [
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 font-mono text-blue-600",
									children: bp.phone
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4",
									children: bp.reason || "—"
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-gray-500",
									children: new Date(bp.created_at).toLocaleString()
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-right",
									children: /* @__PURE__ */ jsx("button", {
										onClick: () => removeBlock(bp.id),
										className: "text-red-500 hover:text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors",
										children: "Unblock"
									})
								})
							]
						}, bp.id)), blockedPhones.data.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
							colSpan: "4",
							className: "px-6 py-12 text-center text-gray-400",
							children: "No blocked phone numbers yet."
						}) })]
					})]
				})
			})
		]
	})] });
}
//#endregion
export { BlockedPhonesIndex as default };
