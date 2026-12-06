import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Messages/Show.jsx
function MessageShow({ message }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: `Message from ${message.name}` }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Message Detail",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-3xl space-y-5",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/admin/messages",
					className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
					}), "Messages"]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h2", {
									className: "text-lg font-bold text-gray-900",
									children: message.name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-sm text-gray-500",
									children: message.email
								}),
								message.phone && /* @__PURE__ */ jsx("p", {
									className: "text-sm text-gray-500",
									children: message.phone
								})
							] }), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: `px-2.5 py-1 text-xs font-medium rounded-full capitalize ${message.status === "new" ? "bg-blue-100 text-blue-700" : message.status === "archived" ? "bg-gray-100 text-gray-500" : "bg-green-100 text-green-700"}`,
									children: message.status
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs text-gray-400",
									children: message.created_at ? new Date(message.created_at).toLocaleDateString("en-GB", {
										day: "2-digit",
										month: "short",
										year: "numeric",
										hour: "2-digit",
										minute: "2-digit"
									}) : ""
								})]
							})]
						}),
						message.subject && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-400 uppercase tracking-wide mb-1",
							children: "Subject"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-gray-800 font-medium",
							children: message.subject
						})] }),
						message.message && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-400 uppercase tracking-wide mb-1",
							children: "Message"
						}), /* @__PURE__ */ jsx("div", {
							className: "bg-gray-50 rounded-xl p-4 text-gray-700 text-sm whitespace-pre-wrap",
							children: message.message
						})] }),
						(message.values || []).length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-gray-400 uppercase tracking-wide mb-2",
							children: "Additional Fields"
						}), /* @__PURE__ */ jsx("div", {
							className: "space-y-2",
							children: message.values.map((val, i) => /* @__PURE__ */ jsxs("div", {
								className: "flex gap-3 text-sm",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "text-gray-500 font-medium min-w-[120px]",
									children: [val.label || val.key, ":"]
								}), val.file_path ? /* @__PURE__ */ jsx("a", {
									href: `/${val.file_path}`,
									target: "_blank",
									rel: "noopener",
									className: "text-orange-500 hover:text-orange-600 underline",
									children: val.file_name || "Download file"
								}) : /* @__PURE__ */ jsx("span", {
									className: "text-gray-700",
									children: val.value || "—"
								})]
							}, i))
						})] })
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						message.status === "new" && /* @__PURE__ */ jsx("button", {
							onClick: () => router.post(`/admin/messages/${message.id}/read`),
							className: "px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-xl transition-colors",
							children: "Mark as Read"
						}),
						message.status !== "archived" && /* @__PURE__ */ jsx("button", {
							onClick: () => router.post(`/admin/messages/${message.id}/archive`),
							className: "px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors",
							children: "Archive"
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => {
								window.showConfirm("Delete this message?", () => router.delete(`/admin/messages/${message.id}`));
							},
							className: "px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm font-medium rounded-xl transition-colors",
							children: "Delete"
						})
					]
				})
			]
		})
	})] });
}
//#endregion
export { MessageShow as default };
