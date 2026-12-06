import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/LandingPages/Preview.jsx
/**
* Design preview is rendered as a Blade view (not Inertia) at:
*   GET /admin/landing-pages/designs/{design}/preview
*
* This Inertia page is a fallback shown if the route accidentally
* hits this component. It provides a helpful redirect back.
*/
function PreviewPage({ design }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Landing Page Preview" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "Landing Page Preview",
		children: /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center max-w-lg mx-auto space-y-4",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto",
					children: /* @__PURE__ */ jsxs("svg", {
						width: "28",
						height: "28",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "#f15a24",
						strokeWidth: "2",
						children: [/* @__PURE__ */ jsx("rect", {
							x: "2",
							y: "3",
							width: "20",
							height: "14",
							rx: "2"
						}), /* @__PURE__ */ jsx("path", { d: "M8 21h8M12 17v4" })]
					})
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-lg font-semibold text-gray-900",
					children: "Design Preview"
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-sm text-gray-500",
					children: ["Landing page design previews open in a new browser tab as a live Blade-rendered page.", design && ` You selected the "${design}" design.`]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 justify-center pt-2",
					children: [/* @__PURE__ */ jsx("a", {
						href: design ? `/admin/landing-pages/designs/${design}/preview` : "#",
						target: "_blank",
						rel: "noopener",
						className: "px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors",
						children: "Open Live Preview"
					}), /* @__PURE__ */ jsx("button", {
						onClick: () => router.get("/admin/landing-pages/create"),
						className: "px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors",
						children: "← Back to Designs"
					})]
				})
			]
		})
	})] });
}
//#endregion
export { PreviewPage as default };
