import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { Head } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Storefront/Page.jsx
function PagePage({ title, heading, body }) {
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		/* @__PURE__ */ jsx(Head, { title: title || heading }),
		/* @__PURE__ */ jsx("div", {
			className: "bg-white border-b border-gray-100 py-16 sm:py-24",
			children: /* @__PURE__ */ jsx("div", {
				className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
				children: /* @__PURE__ */ jsx("h1", {
					className: "text-4xl sm:text-5xl font-black text-gray-900 tracking-tight",
					children: heading
				})
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
			children: /* @__PURE__ */ jsx("div", {
				className: "bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm",
				children: /* @__PURE__ */ jsx("div", {
					className: "text-gray-700 leading-relaxed text-base sm:text-lg\n              [&>h1]:text-3xl [&>h1]:font-black [&>h1]:text-gray-900 [&>h1]:mt-10 [&>h1]:mb-4 [&>h1:first-child]:mt-0\n              [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-gray-900 [&>h2]:mt-8 [&>h2]:mb-4 [&>h2:first-child]:mt-0\n              [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-gray-900 [&>h3]:mt-6 [&>h3]:mb-3 [&>h3:first-child]:mt-0\n              [&>p]:mb-6 [&>p:last-child]:mb-0\n              [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-6 [&>ul>li]:mb-2\n              [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-6 [&>ol>li]:mb-2\n              [&>a]:text-[#f15a24] [&>a]:underline hover:[&>a]:text-[#d94a1a]\n              [&>strong]:font-bold [&>strong]:text-gray-900",
					dangerouslySetInnerHTML: { __html: body }
				})
			})
		})
	] });
}
//#endregion
export { PagePage as default };
