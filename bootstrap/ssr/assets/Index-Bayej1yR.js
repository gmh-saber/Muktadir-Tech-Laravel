import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/BlockedIps/Index.jsx
function BlockedIpsIndex({ blockedIps }) {
	const { data, setData, post, processing, errors, reset } = useForm({
		ip_address: "",
		reason: ""
	});
	const addBlock = (e) => {
		e.preventDefault();
		post("/admin/blocked-ips", { onSuccess: () => reset() });
	};
	const removeBlock = (id) => {
		if (confirm("Are you sure you want to unblock this IP?")) router.delete(`/admin/blocked-ips/${id}`);
	};
	return /* @__PURE__ */ jsxs(AdminLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Blocked IPs" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto space-y-6",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold text-gray-900",
				children: "Blocked IPs"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-gray-500 mt-1",
				children: "Manage IP addresses blocked from placing orders."
			})] }),
			/* @__PURE__ */ jsx("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6",
				children: /* @__PURE__ */ jsxs("form", {
					onSubmit: addBlock,
					className: "flex flex-col sm:flex-row items-start gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [
								/* @__PURE__ */ jsx("label", {
									className: "block text-sm font-medium text-gray-700 mb-1",
									children: "IP Address"
								}),
								/* @__PURE__ */ jsx("input", {
									type: "text",
									value: data.ip_address,
									onChange: (e) => setData("ip_address", e.target.value),
									className: "w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all",
									placeholder: "e.g. 192.168.1.1",
									required: true
								}),
								errors.ip_address && /* @__PURE__ */ jsx("div", {
									className: "text-red-500 text-sm mt-1",
									children: errors.ip_address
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
									placeholder: "e.g. Fake orders"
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
								children: "Block IP"
							})
						})
					]
				})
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
								children: "IP Address"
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
						children: [blockedIps.data.map((block) => /* @__PURE__ */ jsxs("tr", {
							className: "hover:bg-gray-50/50",
							children: [
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 font-mono text-red-600",
									children: block.ip_address
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4",
									children: block.reason || "—"
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-gray-500",
									children: new Date(block.created_at).toLocaleString()
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-right",
									children: /* @__PURE__ */ jsx("button", {
										onClick: () => removeBlock(block.id),
										className: "text-red-500 hover:text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors",
										children: "Unblock"
									})
								})
							]
						}, block.id)), blockedIps.data.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
							colSpan: "4",
							className: "px-6 py-12 text-center text-gray-500",
							children: "No blocked IPs found."
						}) })]
					})]
				})
			})
		]
	})] });
}
//#endregion
export { BlockedIpsIndex as default };
