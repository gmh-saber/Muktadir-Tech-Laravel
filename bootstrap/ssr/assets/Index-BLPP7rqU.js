import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Customers/Index.jsx
function CustomersIndex({ customers, term }) {
	const [search, setSearch] = useState(term || "");
	const { data = [], links = [] } = customers || {};
	const handleSearch = () => router.get("/admin/customers", { q: search }, { preserveState: true });
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Customers" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Customers",
		children: /* @__PURE__ */ jsx("div", {
			className: "space-y-5",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden",
				children: [
					/* @__PURE__ */ jsxs("form", {
						onSubmit: (e) => {
							e.preventDefault();
							handleSearch();
						},
						className: "p-4 border-b border-gray-50 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("input", {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search by name or phone…",
							className: "flex-1 min-w-[200px] border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-xl",
							children: "Search"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
								className: "bg-gray-50/50",
								children: [
									"Customer",
									"Phone",
									"Email",
									"Orders",
									"Total Spent",
									"Last Order",
									"Actions"
								].map((h) => /* @__PURE__ */ jsx("th", {
									className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "Actions" ? "text-right" : ""}`,
									children: h
								}, h))
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: data.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: "7",
									className: "px-5 py-12 text-center text-gray-400",
									children: "No customers found."
								}) }) : data.map((customer, i) => /* @__PURE__ */ jsxs("tr", {
									className: "hover:bg-gray-50/50 transition-colors",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-3",
												children: [/* @__PURE__ */ jsx("div", {
													className: "h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0",
													children: (customer.customer_name || "?")[0].toUpperCase()
												}), /* @__PURE__ */ jsx("span", {
													className: "font-semibold text-gray-800",
													children: customer.customer_name
												})]
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-600",
											children: customer.customer_phone
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500",
											children: customer.customer_email || "—"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsx("span", {
												className: "px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-600",
												children: customer.orders_count
											})
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-3.5 font-medium text-gray-800",
											children: ["৳", Number(customer.total_spent || 0).toLocaleString()]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-400 text-xs",
											children: customer.last_order_at ? new Date(customer.last_order_at).toLocaleDateString("en-GB", {
												day: "2-digit",
												month: "short",
												year: "numeric"
											}) : "—"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-right",
											children: /* @__PURE__ */ jsx("a", {
												href: `/admin/customers/${encodeURIComponent(customer.customer_phone)}`,
												className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
												children: "View Orders"
											})
										})
									]
								}, i))
							})]
						})
					}),
					links && links.length > 3 && /* @__PURE__ */ jsx("div", {
						className: "p-4 border-t border-gray-50 flex flex-wrap gap-1.5 items-center justify-center",
						children: links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
							onClick: () => router.get(link.url),
							className: `min-w-[36px] h-9 px-3 rounded-xl text-sm font-medium transition-colors ${link.active ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`,
							dangerouslySetInnerHTML: { __html: link.label }
						}, i) : /* @__PURE__ */ jsx("span", {
							className: "min-w-[36px] h-9 px-3 flex items-center justify-center text-sm text-gray-300",
							dangerouslySetInnerHTML: { __html: link.label }
						}, i))
					})
				]
			})
		})
	})] });
}
//#endregion
export { CustomersIndex as default };
