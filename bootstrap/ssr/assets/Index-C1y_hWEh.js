import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/BlockedDevices/Index.jsx
function BlockedDevicesIndex({ blockedDevices }) {
	const { data, setData, post, processing, errors, reset } = useForm({
		user_agent: "",
		reason: ""
	});
	const addBlock = (e) => {
		e.preventDefault();
		post("/admin/blocked-devices", { onSuccess: () => reset() });
	};
	const removeBlock = (id) => {
		if (confirm("Remove this device block?")) router.delete(`/admin/blocked-devices/${id}`);
	};
	return /* @__PURE__ */ jsxs(AdminLayout, { children: [/* @__PURE__ */ jsx(Head, { title: "Blocked Devices" }), /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto space-y-6",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold text-gray-900",
				children: "💻 Blocked Devices"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-gray-500 mt-1 text-sm",
				children: "Block specific browsers/devices from placing orders using their User-Agent fingerprint."
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-semibold text-gray-800 mb-4",
					children: "Block a Device"
				}), /* @__PURE__ */ jsxs("form", {
					onSubmit: addBlock,
					className: "space-y-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							className: "block text-sm font-medium text-gray-700 mb-1",
							children: "User-Agent String"
						}),
						/* @__PURE__ */ jsx("textarea", {
							rows: 3,
							value: data.user_agent,
							onChange: (e) => setData("user_agent", e.target.value),
							className: "w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm font-mono",
							placeholder: "Paste the User-Agent string here...",
							required: true
						}),
						errors.user_agent && /* @__PURE__ */ jsx("div", {
							className: "text-red-500 text-sm mt-1",
							children: errors.user_agent
						})
					] }), /* @__PURE__ */ jsxs("div", {
						className: "flex items-end gap-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex-1",
							children: [/* @__PURE__ */ jsx("label", {
								className: "block text-sm font-medium text-gray-700 mb-1",
								children: "Reason (Optional)"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								value: data.reason,
								onChange: (e) => setData("reason", e.target.value),
								className: "w-full h-10 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm",
								placeholder: "e.g. Fake order bot"
							})]
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: processing,
							className: "h-10 px-6 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-medium rounded-xl text-sm whitespace-nowrap",
							children: "Block Device"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ jsx("thead", {
						className: "bg-gray-50 text-gray-600 font-medium border-b border-gray-100",
						children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4",
								children: "Device Hash"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-6 py-4",
								children: "User Agent"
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
						children: [blockedDevices.data.map((device) => /* @__PURE__ */ jsxs("tr", {
							className: "hover:bg-gray-50/50",
							children: [
								/* @__PURE__ */ jsxs("td", {
									className: "px-6 py-4 font-mono text-xs text-purple-600 max-w-[120px] truncate",
									children: [device.device_hash?.substring(0, 12), "…"]
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-xs text-gray-500 max-w-[200px] truncate font-mono",
									children: device.user_agent || "—"
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4",
									children: device.reason || "—"
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-gray-500",
									children: new Date(device.created_at).toLocaleString()
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-6 py-4 text-right",
									children: /* @__PURE__ */ jsx("button", {
										onClick: () => removeBlock(device.id),
										className: "text-red-500 hover:text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors",
										children: "Unblock"
									})
								})
							]
						}, device.id)), blockedDevices.data.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
							colSpan: "5",
							className: "px-6 py-12 text-center text-gray-400",
							children: "No blocked devices yet."
						}) })]
					})]
				})
			})
		]
	})] });
}
//#endregion
export { BlockedDevicesIndex as default };
