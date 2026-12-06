import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import ReactDOMServer from "react-dom/server";
import { jsx } from "react/jsx-runtime";
//#region resources/js/ssr.jsx
var pages = /* #__PURE__ */ Object.assign({
	"./Pages/Admin/AbandonedCheckouts/Index.jsx": () => import("./assets/Index-By6pN7g6.js"),
	"./Pages/Admin/Admins/Form.jsx": () => import("./assets/Form-C4bD0IEL.js"),
	"./Pages/Admin/Admins/Index.jsx": () => import("./assets/Index-B3GWXcd9.js"),
	"./Pages/Admin/Admins/Password.jsx": () => import("./assets/Password-CyTXcRM-.js"),
	"./Pages/Admin/Analytics.jsx": () => import("./assets/Analytics-gC6y_eit.js"),
	"./Pages/Admin/Auth/Login.jsx": () => import("./assets/Login-CaJDGUWO.js"),
	"./Pages/Admin/Banners/Form.jsx": () => import("./assets/Form-DwFJxFCp.js"),
	"./Pages/Admin/Banners/Index.jsx": () => import("./assets/Index-CRhfUMU8.js"),
	"./Pages/Admin/BlockedDevices/Index.jsx": () => import("./assets/Index-C1y_hWEh.js"),
	"./Pages/Admin/BlockedIps/Index.jsx": () => import("./assets/Index-Bayej1yR.js"),
	"./Pages/Admin/BlockedPhones/Index.jsx": () => import("./assets/Index-CjFB9H1b.js"),
	"./Pages/Admin/Brands/Index.jsx": () => import("./assets/Index-D-LCvRDB.js"),
	"./Pages/Admin/Categories/Form.jsx": () => import("./assets/Form-BjynkQ4D.js"),
	"./Pages/Admin/Categories/Index.jsx": () => import("./assets/Index-DmuY3cAP.js"),
	"./Pages/Admin/ContactFields/Form.jsx": () => import("./assets/Form-Bkvxj9e5.js"),
	"./Pages/Admin/ContactFields/Index.jsx": () => import("./assets/Index-BaWGUU-v.js"),
	"./Pages/Admin/Coupons/Form.jsx": () => import("./assets/Form-BE104Z89.js"),
	"./Pages/Admin/Coupons/Index.jsx": () => import("./assets/Index-CDvkhSpZ.js"),
	"./Pages/Admin/Customers/Index.jsx": () => import("./assets/Index-BLPP7rqU.js"),
	"./Pages/Admin/Customers/Show.jsx": () => import("./assets/Show-BMiRN_tU.js"),
	"./Pages/Admin/Dashboard.jsx": () => import("./assets/Dashboard-D-0irp04.js"),
	"./Pages/Admin/EmailTemplates/Index.jsx": () => import("./assets/Index-D2GDcc85.js"),
	"./Pages/Admin/FakeOrderGuard/Index.jsx": () => import("./assets/Index-Cr41YjTK.js"),
	"./Pages/Admin/Features/Form.jsx": () => import("./assets/Form-CR0Rfwb-.js"),
	"./Pages/Admin/Features/Index.jsx": () => import("./assets/Index-DJmyIeHV.js"),
	"./Pages/Admin/FlashSale/Index.jsx": () => import("./assets/Index-D7kiT1lV.js"),
	"./Pages/Admin/Inventory/Index.jsx": () => import("./assets/Index-BiN10gVo.js"),
	"./Pages/Admin/LandingPages/Form.jsx": () => import("./assets/Form-CZ3jaNo-.js"),
	"./Pages/Admin/LandingPages/Index.jsx": () => import("./assets/Index-Di8geUjw.js"),
	"./Pages/Admin/LandingPages/Preview.jsx": () => import("./assets/Preview-DAt_rHM4.js"),
	"./Pages/Admin/LandingPages/SectionEditor.jsx": () => import("./assets/SectionEditor-CsXCFgp5.js"),
	"./Pages/Admin/Marketing/PopupNotification.jsx": () => import("./assets/PopupNotification-KvUv3vau.js"),
	"./Pages/Admin/Media/Index.jsx": () => import("./assets/Index-BL82XAJr.js"),
	"./Pages/Admin/Messages/Index.jsx": () => import("./assets/Index-BFmsIbWP.js"),
	"./Pages/Admin/Messages/Show.jsx": () => import("./assets/Show-tgWTXXw4.js"),
	"./Pages/Admin/Orders/Create.jsx": () => import("./assets/Create-CMlqjDbr.js"),
	"./Pages/Admin/Orders/Index.jsx": () => import("./assets/Index-CCL6pgN52.js"),
	"./Pages/Admin/Orders/Show.jsx": () => import("./assets/Show-dixBkz0B.js"),
	"./Pages/Admin/ProductCta.jsx": () => import("./assets/ProductCta-CssjjUP5.js"),
	"./Pages/Admin/Products/Form.jsx": () => import("./assets/Form-DwzMSxct2.js"),
	"./Pages/Admin/Products/Index.jsx": () => import("./assets/Index-CqAnXDMH2.js"),
	"./Pages/Admin/Reviews/Index.jsx": () => import("./assets/Index-BJruPCE1.js"),
	"./Pages/Admin/Settings.jsx": () => import("./assets/Settings-B4pBhvCE.js"),
	"./Pages/Admin/Tracking.jsx": () => import("./assets/Tracking-DLYqtrBL.js"),
	"./Pages/Storefront/Account/Index.jsx": () => import("./assets/Index-DVcYAILt.js"),
	"./Pages/Storefront/Account/Show.jsx": () => import("./assets/Show-CVV7JlCZ.js"),
	"./Pages/Storefront/Auth/ForgotPassword.jsx": () => import("./assets/ForgotPassword-Dp-7OVEf.js"),
	"./Pages/Storefront/Auth/Login.jsx": () => import("./assets/Login-KaJISscK.js"),
	"./Pages/Storefront/Auth/Register.jsx": () => import("./assets/Register-DBnZ8AZr.js"),
	"./Pages/Storefront/Auth/ResetPassword.jsx": () => import("./assets/ResetPassword-ZQjR2yon.js"),
	"./Pages/Storefront/Auth/Verify.jsx": () => import("./assets/Verify-BlNOVCqI.js"),
	"./Pages/Storefront/Blog.jsx": () => import("./assets/Blog-DrcIbKeM.js"),
	"./Pages/Storefront/Brands.jsx": () => import("./assets/Brands-DgHNPc6l.js"),
	"./Pages/Storefront/Cart.jsx": () => import("./assets/Cart-YaowgLIf.js"),
	"./Pages/Storefront/Checkout.jsx": () => import("./assets/Checkout-D58o-EkB.js"),
	"./Pages/Storefront/Contact.jsx": () => import("./assets/Contact-Su4CoGPA.js"),
	"./Pages/Storefront/Home.jsx": () => import("./assets/Home-1MMtIZGi.js"),
	"./Pages/Storefront/OrderConfirmation.jsx": () => import("./assets/OrderConfirmation-Cufg0Nrm.js"),
	"./Pages/Storefront/Page.jsx": () => import("./assets/Page-DjWqAoum.js"),
	"./Pages/Storefront/Product.jsx": () => import("./assets/Product-g5Cpl_s6.js"),
	"./Pages/Storefront/Shop.jsx": () => import("./assets/Shop-sNqw0_c6.js"),
	"./Pages/Storefront/Track.jsx": () => import("./assets/Track-BGT3Zb0B.js"),
	"./Pages/Storefront/Wishlist.jsx": () => import("./assets/Wishlist-B0Y7yPqw.js")
});
createServer((page) => createInertiaApp({
	page,
	render: ReactDOMServer.renderToString,
	title: (title) => {
		const siteName = page?.props?.app?.name || "Shop";
		const cleanTitle = (title || "").trim();
		if (!cleanTitle || cleanTitle.toLowerCase() === "home") return siteName;
		return `${cleanTitle} — ${siteName}`;
	},
	resolve: (name) => {
		const loader = pages[`./Pages/${name}.jsx`];
		if (!loader) throw new Error(`Inertia SSR page not found: ./Pages/${name}.jsx`);
		return loader();
	},
	setup: ({ App, props }) => /* @__PURE__ */ jsx(App, { ...props })
}));
//#endregion
export {};
