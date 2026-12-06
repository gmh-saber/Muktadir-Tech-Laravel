import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/LandingPages/Index.jsx
function LandingPagesIndex({ pages, q }) {
	const [search, setSearch] = useState(q || "");
	const handleSearch = () => router.get("/admin/landing-pages", { q: search }, { preserveState: true });
	const handleDelete = (page) => {
		window.showConfirm(`Delete landing page "${page.title}"?`, () => {
			router.delete(`/admin/landing-pages/${page.id}`);
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Landing Pages" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Landing Pages",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm text-gray-500",
					children: "Custom marketing landing pages for products or campaigns."
				}), /* @__PURE__ */ jsxs("a", {
					href: "/admin/landing-pages/create",
					className: "px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
					}), "Create Page"]
				})]
			}), /* @__PURE__ */ jsxs("div", {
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
							placeholder: "Search pages…",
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
									"Title",
									"Slug",
									"Status",
									"Actions"
								].map((h) => /* @__PURE__ */ jsx("th", {
									className: `px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-left ${h === "Actions" ? "text-right" : ""}`,
									children: h
								}, h))
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-gray-50",
								children: (pages?.data || []).length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: "4",
									className: "px-5 py-12 text-center text-gray-400",
									children: "No landing pages found."
								}) }) : (pages?.data || []).map((page) => /* @__PURE__ */ jsxs("tr", {
									className: "hover:bg-gray-50/50 transition-colors",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 font-semibold text-gray-800",
											children: page.title
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-gray-500 font-mono text-xs",
											children: page.slug
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5",
											children: /* @__PURE__ */ jsx("span", {
												className: `px-2.5 py-1 text-xs font-medium rounded-full ${page.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`,
												children: page.is_active ? "Published" : "Draft"
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-3.5 text-right",
											children: /* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-end gap-1.5",
												children: [
													/* @__PURE__ */ jsx("a", {
														href: `/lp/${page.slug}`,
														target: "_blank",
														rel: "noopener",
														className: "px-2.5 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg font-medium transition-colors",
														children: "View"
													}),
													/* @__PURE__ */ jsx("a", {
														href: `/admin/landing-pages/${page.id}/edit`,
														className: "px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg font-medium transition-colors",
														children: "Edit"
													}),
													/* @__PURE__ */ jsx("button", {
														onClick: () => handleDelete(page),
														className: "px-2.5 py-1 text-xs bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-medium transition-colors",
														children: "Delete"
													})
												]
											})
										})
									]
								}, page.id))
							})]
						})
					}),
					pages?.links && pages.links.length > 3 && /* @__PURE__ */ jsx("div", {
						className: "p-4 border-t border-gray-50 flex flex-wrap gap-1.5 items-center justify-center",
						children: pages.links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
							onClick: () => router.get(link.url),
							className: `min-w-[36px] h-9 px-3 rounded-xl text-sm font-medium transition-colors ${link.active ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`,
							dangerouslySetInnerHTML: { __html: link.label }
						}, i) : /* @__PURE__ */ jsx("span", {
							className: "min-w-[36px] h-9 px-3 flex items-center justify-center text-sm text-gray-300",
							dangerouslySetInnerHTML: { __html: link.label }
						}, i))
					})
				]
			})]
		})
	})] });
}
//#endregion
export { LandingPagesIndex as default };
