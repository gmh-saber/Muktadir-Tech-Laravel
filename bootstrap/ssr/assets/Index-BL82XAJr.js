import { n as fileToBase64 } from "./utils-B7t-WX31.js";
import { t as AdminLayout } from "./AdminLayout-DU7ImYMe.js";
import { Head, router } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/Pages/Admin/Media/Index.jsx
function ImageCard({ image, selected, onSelect, onDelete }) {
	const src = image.path?.startsWith("http") ? image.path : `/${image.path}`;
	const [copied, setCopied] = useState(false);
	const handleCopy = (e) => {
		e.stopPropagation();
		const fullUrl = src.startsWith("http") ? src : window.location.origin + src;
		try {
			if (navigator?.clipboard?.writeText) navigator.clipboard.writeText(fullUrl).catch(() => {
				const ta = document.createElement("textarea");
				ta.value = fullUrl;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand("copy");
				document.body.removeChild(ta);
			});
			else {
				const ta = document.createElement("textarea");
				ta.value = fullUrl;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand("copy");
				document.body.removeChild(ta);
			}
		} catch (err) {}
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: `group relative rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${selected ? "border-orange-400 ring-2 ring-orange-200" : "border-transparent hover:border-gray-200"}`,
		onClick: () => onSelect(image.id),
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "aspect-square bg-gray-50",
				children: /* @__PURE__ */ jsx("img", {
					src,
					alt: image.alt || "Product image",
					className: "w-full h-full object-cover",
					loading: "lazy"
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
				children: /* @__PURE__ */ jsxs("div", {
					className: "absolute bottom-0 left-0 right-0 p-3",
					children: [image.product && /* @__PURE__ */ jsx("p", {
						className: "text-white text-xs font-medium truncate",
						children: image.product.name
					}), /* @__PURE__ */ jsx("p", {
						className: "text-white/60 text-[10px]",
						children: image.created_at
					})]
				})
			}),
			image.is_primary && /* @__PURE__ */ jsx("div", {
				className: "absolute top-2 left-2",
				children: /* @__PURE__ */ jsx("span", {
					className: "bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md",
					children: "PRIMARY"
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: `absolute top-2 right-2 transition-opacity ${selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`,
				children: /* @__PURE__ */ jsx("div", {
					className: `h-5 w-5 rounded-full border-2 flex items-center justify-center ${selected ? "bg-orange-500 border-orange-500" : "bg-white border-gray-300"}`,
					children: selected && /* @__PURE__ */ jsx("svg", {
						width: "10",
						height: "10",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "white",
						strokeWidth: "3",
						children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17l-5-5" })
					})
				})
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: handleCopy,
				className: `absolute bottom-2 left-2 h-7 rounded-full flex items-center justify-center transition-all shadow-lg text-xs font-semibold ${copied ? "bg-emerald-600 text-white opacity-100 px-2.5 gap-1" : "bg-white hover:bg-gray-100 text-gray-700 opacity-0 group-hover:opacity-100 w-7"}`,
				title: copied ? "Copied to clipboard!" : "Copy URL",
				children: copied ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("svg", {
					width: "12",
					height: "12",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "3",
					children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17l-5-5" })
				}), /* @__PURE__ */ jsx("span", {
					className: "text-[10px]",
					children: "Copied"
				})] }) : /* @__PURE__ */ jsxs("svg", {
					width: "12",
					height: "12",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.5",
					children: [/* @__PURE__ */ jsx("rect", {
						x: "9",
						y: "9",
						width: "13",
						height: "13",
						rx: "2",
						ry: "2"
					}), /* @__PURE__ */ jsx("path", { d: "M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" })]
				})
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: (e) => {
					e.stopPropagation();
					onDelete(image);
				},
				className: "absolute bottom-2 right-2 h-7 w-7 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg",
				title: "Delete",
				children: /* @__PURE__ */ jsx("svg", {
					width: "11",
					height: "11",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.5",
					children: /* @__PURE__ */ jsx("path", { d: "M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" })
				})
			})
		]
	});
}
function MediaIndex({ images, q, total }) {
	const [search, setSearch] = useState(q || "");
	const [selected, setSelected] = useState([]);
	const handleSearch = (e) => {
		e.preventDefault();
		router.get("/admin/media", { q: search }, { preserveState: true });
	};
	const handleUpload = async (e) => {
		const file = e.target.files[0];
		if (!file) return;
		if (file.size > 8388608) {
			alert("File is too large. Max limit is 8MB.");
			e.target.value = null;
			return;
		}
		try {
			const b64 = await fileToBase64(file);
			const data = new FormData();
			data.append("image_b64", b64);
			data.append("image_name", file.name || "media.jpg");
			router.post("/admin/media", data, {
				preserveScroll: true,
				forceFormData: true,
				onSuccess: () => {
					e.target.value = null;
				},
				onError: (errors) => {
					alert(errors.image || errors.file || "Failed to upload image.");
					e.target.value = null;
				}
			});
		} catch (err) {
			console.error(err);
			alert("Failed to process image file.");
			e.target.value = null;
		}
	};
	const toggleSelect = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const selectAll = () => setSelected(images.data?.map((i) => i.id) || []);
	const clearSelect = () => setSelected([]);
	const handleDelete = (image) => {
		window.showConfirm("Delete this image? This cannot be undone.", () => {
			router.delete(`/admin/media/${image.id}`);
		});
	};
	const handleBulkDelete = () => {
		if (selected.length === 0) return;
		window.showConfirm(`Delete ${selected.length} image(s)?`, () => {
			selected.forEach((id) => router.delete(`/admin/media/${id}`, { preserveScroll: true }));
			setSelected([]);
		});
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Head, { title: "Media Manager" }), /* @__PURE__ */ jsx(AdminLayout, {
		title: "",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-xl font-bold text-gray-900",
						children: "Media Manager"
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-sm text-gray-400 mt-0.5",
						children: [total?.toLocaleString() || 0, " images in your library"]
					})] }), /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("label", {
						className: "cursor-pointer px-4 py-2 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-xl transition-colors flex items-center gap-1.5 shadow-sm shadow-orange-200",
						children: [
							/* @__PURE__ */ jsx("svg", {
								width: "14",
								height: "14",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ jsx("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" })
							}),
							"Upload Image (Max 5MB)",
							/* @__PURE__ */ jsx("input", {
								type: "file",
								className: "hidden",
								accept: "image/*",
								onChange: handleUpload
							})
						]
					}) })]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ jsxs("form", {
						onSubmit: handleSearch,
						className: "flex items-center gap-2 flex-1 min-w-[240px]",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ jsxs("svg", {
								className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
								width: "14",
								height: "14",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: [/* @__PURE__ */ jsx("circle", {
									cx: "11",
									cy: "11",
									r: "8"
								}), /* @__PURE__ */ jsx("path", { d: "M21 21l-4.35-4.35" })]
							}), /* @__PURE__ */ jsx("input", {
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search by product name or alt text…",
								className: "w-full border border-gray-200 rounded-xl pl-9 pr-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
							})]
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors",
							children: "Search"
						})]
					}), selected.length > 0 ? /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "text-sm font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-xl",
								children: [selected.length, " selected"]
							}),
							/* @__PURE__ */ jsxs("button", {
								onClick: handleBulkDelete,
								className: "px-3.5 py-2 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx("svg", {
									width: "13",
									height: "13",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: /* @__PURE__ */ jsx("path", { d: "M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" })
								}), "Delete selected"]
							}),
							/* @__PURE__ */ jsx("button", {
								onClick: clearSelect,
								className: "px-3.5 py-2 text-sm text-gray-500 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors",
								children: "Clear"
							})
						]
					}) : /* @__PURE__ */ jsx("button", {
						onClick: selectAll,
						className: "px-3.5 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors",
						children: "Select all"
					})]
				}),
				(images.data || []).length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-2xl border border-gray-100 shadow-sm py-24 flex flex-col items-center gap-4 text-gray-400",
					children: [
						/* @__PURE__ */ jsxs("svg", {
							width: "48",
							height: "48",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1",
							className: "opacity-30",
							children: [
								/* @__PURE__ */ jsx("rect", {
									x: "3",
									y: "3",
									width: "18",
									height: "18",
									rx: "2"
								}),
								/* @__PURE__ */ jsx("circle", {
									cx: "8.5",
									cy: "8.5",
									r: "1.5"
								}),
								/* @__PURE__ */ jsx("path", { d: "M21 15l-5-5L5 21" })
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm font-medium",
							children: "No images found in your library"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs",
							children: "Images will appear here after products are created with images"
						})
					]
				}) : /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3",
					children: (images.data || []).map((image) => /* @__PURE__ */ jsx(ImageCard, {
						image,
						selected: selected.includes(image.id),
						onSelect: toggleSelect,
						onDelete: handleDelete
					}, image.id))
				}),
				images.links && images.links.length > 3 && /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-1.5 items-center justify-center pt-2",
					children: images.links.map((link, i) => link.url ? /* @__PURE__ */ jsx("button", {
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
	})] });
}
//#endregion
export { MediaIndex as default };
