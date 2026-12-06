import { n as fileToBase64, r as imageUrl } from "./utils-B7t-WX31.js";
import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
//#region resources/js/Components/Admin/RichTextEditor.jsx
function RichTextEditor({ value = "", onChange, placeholder = "Write description here...", minHeight = "200px" }) {
	const editorRef = useRef(null);
	const [isHtmlMode, setIsHtmlMode] = useState(false);
	const [htmlValue, setHtmlValue] = useState(value || "");
	const [activeFormats, setActiveFormats] = useState({
		bold: false,
		italic: false,
		underline: false,
		justifyLeft: false,
		justifyCenter: false,
		justifyRight: false,
		justifyFull: false,
		insertUnorderedList: false,
		insertOrderedList: false
	});
	useEffect(() => {
		setHtmlValue(value || "");
		if (editorRef.current && !isHtmlMode) {
			if (editorRef.current.innerHTML !== (value || "")) editorRef.current.innerHTML = value || "";
		}
	}, [value, isHtmlMode]);
	const updateActiveStates = useCallback(() => {
		if (isHtmlMode || typeof document === "undefined") return;
		try {
			setActiveFormats({
				bold: document.queryCommandState("bold"),
				italic: document.queryCommandState("italic"),
				underline: document.queryCommandState("underline"),
				justifyLeft: document.queryCommandState("justifyLeft"),
				justifyCenter: document.queryCommandState("justifyCenter"),
				justifyRight: document.queryCommandState("justifyRight"),
				justifyFull: document.queryCommandState("justifyFull"),
				insertUnorderedList: document.queryCommandState("insertUnorderedList"),
				insertOrderedList: document.queryCommandState("insertOrderedList")
			});
		} catch {}
	}, [isHtmlMode]);
	const handleInput = () => {
		if (editorRef.current) {
			const newHtml = editorRef.current.innerHTML;
			setHtmlValue(newHtml);
			if (onChange) onChange(newHtml);
			updateActiveStates();
		}
	};
	const handleHtmlTextareaChange = (e) => {
		const newHtml = e.target.value;
		setHtmlValue(newHtml);
		if (onChange) onChange(newHtml);
	};
	const exec = (command, value = null) => {
		if (isHtmlMode) return;
		if (editorRef.current) editorRef.current.focus();
		document.execCommand(command, false, value);
		handleInput();
	};
	const applyFormatBlock = (tag) => {
		if (isHtmlMode) return;
		exec("formatBlock", tag ? `<${tag}>` : "<p>");
	};
	const handleAddLink = () => {
		if (isHtmlMode) return;
		const url = prompt("Enter URL (e.g. https://example.com):");
		if (url) exec("createLink", url);
	};
	const toggleHtmlMode = () => {
		if (isHtmlMode) {
			setIsHtmlMode(false);
			setTimeout(() => {
				if (editorRef.current) {
					editorRef.current.innerHTML = htmlValue;
					editorRef.current.focus();
				}
			}, 0);
		} else {
			if (editorRef.current) setHtmlValue(editorRef.current.innerHTML);
			setIsHtmlMode(true);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "w-full border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm focus-within:ring-2 focus-within:ring-orange-400/40 focus-within:border-orange-500 transition-all",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 text-gray-700 select-none",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-2xs",
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Align Left",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("justifyLeft");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.justifyLeft ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-600"}`,
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2.5",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 6h16M4 12h10M4 18h14"
								})
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Align Center",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("justifyCenter");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.justifyCenter ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-600"}`,
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2.5",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 6h16M7 12h10M5 18h14"
								})
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Align Right",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("justifyRight");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.justifyRight ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-600"}`,
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2.5",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 6h16M10 12h10M6 18h14"
								})
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Justify Full",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("justifyFull");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.justifyFull ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-600"}`,
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2.5",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 6h16M4 12h16M4 18h16"
								})
							})
						})
					]
				}),
				/* @__PURE__ */ jsx("div", { className: "h-5 w-px bg-gray-300 mx-1" }),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-2xs",
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Bold (Ctrl+B)",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("bold");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 font-bold transition-colors disabled:opacity-40 ${activeFormats.bold ? "bg-orange-50 text-orange-600 font-extrabold" : "text-gray-700"}`,
							children: /* @__PURE__ */ jsx("strong", { children: "B" })
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Italic (Ctrl+I)",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("italic");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 italic transition-colors disabled:opacity-40 ${activeFormats.italic ? "bg-orange-50 text-orange-600" : "text-gray-700"}`,
							children: /* @__PURE__ */ jsx("em", { children: "I" })
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Underline (Ctrl+U)",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("underline");
							},
							className: `p-1.5 rounded-md hover:bg-gray-100 underline transition-colors disabled:opacity-40 ${activeFormats.underline ? "bg-orange-50 text-orange-600" : "text-gray-700"}`,
							children: /* @__PURE__ */ jsx("u", { children: "U" })
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Strikethrough",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("strikeThrough");
							},
							className: "p-1.5 rounded-md hover:bg-gray-100 text-gray-700 line-through transition-colors disabled:opacity-40",
							children: /* @__PURE__ */ jsx("s", { children: "S" })
						})
					]
				}),
				/* @__PURE__ */ jsx("div", { className: "h-5 w-px bg-gray-300 mx-1" }),
				/* @__PURE__ */ jsxs("select", {
					title: "Format Block",
					disabled: isHtmlMode,
					onChange: (e) => applyFormatBlock(e.target.value),
					defaultValue: "p",
					className: "h-8 bg-white border border-gray-200 text-gray-700 text-xs rounded-lg px-2 focus:outline-none focus:ring-1 focus:ring-orange-400 disabled:opacity-40",
					children: [
						/* @__PURE__ */ jsx("option", {
							value: "p",
							children: "Normal Text (Paragraph)"
						}),
						/* @__PURE__ */ jsx("option", {
							value: "h2",
							children: "Heading 2 (Large)"
						}),
						/* @__PURE__ */ jsx("option", {
							value: "h3",
							children: "Heading 3 (Medium)"
						}),
						/* @__PURE__ */ jsx("option", {
							value: "h4",
							children: "Heading 4 (Small)"
						}),
						/* @__PURE__ */ jsx("option", {
							value: "blockquote",
							children: "Quote Block"
						})
					]
				}),
				/* @__PURE__ */ jsx("div", { className: "h-5 w-px bg-gray-300 mx-1" }),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-2xs",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						title: "Bullet List",
						disabled: isHtmlMode,
						onClick: (e) => {
							e.preventDefault();
							exec("insertUnorderedList");
						},
						className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.insertUnorderedList ? "bg-orange-50 text-orange-600" : "text-gray-600"}`,
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.5",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M4 6h.01M8 6h12M4 12h.01M8 12h12M4 18h.01M8 18h12"
							})
						})
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						title: "Numbered List",
						disabled: isHtmlMode,
						onClick: (e) => {
							e.preventDefault();
							exec("insertOrderedList");
						},
						className: `p-1.5 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-40 ${activeFormats.insertOrderedList ? "bg-orange-50 text-orange-600" : "text-gray-600"}`,
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.5",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M7 6h13M7 12h13M7 18h13M3 6h.01M3 12h.01M3 18h.01"
							})
						})
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-2xs ml-auto sm:ml-0",
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Insert Link",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								handleAddLink();
							},
							className: "p-1.5 rounded-md hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-40",
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
								})
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Horizontal Divider",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("insertHorizontalRule");
							},
							className: "p-1.5 rounded-md hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-40",
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 12h16"
								})
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							title: "Clear Formatting",
							disabled: isHtmlMode,
							onClick: (e) => {
								e.preventDefault();
								exec("removeFormat");
							},
							className: "p-1.5 rounded-md hover:bg-gray-100 text-red-500 transition-colors disabled:opacity-40",
							children: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
								})
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: toggleHtmlMode,
					title: isHtmlMode ? "Switch to Visual Editor" : "Edit HTML Source Code",
					className: `ml-auto px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all flex items-center gap-1.5 ${isHtmlMode ? "bg-orange-600 text-white border-orange-600 shadow-xs" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"}`,
					children: [/* @__PURE__ */ jsx("svg", {
						className: "w-3.5 h-3.5",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor",
						strokeWidth: "2.5",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
						})
					}), /* @__PURE__ */ jsx("span", { children: isHtmlMode ? "Visual Editor" : "HTML Code" })]
				})
			]
		}), isHtmlMode ? /* @__PURE__ */ jsx("textarea", {
			value: htmlValue,
			onChange: handleHtmlTextareaChange,
			placeholder: "Edit raw HTML...",
			rows: 10,
			style: { minHeight },
			className: "w-full p-4 font-mono text-xs bg-gray-900 text-gray-100 focus:outline-none resize-y",
			spellCheck: false
		}) : /* @__PURE__ */ jsx("div", {
			ref: editorRef,
			contentEditable: true,
			onInput: handleInput,
			onKeyUp: updateActiveStates,
			onMouseUp: updateActiveStates,
			"data-placeholder": placeholder,
			style: { minHeight },
			className: "p-4 max-h-[500px] overflow-y-auto text-sm text-gray-800 focus:outline-none leading-relaxed prose prose-sm max-w-none empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 empty:before:pointer-events-none [&_p]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:my-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:my-2 [&_h4]:font-semibold [&_h4]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-orange-400 [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_a]:text-orange-600 [&_a]:underline"
		})]
	});
}
//#endregion
//#region resources/js/Pages/Admin/Products/Form.jsx
function FormCard({ title, icon, subtitle, children, action, className = "" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: `bg-white rounded-2xl shadow-xs border border-gray-200/80 p-5 sm:p-6 transition-all ${className}`,
		children: [(title || action) && /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-3.5 border-b border-gray-100",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-2.5",
				children: [icon && /* @__PURE__ */ jsx("div", {
					className: "w-8 h-8 rounded-lg bg-orange-50 text-[#f15a24] flex items-center justify-center shrink-0",
					children: icon
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "font-bold text-gray-900 text-[15px] sm:text-base leading-tight",
					children: title
				}), subtitle && /* @__PURE__ */ jsx("p", {
					className: "text-xs text-gray-500 mt-0.5",
					children: subtitle
				})] })]
			}), action && /* @__PURE__ */ jsx("div", {
				className: "shrink-0",
				children: action
			})]
		}), children]
	});
}
function Field({ label, error, children, required, hint, className = "" }) {
	return /* @__PURE__ */ jsxs("div", {
		className,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between mb-1.5",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block text-xs font-bold text-gray-700 uppercase tracking-wider",
					children: [label, required && /* @__PURE__ */ jsx("span", {
						className: "text-rose-500 ml-0.5",
						children: "*"
					})]
				}), hint && /* @__PURE__ */ jsx("span", {
					className: "text-[11px] text-gray-400 font-normal",
					children: hint
				})]
			}),
			children,
			error && /* @__PURE__ */ jsxs("p", {
				className: "text-rose-500 text-xs mt-1.5 font-medium flex items-center gap-1",
				children: [/* @__PURE__ */ jsx("svg", {
					className: "w-3.5 h-3.5 shrink-0",
					fill: "none",
					viewBox: "0 0 24 24",
					stroke: "currentColor",
					strokeWidth: "2",
					children: /* @__PURE__ */ jsx("path", {
						strokeLinecap: "round",
						strokeLinejoin: "round",
						d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					})
				}), error]
			})
		]
	});
}
var inputClass = "w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-[#f15a24] transition-all";
var COLOR_PRESETS = [
	{
		name: "Black",
		hex: "#000000"
	},
	{
		name: "White",
		hex: "#ffffff"
	},
	{
		name: "Red",
		hex: "#ef4444"
	},
	{
		name: "Blue",
		hex: "#3b82f6"
	},
	{
		name: "Navy",
		hex: "#1e3a8a"
	},
	{
		name: "Green",
		hex: "#10b981"
	},
	{
		name: "Pink",
		hex: "#ec4899"
	},
	{
		name: "Purple",
		hex: "#8b5cf6"
	},
	{
		name: "Yellow",
		hex: "#f59e0b"
	},
	{
		name: "Orange",
		hex: "#f97316"
	},
	{
		name: "Grey",
		hex: "#64748b"
	}
];
var SIZE_PRESETS = [
	"S",
	"M",
	"L",
	"XL",
	"XXL",
	"3XL",
	"28",
	"30",
	"32",
	"34",
	"36",
	"38",
	"40"
];
function ProductForm({ product, categories = [], brands = [] }) {
	const isEdit = !!product.id;
	const [submitting, setSubmitting] = useState(false);
	const [brandList, setBrandList] = useState(brands || []);
	const [showBrandModal, setShowBrandModal] = useState(false);
	const [newBrandName, setNewBrandName] = useState("");
	const [newBrandFile, setNewBrandFile] = useState(null);
	const [newBrandPreview, setNewBrandPreview] = useState("");
	const [savingBrand, setSavingBrand] = useState(false);
	const [brandError, setBrandError] = useState("");
	const existingVariants = product.variants || [];
	const existingCustomGroups = product.custom_variant_groups || [];
	const [productType, setProductType] = useState(existingVariants.length > 0 || existingCustomGroups.length > 0 ? "variable" : "simple");
	const { data, setData, processing, errors } = useForm({
		category_id: product.category_id || "",
		brand_id: product.brand_id || "",
		name: product.name || "",
		slug: product.slug || "",
		sku: product.sku || "",
		brand: product.brand || "",
		brand_image: product.brand_image || "",
		brand_image_file: null,
		brand_image_preview: product.brand_image ? product.brand_image.startsWith("http") ? product.brand_image : `/${product.brand_image}` : "",
		brand_image_remove: false,
		short_description: product.short_description || "",
		description: product.description || "",
		regular_price: product.regular_price && parseFloat(product.regular_price) !== 0 ? product.regular_price : "",
		sale_price: product.sale_price && parseFloat(product.sale_price) !== 0 ? product.sale_price : "",
		stock_quantity: product.stock_quantity && parseInt(product.stock_quantity) !== 0 ? product.stock_quantity : "",
		unit: product.unit || "",
		is_published: product.is_published ?? true,
		is_featured: product.is_featured ?? false,
		is_new_arrival: product.is_new_arrival ?? false,
		is_best_seller: product.is_best_seller ?? false,
		is_flash_sale: product.is_flash_sale ?? false,
		is_free_shipping: product.is_free_shipping ?? false,
		meta_title: product.meta_title || "",
		meta_description: product.meta_description || "",
		meta_keywords: product.meta_keywords || "",
		images: []
	});
	const [colors, setColors] = useState(existingVariants.filter((v) => v.type === "Color").map((v) => ({
		id: v.id,
		value: v.value || "",
		color_code: v.color_code || "#000000",
		regular_price: v.regular_price !== null && v.regular_price !== void 0 ? v.regular_price : "",
		sale_price: v.sale_price !== null && v.sale_price !== void 0 ? v.sale_price : "",
		price_delta: v.price_delta || 0,
		stock: v.stock !== void 0 ? v.stock : 0,
		image_path: v.image_path || "",
		image_file: null,
		image_preview: v.image_path ? v.image_path.startsWith("http") ? v.image_path : `/${v.image_path}` : ""
	})));
	const [sizes, setSizes] = useState(existingVariants.filter((v) => v.type === "Size").map((v) => ({
		id: v.id,
		value: v.value || "",
		regular_price: v.regular_price !== null && v.regular_price !== void 0 ? v.regular_price : "",
		sale_price: v.sale_price !== null && v.sale_price !== void 0 ? v.sale_price : "",
		price_delta: v.price_delta || 0,
		stock: v.stock !== void 0 ? v.stock : 0,
		image_path: v.image_path || "",
		image_file: null,
		image_preview: v.image_path ? v.image_path.startsWith("http") ? v.image_path : `/${v.image_path}` : ""
	})));
	const [customGroups, setCustomGroups] = useState(existingCustomGroups.map((g) => ({
		name: g.name || "",
		options: (g.options || []).map((opt) => ({
			id: opt.id,
			value: opt.value || "",
			regular_price: opt.regular_price !== null && opt.regular_price !== void 0 ? opt.regular_price : "",
			sale_price: opt.sale_price !== null && opt.sale_price !== void 0 ? opt.sale_price : "",
			price_delta: opt.price_delta || 0,
			stock: opt.stock !== void 0 ? opt.stock : 0,
			image_path: opt.image_path || "",
			image_file: null,
			image_preview: opt.image_path ? opt.image_path.startsWith("http") ? opt.image_path : `/${opt.image_path}` : ""
		}))
	})));
	const [specs, setSpecs] = useState(Array.isArray(product.specifications) ? product.specifications : []);
	useEffect(() => {
		const handleKeyDown = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key === "s") {
				e.preventDefault();
				const form = document.getElementById("product-form");
				if (form) form.requestSubmit();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);
	const variantMetrics = useMemo(() => {
		let totalOptions = 0;
		let totalStock = 0;
		let outOfStockCount = 0;
		colors.forEach((c) => {
			if (c.value) {
				totalOptions++;
				const s = parseInt(c.stock, 10) || 0;
				totalStock += s;
				if (s <= 0) outOfStockCount++;
			}
		});
		sizes.forEach((s) => {
			if (s.value) {
				totalOptions++;
				const st = parseInt(s.stock, 10) || 0;
				totalStock += st;
				if (st <= 0) outOfStockCount++;
			}
		});
		customGroups.forEach((g) => {
			(g.options || []).forEach((opt) => {
				if (opt.value) {
					totalOptions++;
					const st = parseInt(opt.stock, 10) || 0;
					totalStock += st;
					if (st <= 0) outOfStockCount++;
				}
			});
		});
		return {
			totalOptions,
			totalStock,
			outOfStockCount,
			inStockCount: totalOptions - outOfStockCount
		};
	}, [
		colors,
		sizes,
		customGroups
	]);
	const selectedBrand = useMemo(() => {
		if (!data.brand_id) return null;
		return brandList.find((b) => String(b.id) === String(data.brand_id)) || null;
	}, [data.brand_id, brandList]);
	const handleCreateBrand = async (e) => {
		e.preventDefault();
		if (!newBrandName.trim()) {
			setBrandError("Please enter a brand name");
			return;
		}
		setSavingBrand(true);
		setBrandError("");
		try {
			const fd = new FormData();
			fd.append("name", newBrandName.trim());
			fd.append("is_active", "1");
			if (newBrandFile) fd.append("logo", newBrandFile);
			const res = await fetch("/admin/brands", {
				method: "POST",
				headers: {
					"Accept": "application/json",
					"X-Requested-With": "XMLHttpRequest",
					"X-CSRF-TOKEN": document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content") || ""
				},
				body: fd
			});
			const json = await res.json();
			if (!res.ok) throw new Error(json.message || "Failed to create brand");
			if (json.brand) {
				setBrandList((prev) => [...prev, json.brand]);
				setData((prev) => ({
					...prev,
					brand_id: json.brand.id,
					brand: json.brand.name,
					brand_image_preview: json.brand.logo_path ? imageUrl(json.brand.logo_path) : ""
				}));
			}
			setShowBrandModal(false);
			setNewBrandName("");
			setNewBrandFile(null);
			setNewBrandPreview("");
		} catch (err) {
			setBrandError(err.message || "Could not save brand");
		} finally {
			setSavingBrand(false);
		}
	};
	const submit = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		try {
			const formData = new FormData();
			Object.entries(data).forEach(([k, v]) => {
				if (k === "images" || k === "brand_image_file" || k === "brand_image_preview") return;
				if (typeof v === "boolean") formData.append(k, v ? "1" : "0");
				else formData.append(k, v ?? "");
			});
			formData.append("product_type", productType);
			if (data.brand_image_file) {
				const b64 = await fileToBase64(data.brand_image_file);
				formData.append("brand_image_b64", b64);
				formData.append("brand_image_name", data.brand_image_file.name || "brand_logo.jpg");
			}
			if (data.brand_image_remove) formData.append("brand_image_remove", "1");
			if (data.images && data.images.length > 0) {
				const imageFiles = Array.from(data.images);
				for (let i = 0; i < imageFiles.length; i++) {
					const file = imageFiles[i];
					const b64 = await fileToBase64(file);
					formData.append("images_b64[]", b64);
					formData.append("images_name[]", file.name || `image_${i}.jpg`);
				}
			}
			if (productType === "variable") {
				for (let i = 0; i < colors.length; i++) {
					const c = colors[i];
					formData.append(`color_variants[${i}][value]`, c.value || "");
					formData.append(`color_variants[${i}][color_code]`, c.color_code || "");
					if (c.regular_price !== void 0 && c.regular_price !== "") formData.append(`color_variants[${i}][regular_price]`, c.regular_price);
					if (c.sale_price !== void 0 && c.sale_price !== "") formData.append(`color_variants[${i}][sale_price]`, c.sale_price);
					formData.append(`color_variants[${i}][price_delta]`, c.price_delta || 0);
					formData.append(`color_variants[${i}][stock]`, c.stock || 0);
					if (c.image_file) {
						const b64 = await fileToBase64(c.image_file);
						formData.append(`color_variants[${i}][image_b64]`, b64);
						formData.append(`color_variants[${i}][image_name]`, c.image_file.name || `color_${i}.jpg`);
					} else if (c.image_path) formData.append(`color_variants[${i}][image_path]`, c.image_path);
				}
				for (let i = 0; i < sizes.length; i++) {
					const s = sizes[i];
					formData.append(`size_variants[${i}][value]`, s.value || "");
					if (s.regular_price !== void 0 && s.regular_price !== "") formData.append(`size_variants[${i}][regular_price]`, s.regular_price);
					if (s.sale_price !== void 0 && s.sale_price !== "") formData.append(`size_variants[${i}][sale_price]`, s.sale_price);
					formData.append(`size_variants[${i}][price_delta]`, s.price_delta || 0);
					formData.append(`size_variants[${i}][stock]`, s.stock || 0);
					if (s.image_file) {
						const b64 = await fileToBase64(s.image_file);
						formData.append(`size_variants[${i}][image_b64]`, b64);
						formData.append(`size_variants[${i}][image_name]`, s.image_file.name || `size_${i}.jpg`);
					} else if (s.image_path) formData.append(`size_variants[${i}][image_path]`, s.image_path);
				}
				for (let g = 0; g < customGroups.length; g++) {
					const grp = customGroups[g];
					formData.append(`custom_variant_groups[${g}][name]`, grp.name || "");
					const opts = grp.options || [];
					for (let o = 0; o < opts.length; o++) {
						const opt = opts[o];
						formData.append(`custom_variant_groups[${g}][options][${o}][value]`, opt.value || "");
						if (opt.regular_price !== void 0 && opt.regular_price !== "") formData.append(`custom_variant_groups[${g}][options][${o}][regular_price]`, opt.regular_price);
						if (opt.sale_price !== void 0 && opt.sale_price !== "") formData.append(`custom_variant_groups[${g}][options][${o}][sale_price]`, opt.sale_price);
						formData.append(`custom_variant_groups[${g}][options][${o}][price_delta]`, opt.price_delta || 0);
						formData.append(`custom_variant_groups[${g}][options][${o}][stock]`, opt.stock || 0);
						if (opt.image_file) {
							const b64 = await fileToBase64(opt.image_file);
							formData.append(`custom_variant_groups[${g}][options][${o}][image_b64]`, b64);
							formData.append(`custom_variant_groups[${g}][options][${o}][image_name]`, opt.image_file.name || `custom_${g}_${o}.jpg`);
						} else if (opt.image_path) formData.append(`custom_variant_groups[${g}][options][${o}][image_path]`, opt.image_path);
					}
				}
			}
			specs.forEach((s, i) => {
				formData.append(`spec_labels[${i}]`, s.label || "");
				formData.append(`spec_values[${i}]`, s.value || "");
			});
			const options = {
				forceFormData: true,
				onFinish: () => setSubmitting(false),
				onError: () => setSubmitting(false)
			};
			if (isEdit) {
				formData.append("_method", "PUT");
				router.post(`/admin/products/${product.id}`, formData, options);
			} else router.post("/admin/products", formData, options);
		} catch (err) {
			setSubmitting(false);
			console.error(err);
		}
	};
	const addColor = (presetName = "", presetHex = "#000000") => {
		if (presetName && colors.some((c) => c.value.toLowerCase() === presetName.toLowerCase())) return;
		setColors((prev) => [...prev, {
			value: presetName,
			color_code: presetHex,
			regular_price: "",
			sale_price: "",
			price_delta: 0,
			stock: 10,
			image_path: "",
			image_file: null,
			image_preview: ""
		}]);
	};
	const removeColor = (i) => setColors((prev) => prev.filter((_, idx) => idx !== i));
	const updateColor = (i, field, val) => setColors((prev) => prev.map((c, idx) => idx === i ? {
		...c,
		[field]: val
	} : c));
	const handleColorImageChange = (i, file) => {
		if (!file) return;
		const preview = URL.createObjectURL(file);
		setColors((prev) => prev.map((c, idx) => idx === i ? {
			...c,
			image_file: file,
			image_preview: preview
		} : c));
	};
	const removeColorImage = (i) => {
		setColors((prev) => prev.map((c, idx) => idx === i ? {
			...c,
			image_path: "",
			image_file: null,
			image_preview: ""
		} : c));
	};
	const addSize = (val = "") => {
		if (val && sizes.some((s) => s.value.toLowerCase() === val.toLowerCase())) return;
		setSizes((prev) => [...prev, {
			value: val,
			regular_price: "",
			sale_price: "",
			price_delta: 0,
			stock: 10,
			image_path: "",
			image_file: null,
			image_preview: ""
		}]);
	};
	const removeSize = (i) => setSizes((prev) => prev.filter((_, idx) => idx !== i));
	const updateSize = (i, field, val) => setSizes((prev) => prev.map((s, idx) => idx === i ? {
		...s,
		[field]: val
	} : s));
	const handleSizeImageChange = (i, file) => {
		if (!file) return;
		const preview = URL.createObjectURL(file);
		setSizes((prev) => prev.map((s, idx) => idx === i ? {
			...s,
			image_file: file,
			image_preview: preview
		} : s));
	};
	const removeSizeImage = (i) => {
		setSizes((prev) => prev.map((c, idx) => idx === i ? {
			...c,
			image_path: "",
			image_file: null,
			image_preview: ""
		} : c));
	};
	const addCustomGroup = () => {
		setCustomGroups((prev) => [...prev, {
			name: "",
			options: [{
				value: "",
				regular_price: "",
				sale_price: "",
				price_delta: 0,
				stock: 10,
				image_path: "",
				image_file: null,
				image_preview: ""
			}]
		}]);
	};
	const removeCustomGroup = (gIdx) => setCustomGroups((prev) => prev.filter((_, idx) => idx !== gIdx));
	const updateCustomGroupName = (gIdx, name) => setCustomGroups((prev) => prev.map((g, idx) => idx === gIdx ? {
		...g,
		name
	} : g));
	const addCustomOption = (gIdx) => {
		setCustomGroups((prev) => prev.map((g, idx) => idx === gIdx ? {
			...g,
			options: [...g.options, {
				value: "",
				regular_price: "",
				sale_price: "",
				price_delta: 0,
				stock: 10,
				image_path: "",
				image_file: null,
				image_preview: ""
			}]
		} : g));
	};
	const removeCustomOption = (gIdx, optIdx) => {
		setCustomGroups((prev) => prev.map((g, idx) => idx === gIdx ? {
			...g,
			options: g.options.filter((_, i) => i !== optIdx)
		} : g));
	};
	const updateCustomOption = (gIdx, optIdx, field, val) => {
		setCustomGroups((prev) => prev.map((g, idx) => idx === gIdx ? {
			...g,
			options: g.options.map((opt, i) => i === optIdx ? {
				...opt,
				[field]: val
			} : opt)
		} : g));
	};
	const addSpec = () => setSpecs((prev) => [...prev, {
		label: "",
		value: ""
	}]);
	const removeSpec = (i) => setSpecs((prev) => prev.filter((_, idx) => idx !== i));
	const updateSpec = (i, field, val) => setSpecs((prev) => prev.map((s, idx) => idx === i ? {
		...s,
		[field]: val
	} : s));
	const handleDeleteImage = (imageId) => {
		if (confirm("Are you sure you want to remove this image?")) router.delete(`/admin/products/${product.id}/images/${imageId}`, { preserveScroll: true });
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: isEdit ? `Edit: ${product.name}` : "Add New Product" }), /* @__PURE__ */ jsxs(AdminLayout, {
		title: isEdit ? "Edit Product" : "Add New Product",
		children: [/* @__PURE__ */ jsxs("form", {
			id: "product-form",
			onSubmit: submit,
			className: "max-w-6xl mx-auto space-y-6 pb-24 sm:pb-16",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("a", {
						href: "/admin/products",
						className: "w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors shrink-0",
						title: "Back to products list",
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2.2",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M10 19l-7-7m0 0l7-7m-7 7h18"
							})
						})
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight",
							children: isEdit ? "পণ্য এডিট করুন" : "নতুন পণ্য যুক্ত করুন"
						}), /* @__PURE__ */ jsx("span", {
							className: `text-[11px] font-bold px-2 py-0.5 rounded-full border ${data.is_published ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`,
							children: data.is_published ? "Live / Active" : "Draft / Inactive"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-gray-500 mt-0.5",
						children: isEdit ? `ID: #${product.id} • SKU: ${product.sku || "N/A"}` : "পণ্যটির বিস্তারিত তথ্য, মূল্য, স্টক ও ছবি পূরণ করুন"
					})] })]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2.5 self-end sm:self-auto",
					children: [isEdit && product.slug && /* @__PURE__ */ jsxs("a", {
						href: `/product/${product.slug}`,
						target: "_blank",
						rel: "noreferrer",
						className: "px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-colors flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsx("svg", {
							className: "w-3.5 h-3.5 text-gray-500",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor",
							strokeWidth: "2",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
							})
						}), /* @__PURE__ */ jsx("span", { children: "View in Store" })]
					}), /* @__PURE__ */ jsxs("button", {
						type: "submit",
						disabled: processing || submitting,
						className: "px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#f15a24] hover:bg-[#d94a1a] shadow-sm shadow-[#f15a24]/30 disabled:opacity-60 transition-all flex items-center gap-2 cursor-pointer",
						children: [(processing || submitting) && /* @__PURE__ */ jsxs("svg", {
							className: "w-4 h-4 animate-spin",
							viewBox: "0 0 24 24",
							fill: "none",
							children: [/* @__PURE__ */ jsx("circle", {
								className: "opacity-25",
								cx: "12",
								cy: "12",
								r: "10",
								stroke: "currentColor",
								strokeWidth: "4"
							}), /* @__PURE__ */ jsx("path", {
								className: "opacity-75",
								fill: "currentColor",
								d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
							})]
						}), /* @__PURE__ */ jsx("span", { children: processing || submitting ? "সংরক্ষণ হচ্ছে..." : isEdit ? "আপডেট করুন (Save)" : "পণ্য প্রকাশ করুন" })]
					})]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-8 space-y-6",
					children: [
						/* @__PURE__ */ jsx(FormCard, {
							title: "Basic Information (মূল তথ্য)",
							subtitle: "পণ্যের নাম, ক্যাটাগরি ও ব্র্যান্ড নির্ধারণ করুন",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
								})
							}),
							children: /* @__PURE__ */ jsxs("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ jsx(Field, {
										label: "Product Name (পণ্যের নাম)",
										required: true,
										error: errors.name,
										children: /* @__PURE__ */ jsx("input", {
											value: data.name,
											onChange: (e) => setData("name", e.target.value),
											className: inputClass,
											required: true,
											placeholder: "যেমন: প্রিমিয়াম ফুল স্লিভ ক্যাজুয়াল শার্ট"
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ jsx(Field, {
											label: "Category (ক্যাটাগরি)",
											required: true,
											error: errors.category_id,
											children: /* @__PURE__ */ jsxs("select", {
												value: data.category_id,
												onChange: (e) => setData("category_id", e.target.value),
												className: inputClass,
												required: true,
												children: [/* @__PURE__ */ jsx("option", {
													value: "",
													children: "ক্যাটাগরি নির্বাচন করুন…"
												}), categories.map((c) => /* @__PURE__ */ jsx("option", {
													value: c.id,
													children: c.name
												}, c.id))]
											})
										}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between mb-1.5",
											children: [/* @__PURE__ */ jsx("label", {
												className: "block text-xs font-bold text-gray-700 uppercase tracking-wider",
												children: "Brand (ব্র্যান্ড)"
											}), /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => setShowBrandModal(true),
												className: "text-[11px] font-bold text-[#f15a24] hover:underline cursor-pointer flex items-center gap-1",
												children: "+ Quick Add Brand"
											})]
										}), /* @__PURE__ */ jsxs("select", {
											value: data.brand_id || "",
											onChange: (e) => {
												const val = e.target.value;
												const b = brandList.find((x) => String(x.id) === String(val));
												setData((prev) => ({
													...prev,
													brand_id: val,
													brand: b ? b.name : prev.brand,
													brand_image_preview: b?.logo_path ? imageUrl(b.logo_path) : prev.brand_image_preview
												}));
											},
											className: inputClass,
											children: [/* @__PURE__ */ jsx("option", {
												value: "",
												children: "ব্র্যান্ড নির্বাচন করুন (অথবা নো-ব্র্যান্ড)…"
											}), brandList.map((b) => /* @__PURE__ */ jsx("option", {
												value: b.id,
												children: b.name
											}, b.id))]
										})] })]
									}),
									selectedBrand && /* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between p-3 rounded-xl bg-orange-50/50 border border-orange-200/70",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3",
											children: [selectedBrand.logo_path ? /* @__PURE__ */ jsx("img", {
												src: imageUrl(selectedBrand.logo_path),
												alt: selectedBrand.name,
												className: "w-9 h-9 object-contain rounded-lg bg-white border border-orange-200 p-1 shrink-0"
											}) : /* @__PURE__ */ jsx("div", {
												className: "w-9 h-9 rounded-lg bg-orange-500 text-white font-bold flex items-center justify-center text-sm",
												children: selectedBrand.name.charAt(0)
											}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
												className: "text-xs font-bold text-gray-900",
												children: selectedBrand.name
											}), /* @__PURE__ */ jsx("p", {
												className: "text-[11px] text-gray-500",
												children: "সংযুক্ত ব্র্যান্ডের লোগো ও নাম স্টোরে প্রদর্শিত হবে"
											})] })]
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => setData((prev) => ({
												...prev,
												brand_id: "",
												brand: ""
											})),
											className: "text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer",
											children: "Clear"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ jsx(Field, {
											label: "SKU (প্রোডাক্ট কোড)",
											error: errors.sku,
											hint: "Stock Keeping Unit",
											children: /* @__PURE__ */ jsx("input", {
												value: data.sku,
												onChange: (e) => setData("sku", e.target.value),
												className: inputClass,
												placeholder: "যেমন: SHT-BLK-01"
											})
										}), /* @__PURE__ */ jsx(Field, {
											label: "Slug (URL)",
											error: errors.slug,
											hint: "খালি রাখলে নাম থেকে তৈরি হবে",
											children: /* @__PURE__ */ jsx("input", {
												value: data.slug,
												onChange: (e) => setData("slug", e.target.value),
												className: inputClass,
												placeholder: "auto-generated-from-name"
											})
										})]
									}),
									/* @__PURE__ */ jsx(Field, {
										label: "Short Highlights / সারসংক্ষেপ",
										error: errors.short_description,
										children: /* @__PURE__ */ jsx(RichTextEditor, {
											value: data.short_description,
											onChange: (val) => setData("short_description", val),
											placeholder: "পণ্যটির বিশেষ বৈশিষ্ট্য ও সংক্ষেপ লিখুন...",
											minHeight: "100px"
										})
									}),
									/* @__PURE__ */ jsx(Field, {
										label: "Full Description / বিস্তারিত বিবরণ",
										error: errors.description,
										children: /* @__PURE__ */ jsx(RichTextEditor, {
											value: data.description,
											onChange: (val) => setData("description", val),
											placeholder: "পণ্যটির সম্পূর্ণ বিবরণ, ব্যবহারের নিয়ম ইত্যাদি...",
											minHeight: "200px"
										})
									})
								]
							})
						}),
						/* @__PURE__ */ jsx(FormCard, {
							title: "Pricing & Variations (মূল্য ও ভ্যারিয়েন্ট স্টক)",
							subtitle: "একক পণ্য অথবা সাইজ ও কালার ভিত্তিক ভ্যারিয়েন্ট নির্বাচন করুন",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M7 7h.01M7 3h5a1.99 1.99 0 011.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 10V5a2 2 0 012-2z"
								})
							}),
							action: /* @__PURE__ */ jsxs("div", {
								className: "inline-flex p-1 bg-gray-100 rounded-xl",
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setProductType("simple"),
									className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${productType === "simple" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"}`,
									children: "Simple (একক)"
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setProductType("variable"),
									className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${productType === "variable" ? "bg-[#f15a24] text-white shadow-xs" : "text-gray-500 hover:text-gray-900"}`,
									children: "Variable (ভ্যারিয়েন্ট)"
								})]
							}),
							children: productType === "simple" ? /* @__PURE__ */ jsxs("div", {
								className: "space-y-4 pt-1",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
									children: [
										/* @__PURE__ */ jsx(Field, {
											label: "Regular Price (৳)",
											required: true,
											error: errors.regular_price,
											hint: "মূল দাম",
											children: /* @__PURE__ */ jsx("input", {
												type: "number",
												min: "0",
												step: "0.01",
												value: data.regular_price,
												onChange: (e) => setData("regular_price", e.target.value),
												onFocus: (e) => e.target.select(),
												className: inputClass,
												required: true,
												placeholder: "0.00"
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Sale Price (৳)",
											error: errors.sale_price,
											hint: "অফার মূল্য (ঐচ্ছিক)",
											children: /* @__PURE__ */ jsx("input", {
												type: "number",
												min: "0",
												step: "0.01",
												value: data.sale_price,
												onChange: (e) => setData("sale_price", e.target.value),
												onFocus: (e) => e.target.select(),
												className: inputClass,
												placeholder: "Optional"
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Stock Qty",
											required: true,
											error: errors.stock_quantity,
											hint: "মজুদ পরিমাণ",
											children: /* @__PURE__ */ jsx("input", {
												type: "number",
												min: "0",
												value: data.stock_quantity,
												onChange: (e) => setData("stock_quantity", e.target.value),
												onFocus: (e) => e.target.select(),
												className: inputClass,
												required: true,
												placeholder: "0"
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Unit (একক)",
											error: errors.unit,
											hint: "যেমন: pcs, kg",
											children: /* @__PURE__ */ jsx("input", {
												value: data.unit,
												onChange: (e) => setData("unit", e.target.value),
												className: inputClass,
												placeholder: "pcs, box, kg"
											})
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 pt-2",
									children: [/* @__PURE__ */ jsx("span", {
										className: "text-xs text-gray-500",
										children: "স্টক অবস্থা:"
									}), parseInt(data.stock_quantity, 10) > 0 ? /* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200",
										children: [
											/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500" }),
											"In Stock (",
											data.stock_quantity,
											" টি উপলব্ধ)"
										]
									}) : /* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200",
										children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500" }), "Out of Stock (স্টক নেই / শূন্য)"]
									})]
								})]
							}) : /* @__PURE__ */ jsxs("div", {
								className: "space-y-6 pt-1",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "p-4 bg-orange-50/40 border border-orange-100 rounded-xl",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-xs font-bold text-gray-900",
												children: "Catalog Base Price (প্রদর্শনীয় প্রারম্ভিক মূল্য)"
											}), /* @__PURE__ */ jsx("span", {
												className: "text-[11px] text-gray-500",
												children: "ক্যাটালগ লিস্টে যে মূল্যে পণ্যটি শুরু হবে"
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
											children: [
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-[11px] font-semibold text-gray-600 mb-1",
													children: "Base Regular (৳)"
												}), /* @__PURE__ */ jsx("input", {
													type: "number",
													min: "0",
													step: "0.01",
													value: data.regular_price,
													onChange: (e) => setData("regular_price", e.target.value),
													onFocus: (e) => e.target.select(),
													className: inputClass,
													placeholder: "0.00"
												})] }),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-[11px] font-semibold text-gray-600 mb-1",
													children: "Base Sale (৳, optional)"
												}), /* @__PURE__ */ jsx("input", {
													type: "number",
													min: "0",
													step: "0.01",
													value: data.sale_price,
													onChange: (e) => setData("sale_price", e.target.value),
													onFocus: (e) => e.target.select(),
													className: inputClass,
													placeholder: "Optional"
												})] }),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-[11px] font-semibold text-gray-600 mb-1",
													children: "Unit (একক)"
												}), /* @__PURE__ */ jsx("input", {
													value: data.unit,
													onChange: (e) => setData("unit", e.target.value),
													className: inputClass,
													placeholder: "pcs, pair"
												})] })
											]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-4",
											children: [
												/* @__PURE__ */ jsxs("span", {
													className: "font-semibold text-slate-700",
													children: ["মোট অপশন: ", /* @__PURE__ */ jsx("strong", { children: variantMetrics.totalOptions })]
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-slate-300",
													children: "|"
												}),
												/* @__PURE__ */ jsxs("span", {
													className: "font-semibold text-emerald-700",
													children: ["স্টকে আছে: ", /* @__PURE__ */ jsx("strong", { children: variantMetrics.inStockCount })]
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-slate-300",
													children: "|"
												}),
												/* @__PURE__ */ jsxs("span", {
													className: "font-semibold text-rose-600",
													children: ["স্টক শেষ: ", /* @__PURE__ */ jsx("strong", { children: variantMetrics.outOfStockCount })]
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs",
											children: [
												"মোট ভ্যারিয়েন্ট স্টক: ",
												variantMetrics.totalStock,
												" pcs"
											]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "border border-gray-200/90 rounded-2xl p-4 sm:p-5 bg-white space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100",
												children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h4", {
													className: "font-bold text-gray-900 text-sm flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500" }), "Color Variations (কালার অপশন)"]
												}), /* @__PURE__ */ jsx("p", {
													className: "text-[11px] text-gray-500 mt-0.5",
													children: "কালার নির্বাচন করুন, স্টক ও আলাদা ছবি যুক্ত করুন।"
												})] }), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => addColor(),
													className: "px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-[#f15a24] text-xs font-bold rounded-xl transition-all cursor-pointer self-start sm:self-auto",
													children: "+ Add Color"
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-[11px] text-gray-400 font-medium",
													children: "Quick Presets:"
												}), COLOR_PRESETS.map((p) => /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => addColor(p.name, p.hex),
													className: "inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 transition-colors cursor-pointer",
													children: [/* @__PURE__ */ jsx("span", {
														className: "w-2.5 h-2.5 rounded-full border border-black/20 shrink-0",
														style: { backgroundColor: p.hex }
													}), p.name]
												}, p.name))]
											}),
											/* @__PURE__ */ jsx("div", {
												className: "space-y-3 pt-1",
												children: colors.map((c, i) => {
													const isOut = Math.max(0, parseInt(c.stock, 10) || 0) === 0;
													return /* @__PURE__ */ jsxs("div", {
														className: "flex flex-wrap sm:flex-nowrap gap-3 items-center p-3 bg-gray-50/70 hover:bg-gray-50 rounded-xl border border-gray-200/80 transition-colors",
														children: [
															/* @__PURE__ */ jsx("div", {
																className: "flex items-center gap-1.5 shrink-0",
																title: "Click to change color swatch",
																children: /* @__PURE__ */ jsx("input", {
																	type: "color",
																	value: c.color_code || "#000000",
																	onChange: (e) => updateColor(i, "color_code", e.target.value),
																	className: "w-8 h-8 p-0 rounded-lg border border-gray-300 cursor-pointer overflow-hidden shrink-0"
																})
															}),
															/* @__PURE__ */ jsx("div", {
																className: "relative shrink-0",
																children: c.image_preview ? /* @__PURE__ */ jsxs("div", {
																	className: "relative group w-8 h-8 rounded-lg overflow-hidden border border-orange-300 bg-white",
																	children: [/* @__PURE__ */ jsx("img", {
																		src: c.image_preview,
																		alt: "Color",
																		className: "w-full h-full object-cover"
																	}), /* @__PURE__ */ jsx("button", {
																		type: "button",
																		onClick: () => removeColorImage(i),
																		className: "absolute inset-0 bg-red-600/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer",
																		title: "Remove",
																		children: /* @__PURE__ */ jsxs("svg", {
																			className: "w-3.5 h-3.5 stroke-current",
																			viewBox: "0 0 24 24",
																			fill: "none",
																			strokeWidth: "2.5",
																			strokeLinecap: "round",
																			strokeLinejoin: "round",
																			children: [/* @__PURE__ */ jsx("line", {
																				x1: "18",
																				y1: "6",
																				x2: "6",
																				y2: "18"
																			}), /* @__PURE__ */ jsx("line", {
																				x1: "6",
																				y1: "6",
																				x2: "18",
																				y2: "18"
																			})]
																		})
																	})]
																}) : /* @__PURE__ */ jsxs("label", {
																	className: "w-8 h-8 rounded-lg border border-dashed border-gray-300 hover:border-[#f15a24] bg-white flex flex-col items-center justify-center cursor-pointer transition-colors",
																	title: "Upload image for this color",
																	children: [/* @__PURE__ */ jsx("svg", {
																		className: "w-3.5 h-3.5 text-gray-400",
																		fill: "none",
																		viewBox: "0 0 24 24",
																		stroke: "currentColor",
																		children: /* @__PURE__ */ jsx("path", {
																			strokeLinecap: "round",
																			strokeLinejoin: "round",
																			strokeWidth: "2",
																			d: "M12 4v16m8-8H4"
																		})
																	}), /* @__PURE__ */ jsx("input", {
																		type: "file",
																		accept: "image/*",
																		className: "hidden",
																		onChange: (e) => handleColorImageChange(i, e.target.files[0])
																	})]
																})
															}),
															/* @__PURE__ */ jsx("div", {
																className: "flex-1 min-w-[120px]",
																children: /* @__PURE__ */ jsx("input", {
																	value: c.value,
																	onChange: (e) => updateColor(i, "value", e.target.value),
																	placeholder: "Color name (e.g. Royal Blue)",
																	className: "w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#f15a24]"
																})
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Regular Price for this color",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-gray-500 shrink-0",
																	children: "Reg: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: c.regular_price,
																	onChange: (e) => updateColor(i, "regular_price", e.target.value),
																	placeholder: data.regular_price || "0",
																	className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Sale / Discount Price (Optional)",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-emerald-600 shrink-0",
																	children: "Sale: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: c.sale_price,
																	onChange: (e) => updateColor(i, "sale_price", e.target.value),
																	placeholder: "Optional",
																	className: "w-full text-xs font-bold text-emerald-700 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none placeholder:text-gray-300 placeholder:font-normal"
																})]
															}),
															Boolean(c.sale_price && c.regular_price && parseFloat(c.sale_price) > 0 && parseFloat(c.sale_price) < parseFloat(c.regular_price)) && /* @__PURE__ */ jsxs("span", {
																className: "text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded shrink-0 hidden md:inline-block",
																title: "Discount percentage",
																children: [
																	"-",
																	Math.round((parseFloat(c.regular_price) - parseFloat(c.sale_price)) / parseFloat(c.regular_price) * 100),
																	"%"
																]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-2 shrink-0",
																children: [/* @__PURE__ */ jsxs("div", {
																	className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-1.5 w-24",
																	title: "Stock quantity for this color",
																	children: [/* @__PURE__ */ jsx("span", {
																		className: "text-[10px] text-gray-400 font-medium",
																		children: "Qty:"
																	}), /* @__PURE__ */ jsx("input", {
																		type: "number",
																		min: "0",
																		value: c.stock,
																		onChange: (e) => updateColor(i, "stock", e.target.value),
																		placeholder: "0",
																		className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																	})]
																}), /* @__PURE__ */ jsx("span", {
																	className: `text-[10px] font-bold px-2 py-1 rounded-md border shrink-0 ${isOut ? "bg-rose-50 text-rose-600 border-rose-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`,
																	children: isOut ? "স্টক শেষ" : "In Stock"
																})]
															}),
															/* @__PURE__ */ jsx("button", {
																type: "button",
																onClick: () => removeColor(i),
																className: "w-8 h-8 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer",
																title: "Remove color",
																children: /* @__PURE__ */ jsx("svg", {
																	className: "w-4 h-4",
																	fill: "none",
																	viewBox: "0 0 24 24",
																	stroke: "currentColor",
																	strokeWidth: "2",
																	children: /* @__PURE__ */ jsx("path", {
																		strokeLinecap: "round",
																		strokeLinejoin: "round",
																		d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
																	})
																})
															})
														]
													}, i);
												})
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "border border-gray-200/90 rounded-2xl p-4 sm:p-5 bg-white space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100",
												children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h4", {
													className: "font-bold text-gray-900 text-sm flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-blue-500" }), "Size Variations (সাইজ অপশন)"]
												}), /* @__PURE__ */ jsx("p", {
													className: "text-[11px] text-gray-500 mt-0.5",
													children: "সাইজ (M, L, XL, 32, 42 ইত্যাদি) যুক্ত করুন এবং মজুদ নির্ধারণ করুন।"
												})] }), /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => addSize(),
													className: "px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl transition-all cursor-pointer self-start sm:self-auto",
													children: "+ Add Size"
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-[11px] text-gray-400 font-medium",
													children: "Quick Presets:"
												}), SIZE_PRESETS.map((sz) => /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => addSize(sz),
													className: "px-2.5 py-1 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 transition-colors cursor-pointer",
													children: sz
												}, sz))]
											}),
											/* @__PURE__ */ jsx("div", {
												className: "space-y-3 pt-1",
												children: sizes.map((s, i) => {
													const isOut = Math.max(0, parseInt(s.stock, 10) || 0) === 0;
													return /* @__PURE__ */ jsxs("div", {
														className: "flex flex-wrap sm:flex-nowrap gap-3 items-center p-3 bg-gray-50/70 hover:bg-gray-50 rounded-xl border border-gray-200/80 transition-colors",
														children: [
															/* @__PURE__ */ jsx("div", {
																className: "relative shrink-0",
																children: s.image_preview ? /* @__PURE__ */ jsxs("div", {
																	className: "relative group w-8 h-8 rounded-lg overflow-hidden border border-blue-300 bg-white",
																	children: [/* @__PURE__ */ jsx("img", {
																		src: s.image_preview,
																		alt: "Size",
																		className: "w-full h-full object-cover"
																	}), /* @__PURE__ */ jsx("button", {
																		type: "button",
																		onClick: () => removeSizeImage(i),
																		className: "absolute inset-0 bg-red-600/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer",
																		title: "Remove",
																		children: /* @__PURE__ */ jsxs("svg", {
																			className: "w-3.5 h-3.5 stroke-current",
																			viewBox: "0 0 24 24",
																			fill: "none",
																			strokeWidth: "2.5",
																			strokeLinecap: "round",
																			strokeLinejoin: "round",
																			children: [/* @__PURE__ */ jsx("line", {
																				x1: "18",
																				y1: "6",
																				x2: "6",
																				y2: "18"
																			}), /* @__PURE__ */ jsx("line", {
																				x1: "6",
																				y1: "6",
																				x2: "18",
																				y2: "18"
																			})]
																		})
																	})]
																}) : /* @__PURE__ */ jsxs("label", {
																	className: "w-8 h-8 rounded-lg border border-dashed border-gray-300 hover:border-blue-400 bg-white flex flex-col items-center justify-center cursor-pointer transition-colors",
																	title: "Upload image for this size",
																	children: [/* @__PURE__ */ jsx("svg", {
																		className: "w-3.5 h-3.5 text-gray-400",
																		fill: "none",
																		viewBox: "0 0 24 24",
																		stroke: "currentColor",
																		children: /* @__PURE__ */ jsx("path", {
																			strokeLinecap: "round",
																			strokeLinejoin: "round",
																			strokeWidth: "2",
																			d: "M12 4v16m8-8H4"
																		})
																	}), /* @__PURE__ */ jsx("input", {
																		type: "file",
																		accept: "image/*",
																		className: "hidden",
																		onChange: (e) => handleSizeImageChange(i, e.target.files[0])
																	})]
																})
															}),
															/* @__PURE__ */ jsx("div", {
																className: "flex-1 min-w-[120px]",
																children: /* @__PURE__ */ jsx("input", {
																	value: s.value,
																	onChange: (e) => updateSize(i, "value", e.target.value),
																	placeholder: "Size (e.g. M, XL, 34)",
																	className: "w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
																})
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Regular Price (৳)",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-gray-400 shrink-0",
																	children: "Reg: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: s.regular_price,
																	onChange: (e) => updateSize(i, "regular_price", e.target.value),
																	placeholder: data.regular_price || "0",
																	className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Sale / Discount Price (Optional)",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-emerald-600 shrink-0",
																	children: "Sale: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: s.sale_price,
																	onChange: (e) => updateSize(i, "sale_price", e.target.value),
																	placeholder: "Optional",
																	className: "w-full text-xs font-bold text-emerald-700 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none placeholder:text-gray-300 placeholder:font-normal"
																})]
															}),
															Boolean(s.sale_price && s.regular_price && parseFloat(s.sale_price) > 0 && parseFloat(s.sale_price) < parseFloat(s.regular_price)) && /* @__PURE__ */ jsxs("span", {
																className: "text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded shrink-0 hidden md:inline-block",
																title: "Discount percentage",
																children: [
																	"-",
																	Math.round((parseFloat(s.regular_price) - parseFloat(s.sale_price)) / parseFloat(s.regular_price) * 100),
																	"%"
																]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-2 shrink-0",
																children: [/* @__PURE__ */ jsxs("div", {
																	className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-1.5 w-24",
																	title: "Stock quantity for this size",
																	children: [/* @__PURE__ */ jsx("span", {
																		className: "text-[10px] text-gray-400 font-medium",
																		children: "Qty:"
																	}), /* @__PURE__ */ jsx("input", {
																		type: "number",
																		min: "0",
																		value: s.stock,
																		onChange: (e) => updateSize(i, "stock", e.target.value),
																		placeholder: "0",
																		className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																	})]
																}), /* @__PURE__ */ jsx("span", {
																	className: `text-[10px] font-bold px-2 py-1 rounded-md border shrink-0 ${isOut ? "bg-rose-50 text-rose-600 border-rose-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`,
																	children: isOut ? "স্টক শেষ" : "In Stock"
																})]
															}),
															/* @__PURE__ */ jsx("button", {
																type: "button",
																onClick: () => removeSize(i),
																className: "w-8 h-8 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer",
																title: "Remove size",
																children: /* @__PURE__ */ jsx("svg", {
																	className: "w-4 h-4",
																	fill: "none",
																	viewBox: "0 0 24 24",
																	stroke: "currentColor",
																	strokeWidth: "2",
																	children: /* @__PURE__ */ jsx("path", {
																		strokeLinecap: "round",
																		strokeLinejoin: "round",
																		d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
																	})
																})
															})
														]
													}, i);
												})
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-4",
										children: [customGroups.map((group, gIdx) => /* @__PURE__ */ jsxs("div", {
											className: "border border-purple-200 rounded-2xl p-4 sm:p-5 bg-white space-y-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-100",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2 flex-1 max-w-sm",
													children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0" }), /* @__PURE__ */ jsx("input", {
														value: group.name,
														onChange: (e) => updateCustomGroupName(gIdx, e.target.value),
														placeholder: "Group Name (e.g. Storage, Pack, Material)",
														className: "w-full bg-purple-50/50 border border-purple-200 rounded-xl px-3 py-1.5 text-xs font-bold text-purple-950 focus:outline-none focus:ring-1 focus:ring-purple-400"
													})]
												}), /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => addCustomOption(gIdx),
														className: "px-3 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-lg transition-colors cursor-pointer",
														children: "+ Add Option"
													}), /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => removeCustomGroup(gIdx),
														className: "text-xs text-rose-500 hover:text-rose-700 font-semibold px-2 py-1 rounded hover:bg-rose-50 transition-colors cursor-pointer",
														children: "Delete Group"
													})]
												})]
											}), /* @__PURE__ */ jsx("div", {
												className: "space-y-3",
												children: group.options.map((opt, optIdx) => {
													const isOut = Math.max(0, parseInt(opt.stock, 10) || 0) === 0;
													return /* @__PURE__ */ jsxs("div", {
														className: "flex flex-wrap sm:flex-nowrap gap-3 items-center p-3 bg-purple-50/30 rounded-xl border border-purple-100",
														children: [
															/* @__PURE__ */ jsx("div", {
																className: "flex-1 min-w-[120px]",
																children: /* @__PURE__ */ jsx("input", {
																	value: opt.value,
																	onChange: (e) => updateCustomOption(gIdx, optIdx, "value", e.target.value),
																	placeholder: "Option Value (e.g. 128GB, Pack of 3)",
																	className: "w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-purple-400"
																})
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-purple-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Regular Price (৳)",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-gray-400 shrink-0",
																	children: "Reg: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: opt.regular_price,
																	onChange: (e) => updateCustomOption(gIdx, optIdx, "regular_price", e.target.value),
																	placeholder: data.regular_price || "0",
																	className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-1 bg-white border border-purple-200 rounded-lg px-2.5 py-1.5 w-28 sm:w-32 shrink-0",
																title: "Sale / Discount Price (Optional)",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "text-[10px] font-bold text-emerald-600 shrink-0",
																	children: "Sale: ৳"
																}), /* @__PURE__ */ jsx("input", {
																	type: "number",
																	min: "0",
																	step: "any",
																	value: opt.sale_price,
																	onChange: (e) => updateCustomOption(gIdx, optIdx, "sale_price", e.target.value),
																	placeholder: "Optional",
																	className: "w-full text-xs font-bold text-emerald-700 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none placeholder:text-gray-300 placeholder:font-normal"
																})]
															}),
															Boolean(opt.sale_price && opt.regular_price && parseFloat(opt.sale_price) > 0 && parseFloat(opt.sale_price) < parseFloat(opt.regular_price)) && /* @__PURE__ */ jsxs("span", {
																className: "text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded shrink-0 hidden md:inline-block",
																title: "Discount percentage",
																children: [
																	"-",
																	Math.round((parseFloat(opt.regular_price) - parseFloat(opt.sale_price)) / parseFloat(opt.regular_price) * 100),
																	"%"
																]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-2 shrink-0",
																children: [/* @__PURE__ */ jsxs("div", {
																	className: "flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-1.5 w-24",
																	title: "Stock quantity",
																	children: [/* @__PURE__ */ jsx("span", {
																		className: "text-[10px] text-gray-400 font-medium",
																		children: "Qty:"
																	}), /* @__PURE__ */ jsx("input", {
																		type: "number",
																		min: "0",
																		value: opt.stock,
																		onChange: (e) => updateCustomOption(gIdx, optIdx, "stock", e.target.value),
																		placeholder: "0",
																		className: "w-full text-xs font-bold text-gray-900 bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
																	})]
																}), /* @__PURE__ */ jsx("span", {
																	className: `text-[10px] font-bold px-2 py-1 rounded-md border shrink-0 ${isOut ? "bg-rose-50 text-rose-600 border-rose-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`,
																	children: isOut ? "স্টক শেষ" : "In Stock"
																})]
															}),
															/* @__PURE__ */ jsx("button", {
																type: "button",
																onClick: () => removeCustomOption(gIdx, optIdx),
																className: "w-8 h-8 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer",
																children: /* @__PURE__ */ jsx("svg", {
																	className: "w-4 h-4",
																	fill: "none",
																	viewBox: "0 0 24 24",
																	stroke: "currentColor",
																	strokeWidth: "2",
																	children: /* @__PURE__ */ jsx("path", {
																		strokeLinecap: "round",
																		strokeLinejoin: "round",
																		d: "M6 18L18 6M6 6l12 12"
																	})
																})
															})
														]
													}, optIdx);
												})
											})]
										}, gIdx)), /* @__PURE__ */ jsxs("button", {
											type: "button",
											onClick: addCustomGroup,
											className: "w-full py-3.5 border-2 border-dashed border-gray-200 hover:border-[#f15a24] text-gray-600 hover:text-[#f15a24] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer bg-gray-50/50 hover:bg-orange-50/30",
											children: [/* @__PURE__ */ jsx("svg", {
												className: "w-4 h-4",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M12 4v16m8-8H4"
												})
											}), /* @__PURE__ */ jsx("span", { children: "+ Add Custom Variant Type (যেমন: Storage, Edition, Pack, Material)" })]
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ jsxs(FormCard, {
							title: "Product Media Gallery (পণ্যের ছবি)",
							subtitle: "উচ্চমানের ছবি আপলোড করুন। প্রথম ছবিটি কভার/প্রাইমারি হিসেবে প্রদর্শিত হবে।",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
								})
							}),
							children: [
								(product.images || []).length > 0 && /* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3 mb-4",
									children: product.images.map((img) => /* @__PURE__ */ jsxs("div", {
										className: "relative group rounded-xl overflow-hidden border border-gray-200 aspect-square bg-gray-50",
										children: [
											/* @__PURE__ */ jsx("img", {
												src: imageUrl(img.path, product.name),
												alt: "",
												className: "w-full h-full object-cover"
											}),
											img.is_primary && /* @__PURE__ */ jsx("span", {
												className: "absolute top-1.5 left-1.5 bg-[#f15a24] text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-xs",
												children: "Primary"
											}),
											/* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => handleDeleteImage(img.id),
												className: "absolute top-1.5 right-1.5 h-6 w-6 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer shadow-xs",
												title: "Delete image",
												children: /* @__PURE__ */ jsxs("svg", {
													className: "w-3 h-3 stroke-current",
													viewBox: "0 0 24 24",
													fill: "none",
													strokeWidth: "2.5",
													strokeLinecap: "round",
													strokeLinejoin: "round",
													children: [/* @__PURE__ */ jsx("line", {
														x1: "18",
														y1: "6",
														x2: "6",
														y2: "18"
													}), /* @__PURE__ */ jsx("line", {
														x1: "6",
														y1: "6",
														x2: "18",
														y2: "18"
													})]
												})
											})
										]
									}, img.id))
								}),
								/* @__PURE__ */ jsxs("label", {
									className: "flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 hover:border-[#f15a24] rounded-2xl cursor-pointer transition-colors bg-gray-50/50 hover:bg-orange-50/20 group",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "w-10 h-10 rounded-full bg-orange-50 text-[#f15a24] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform",
											children: /* @__PURE__ */ jsx("svg", {
												className: "w-5 h-5",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
												})
											})
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-sm font-bold text-gray-700",
											children: "Click to upload product gallery images"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-xs text-gray-400 mt-0.5",
											children: "PNG, JPG, WebP up to 5MB (multiple files allowed)"
										}),
										/* @__PURE__ */ jsx("input", {
											type: "file",
											multiple: true,
											accept: "image/*",
											className: "hidden",
											onChange: (e) => setData("images", e.target.files)
										})
									]
								}),
								data.images && data.images.length > 0 && /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap gap-2 mt-3",
									children: Array.from(data.images).map((file, i) => /* @__PURE__ */ jsxs("div", {
										className: "text-xs font-semibold bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg border border-orange-200 flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5",
											fill: "none",
											viewBox: "0 0 24 24",
											stroke: "currentColor",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												strokeWidth: "2",
												d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
											})
										}), /* @__PURE__ */ jsx("span", {
											className: "truncate max-w-[140px]",
											children: file.name
										})]
									}, i))
								})
							]
						}),
						/* @__PURE__ */ jsx(FormCard, {
							title: "Specifications (টেকনিক্যাল স্পেসিফিকেশন)",
							subtitle: "যেমন: Material, Warranty, Weight, Dimensions ইত্যাদি তথ্য যুক্ত করুন",
							icon: /* @__PURE__ */ jsx("svg", {
								className: "w-4 h-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
								})
							}),
							children: /* @__PURE__ */ jsxs("div", {
								className: "space-y-3",
								children: [specs.map((s, i) => /* @__PURE__ */ jsxs("div", {
									className: "flex gap-2.5 items-center",
									children: [
										/* @__PURE__ */ jsx("input", {
											value: s.label,
											onChange: (e) => updateSpec(i, "label", e.target.value),
											placeholder: "Label (e.g. Material, Warranty)",
											className: "flex-1 bg-white border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#f15a24]"
										}),
										/* @__PURE__ */ jsx("input", {
											value: s.value,
											onChange: (e) => updateSpec(i, "value", e.target.value),
											placeholder: "Value (e.g. 100% Cotton, 1 Year)",
											className: "flex-1 bg-white border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#f15a24]"
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => removeSpec(i),
											className: "h-9 w-9 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer",
											title: "Delete specification row",
											children: /* @__PURE__ */ jsx("svg", {
												className: "w-4 h-4",
												fill: "none",
												viewBox: "0 0 24 24",
												stroke: "currentColor",
												strokeWidth: "2",
												children: /* @__PURE__ */ jsx("path", {
													strokeLinecap: "round",
													strokeLinejoin: "round",
													d: "M6 18L18 6M6 6l12 12"
												})
											})
										})
									]
								}, i)), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: addSpec,
									className: "text-xs text-[#f15a24] hover:underline font-bold flex items-center gap-1.5 cursor-pointer pt-1",
									children: "+ Add Specification Row"
								})]
							})
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-4 space-y-6",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-xs border border-gray-200/80 p-5 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("h3", {
									className: "font-bold text-gray-900 text-sm pb-3 border-b border-gray-100 flex items-center justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Publishing & Status" }), /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-gray-400 font-normal",
										children: "স্ট্যাটাস"
									})]
								}),
								/* @__PURE__ */ jsxs("label", {
									className: "flex items-center justify-between p-3.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer hover:bg-gray-100/70 transition-colors",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "text-xs font-bold text-gray-900 block",
										children: "Published on Store"
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-gray-500 block mt-0.5",
										children: "টিক দিলে পণ্যটি স্টোরে লাইভ থাকবে"
									})] }), /* @__PURE__ */ jsx("input", {
										type: "checkbox",
										checked: !!data.is_published,
										onChange: (e) => setData("is_published", e.target.checked),
										className: "h-4 w-4 accent-[#f15a24] rounded cursor-pointer"
									})]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: processing || submitting,
									className: "w-full py-3 bg-[#f15a24] hover:bg-[#d94a1a] disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-colors cursor-pointer shadow-sm shadow-[#f15a24]/30",
									children: processing || submitting ? "Saving Product..." : isEdit ? "Save Changes" : "Publish Product"
								}),
								isEdit && /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => {
										if (confirm(`Are you sure you want to delete "${product.name}"?`)) router.delete(`/admin/products/${product.id}`);
									},
									className: "w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold rounded-xl transition-colors cursor-pointer",
									children: "Delete Product"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-xs border border-gray-200/80 p-5 space-y-3.5",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-gray-900 text-sm pb-3 border-b border-gray-100 flex items-center justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "Product Badge (লেবেল)" }), /* @__PURE__ */ jsx("span", {
									className: "text-[11px] text-gray-400 font-normal",
									children: "একটি লেবেল"
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "space-y-2",
								children: [
									{
										key: "none",
										title: "Standard (কোনো লেবেল নেই)",
										desc: "No promotional badge",
										active: !data.is_best_seller && !data.is_new_arrival && !data.is_featured && !data.is_flash_sale,
										colorClass: "border-gray-300 bg-gray-50 text-gray-800",
										icon: /* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-gray-400" })
									},
									{
										key: "is_best_seller",
										title: "Best Seller (বেস্ট সেলার)",
										desc: "Shows on /best-selling page",
										active: !!data.is_best_seller,
										colorClass: "border-amber-400 bg-amber-50/80 text-amber-900 ring-1 ring-amber-400",
										icon: /* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-amber-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "currentColor",
											children: /* @__PURE__ */ jsx("path", { d: "M12 2c.5 2.5 2 4.5 4 6 2.5 2 3 5 2 8a7 7 0 1 1-13.8-3.5C4.5 11 6 8.5 7.5 7c.5 1.5 1.5 2.5 2.5 3 0-2.5 1-5.5 2-8z" })
										})
									},
									{
										key: "is_flash_sale",
										title: "Hot Offer / Flash Sale (হট অফার)",
										desc: "Shows in flash sale lists",
										active: !!data.is_flash_sale,
										colorClass: "border-rose-400 bg-rose-50/80 text-rose-900 ring-1 ring-rose-400",
										icon: /* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-rose-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "currentColor",
											children: /* @__PURE__ */ jsx("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
										})
									},
									{
										key: "is_new_arrival",
										title: "New Arrival (নতুন আগমন)",
										desc: "Shows on /new-arrivals page",
										active: !!data.is_new_arrival,
										colorClass: "border-blue-400 bg-blue-50/80 text-blue-900 ring-1 ring-blue-400",
										icon: /* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-blue-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											children: /* @__PURE__ */ jsx("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" })
										})
									},
									{
										key: "is_featured",
										title: "Featured (ফিচার্ড)",
										desc: "Featured on homepage",
										active: !!data.is_featured,
										colorClass: "border-purple-400 bg-purple-50/80 text-purple-900 ring-1 ring-purple-400",
										icon: /* @__PURE__ */ jsx("svg", {
											className: "w-3.5 h-3.5 text-purple-600 shrink-0",
											viewBox: "0 0 24 24",
											fill: "currentColor",
											children: /* @__PURE__ */ jsx("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
										})
									}
								].map(({ key, title, desc, active, colorClass, icon }) => /* @__PURE__ */ jsxs("label", {
									onClick: () => {
										setData((prev) => ({
											...prev,
											is_best_seller: key === "is_best_seller",
											is_new_arrival: key === "is_new_arrival",
											is_featured: key === "is_featured",
											is_flash_sale: key === "is_flash_sale"
										}));
									},
									className: `flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${active ? colorClass : "border-gray-200 bg-white hover:bg-gray-50"}`,
									children: [/* @__PURE__ */ jsx("input", {
										type: "radio",
										name: "product_badge",
										checked: active,
										onChange: () => {},
										className: "mt-0.5 h-3.5 w-3.5 accent-[#f15a24]"
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-1.5",
											children: [icon, /* @__PURE__ */ jsx("span", {
												className: "text-xs font-bold text-gray-900 truncate",
												children: title
											})]
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[11px] text-gray-500 block mt-0.5",
											children: desc
										})]
									})]
								}, key))
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-xs border border-gray-200/80 p-5",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "font-bold text-gray-900 text-sm pb-3 border-b border-gray-100 flex items-center justify-between",
								children: [/* @__PURE__ */ jsx("span", { children: "Shipping & Delivery" }), /* @__PURE__ */ jsx("span", {
									className: "text-[11px] text-gray-400 font-normal",
									children: "ডেলিভারি"
								})]
							}), /* @__PURE__ */ jsxs("label", {
								className: "flex items-start gap-3 p-3.5 mt-3 rounded-xl bg-emerald-50/70 border border-emerald-200 cursor-pointer hover:bg-emerald-50 transition-colors",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: !!data.is_free_shipping,
									onChange: (e) => setData("is_free_shipping", e.target.checked),
									className: "h-4 w-4 accent-emerald-600 rounded mt-0.5"
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-bold text-emerald-950 block",
									children: "Free Home Delivery (ফ্রি ডেলিভারি)"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-[11px] text-emerald-700 block mt-0.5 leading-relaxed",
									children: "টিক দিলে এই পণ্যে কোনো ডেলিভারি চার্জ যোগ হবে না।"
								})] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-2xl shadow-xs border border-gray-200/80 p-5 space-y-3",
							children: [
								/* @__PURE__ */ jsxs("h3", {
									className: "font-bold text-gray-900 text-sm pb-2 border-b border-gray-100 flex items-center justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "SEO Settings" }), /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-gray-400 font-normal",
										children: "সার্চ ইঞ্জিন অপটিমাইজেশন"
									})]
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Meta Title",
									error: errors.meta_title,
									children: /* @__PURE__ */ jsx("input", {
										value: data.meta_title,
										onChange: (e) => setData("meta_title", e.target.value),
										className: inputClass,
										placeholder: "Custom SEO Title"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Meta Description",
									error: errors.meta_description,
									children: /* @__PURE__ */ jsx("textarea", {
										rows: 2,
										value: data.meta_description,
										onChange: (e) => setData("meta_description", e.target.value),
										className: inputClass,
										placeholder: "Short SEO description for search engines"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: "Meta Keywords",
									error: errors.meta_keywords,
									children: /* @__PURE__ */ jsx("input", {
										value: data.meta_keywords,
										onChange: (e) => setData("meta_keywords", e.target.value),
										className: inputClass,
										placeholder: "shoes, sneaker, stylish shoes"
									})
								})
							]
						})
					]
				})]
			})]
		}), showBrandModal && /* @__PURE__ */ jsx("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 animate-scale-up",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between mb-4 pb-3 border-b border-gray-100",
						children: [/* @__PURE__ */ jsxs("h3", {
							className: "font-bold text-gray-900 text-base flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-[#f15a24]" }), "+ Quick Add New Brand"]
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setShowBrandModal(false),
							className: "w-7 h-7 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ jsxs("svg", {
								className: "w-4 h-4 stroke-current",
								viewBox: "0 0 24 24",
								fill: "none",
								strokeWidth: "2",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								children: [/* @__PURE__ */ jsx("line", {
									x1: "18",
									y1: "6",
									x2: "6",
									y2: "18"
								}), /* @__PURE__ */ jsx("line", {
									x1: "6",
									y1: "6",
									x2: "18",
									y2: "18"
								})]
							})
						})]
					}),
					brandError && /* @__PURE__ */ jsx("div", {
						className: "p-3 mb-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold",
						children: brandError
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: handleCreateBrand,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-bold text-gray-700 mb-1",
								children: "Brand Name *"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								required: true,
								value: newBrandName,
								onChange: (e) => setNewBrandName(e.target.value),
								placeholder: "e.g. Adidas, Apex, Walton",
								className: inputClass
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-bold text-gray-700 mb-1",
								children: "Brand Logo (Optional)"
							}), /* @__PURE__ */ jsx("div", {
								className: "flex items-center gap-3",
								children: newBrandPreview ? /* @__PURE__ */ jsxs("div", {
									className: "relative w-12 h-12 rounded-lg border border-gray-200 overflow-hidden shrink-0 bg-white p-1",
									children: [/* @__PURE__ */ jsx("img", {
										src: newBrandPreview,
										alt: "Logo",
										className: "w-full h-full object-contain"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => {
											setNewBrandFile(null);
											setNewBrandPreview("");
										},
										className: "absolute inset-0 bg-red-600/80 text-white flex items-center justify-center transition-opacity cursor-pointer",
										title: "Remove logo",
										children: /* @__PURE__ */ jsxs("svg", {
											className: "w-3.5 h-3.5 stroke-current",
											viewBox: "0 0 24 24",
											fill: "none",
											strokeWidth: "2.5",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											children: [/* @__PURE__ */ jsx("line", {
												x1: "18",
												y1: "6",
												x2: "6",
												y2: "18"
											}), /* @__PURE__ */ jsx("line", {
												x1: "6",
												y1: "6",
												x2: "18",
												y2: "18"
											})]
										})
									})]
								}) : /* @__PURE__ */ jsxs("label", {
									className: "h-10 px-3.5 rounded-xl border border-dashed border-gray-300 hover:border-[#f15a24] bg-gray-50 flex items-center justify-center text-xs font-semibold text-gray-600 cursor-pointer transition-colors",
									children: [/* @__PURE__ */ jsx("span", { children: "Upload Logo" }), /* @__PURE__ */ jsx("input", {
										type: "file",
										accept: "image/*",
										className: "hidden",
										onChange: (e) => {
											const file = e.target.files?.[0];
											if (file) {
												setNewBrandFile(file);
												setNewBrandPreview(URL.createObjectURL(file));
											}
										}
									})]
								})
							})] }),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-end gap-2.5 pt-2",
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setShowBrandModal(false),
									className: "px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: savingBrand,
									className: "px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#f15a24] hover:bg-[#d94a1a] shadow-xs disabled:opacity-60 transition-colors cursor-pointer",
									children: savingBrand ? "Saving…" : "Create & Select Brand"
								})]
							})
						]
					})
				]
			})
		})]
	})] });
}
//#endregion
export { ProductForm as default };
