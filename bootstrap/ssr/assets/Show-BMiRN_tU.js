import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Customers/Show.jsx
function CustomerShow({ orders, customer }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: `Customer: ${customer?.customer_name || "Details"}` }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Customer Details",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-4xl space-y-5",
			children: [/* @__PURE__ */ jsxs("a", {
				href: "/admin/customers",
				className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 w-fit",
				children: [/* @__PURE__ */ jsx("svg", {
					width: "14",
					height: "14",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					children: /* @__PURE__ */ jsx("path", { d: "M19 12H5M12 5l-7 7 7 7" })
				}), "Customers"]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:col-span-1 flex flex-col items-center text-center space-y-4",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "h-20 w-20 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-2xl shrink-0",
							children: (customer?.customer_name || "?")[0].toUpperCase()
						}),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-bold text-gray-900",
								children: customer?.customer_name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-gray-500",
								children: customer?.customer_phone
							}),
							customer?.customer_email && /* @__PURE__ */ jsx("p", {
								className: "text-sm text-gray-500 mt-0.5",
								children: customer.customer_email
							})
						] }),
						/* @__PURE__ */ jsxs("div", {
							className: "w-full pt-4 border-t border-gray-50 flex justify-around text-center mt-2",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 uppercase tracking-wide",
								children: "Orders"
							}), /* @__PURE__ */ jsx("p", {
								className: "font-semibold text-gray-800 text-lg",
								children: (orders || []).length
							})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-400 uppercase tracking-wide",
								children: "Total Spent"
							}), /* @__PURE__ */ jsxs("p", {
								className: "font-semibold text-gray-800 text-lg",
								children: ["৳", Number((orders || []).reduce((sum, o) => sum + parseFloat(o.total || 0), 0)).toLocaleString()]
							})] })]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl shadow-sm border border-gray-100 md:col-span-2 overflow-hidden",
					children: [/* @__PURE__ */ jsx("div", {
						className: "p-5 border-b border-gray-50 flex items-center justify-between",
						children: /* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-gray-900",
							children: "Order History"
						})
					}), /* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
								className: "bg-gray-50/50",
								children: [
									"Order #",
									"Date",
									"Amount",
									"Status",
									""
								].map((h) => /* @__PURE__ */ jsx("th", {
									className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "" ? "text-right" : ""}`,
									children: h
								}, h))
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: (orders || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: "5",
									className: "px-5 py-8 text-center text-gray-400",
									children: "No orders found."
								}) }) : (orders || []).map((order) => /* @__PURE__ */ jsxs("tr", {
									className: "hover:bg-gray-50/50 transition-colors",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsxs("a", {
												href: `/admin/orders/${order.id}`,
												className: "font-semibold text-gray-800 hover:text-orange-500",
												children: ["#", order.order_number]
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500",
											children: new Date(order.created_at).toLocaleDateString("en-GB", {
												day: "2-digit",
												month: "short",
												year: "numeric"
											})
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3.5 font-medium text-gray-800",
											children: ["৳", Number(order.total).toLocaleString()]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsx("span", {
												className: `px-2 py-0.5 text-xs font-medium rounded-full capitalize ${order.status === "delivered" ? "bg-green-100 text-green-700" : order.status === "cancelled" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-700"}`,
												children: order.status
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-right",
											children: /* @__PURE__ */ jsx("a", {
												href: `/admin/orders/${order.id}`,
												className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
												children: "View"
											})
										})
									]
								}, order.id))
							})]
						})
					})]
				})]
			})]
		})
	})] });
}
//#endregion
export { CustomerShow as default };
