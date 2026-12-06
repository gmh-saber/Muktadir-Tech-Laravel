import { i as isCdnCorsImage, r as imageUrl } from "./utils-B7t-WX31.js";
import { t as StorefrontLayout } from "./StorefrontLayout-CHqsUSf7.js";
import { t as ProductCard } from "./ProductCard-4A66QWB9.js";
import { Link } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
//#region resources/js/Pages/Storefront/Home.jsx
function RenderFeatureIcon({ icon, sizeClass = "h-5 w-5" }) {
	if (!icon) return /* @__PURE__ */ jsx("svg", {
		className: sizeClass,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: "M13 10V3L4 14h7v7l9-11h-7z"
		})
	});
	const str = icon.trim();
	if (str.startsWith("<svg")) return /* @__PURE__ */ jsx("div", {
		className: `${sizeClass} flex items-center justify-center [&>svg]:w-full [&>svg]:h-full`,
		dangerouslySetInnerHTML: { __html: str }
	});
	return /* @__PURE__ */ jsx("svg", {
		className: sizeClass,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ jsx("path", {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			d: str
		})
	});
}
function HomePage({ heroBanners = [], heroSideBanner = null, middleBanners = [], features, featuredCategories, coupons, flashProducts, trending, bestSellers, newArrivals, app }) {
	const ctaDefault = app?.settings?.default_cta_text || "Shop now";
	const viewMore = app?.settings?.home_view_more_label || "View all";
	const catSliderRef = useRef(null);
	const [activeSlide, setActiveSlide] = useState(0);
	const [isSliderHovered, setIsSliderHovered] = useState(false);
	const touchStartX = useRef(0);
	const touchEndX = useRef(0);
	const nextSlide = () => {
		if (!heroBanners?.length) return;
		setActiveSlide((prev) => (prev + 1) % heroBanners.length);
	};
	const prevSlide = () => {
		if (!heroBanners?.length) return;
		setActiveSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
	};
	const scrollToSlide = (index) => {
		setActiveSlide(index);
	};
	const handleTouchStart = (e) => {
		if (e.touches && e.touches.length > 0) {
			touchStartX.current = e.touches[0].clientX;
			touchEndX.current = 0;
		}
	};
	const handleTouchMove = (e) => {
		if (e.touches && e.touches.length > 0) touchEndX.current = e.touches[0].clientX;
	};
	const handleTouchEnd = () => {
		if (!touchStartX.current || !touchEndX.current) return;
		const diff = touchStartX.current - touchEndX.current;
		if (diff > 40) nextSlide();
		else if (diff < -40) prevSlide();
		touchStartX.current = 0;
		touchEndX.current = 0;
	};
	useEffect(() => {
		if (!heroBanners || heroBanners.length <= 1 || isSliderHovered) return;
		const heroInterval = setInterval(() => {
			setActiveSlide((prev) => (prev + 1) % heroBanners.length);
		}, 4500);
		return () => clearInterval(heroInterval);
	}, [heroBanners, isSliderHovered]);
	useEffect(() => {
		const catInterval = setInterval(() => {
			if (catSliderRef.current && featuredCategories?.length > 0) {
				const { scrollLeft, scrollWidth, clientWidth } = catSliderRef.current;
				if (scrollLeft + clientWidth >= scrollWidth - 10) catSliderRef.current.scrollTo({
					left: 0,
					behavior: "smooth"
				});
				else catSliderRef.current.scrollBy({
					left: 200,
					behavior: "smooth"
				});
			}
		}, 3e3);
		return () => clearInterval(catInterval);
	}, [featuredCategories]);
	return /* @__PURE__ */ jsxs(StorefrontLayout, { children: [
		heroBanners?.length > 0 && /* @__PURE__ */ jsxs("h1", {
			className: "sr-only",
			children: [app?.name || "Projoss", " — Online Shopping Marketplace"]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-6 min-w-0",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-4 items-stretch",
				children: [/* @__PURE__ */ jsxs("div", {
					className: `grid grid-cols-1 ${heroSideBanner ? "lg:grid-cols-[2.5fr_1fr]" : ""} gap-3.5 sm:gap-4 w-full items-stretch`,
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[2/1] lg:aspect-auto lg:h-[420px] bg-gray-100 group shadow-2xs select-none",
						onMouseEnter: () => setIsSliderHovered(true),
						onMouseLeave: () => setIsSliderHovered(false),
						onTouchStart: handleTouchStart,
						onTouchMove: handleTouchMove,
						onTouchEnd: handleTouchEnd,
						children: [/* @__PURE__ */ jsx("div", {
							className: "flex w-full h-full transition-transform duration-500 ease-out",
							style: { transform: `translateX(-${activeSlide * 100}%)` },
							children: heroBanners?.length > 0 ? heroBanners.map((banner, index) => {
								const isFirstSlide = index === 0;
								const slideSrc = banner.image ? imageUrl(banner.image, banner.title || "Banner", { size: 1200 }) : null;
								const slideMobileW = banner.mobile_image_width || 640;
								const slideMobileSrc = banner.mobile_image ? imageUrl(banner.mobile_image, banner.title || "Banner", { size: slideMobileW }) : null;
								const slideCors = slideSrc ? isCdnCorsImage(slideSrc) : false;
								return /* @__PURE__ */ jsx("div", {
									className: "w-full shrink-0 h-full relative",
									children: /* @__PURE__ */ jsxs("a", {
										href: banner.link_url || "/shop",
										className: "block w-full h-full relative",
										title: banner.title || "Banner",
										children: [slideSrc ? /* @__PURE__ */ jsx("img", {
											src: slideSrc,
											srcSet: slideMobileSrc ? `${slideMobileSrc} ${slideMobileW}w, ${slideSrc} 1000w` : void 0,
											sizes: slideMobileSrc ? "(max-width: 640px) calc(100vw - 24px), 860px" : void 0,
											width: "1000",
											height: "400",
											loading: isFirstSlide ? "eager" : "lazy",
											fetchPriority: isFirstSlide ? "high" : "low",
											decoding: "async",
											crossOrigin: slideCors ? "anonymous" : void 0,
											referrerPolicy: slideCors ? "no-referrer" : void 0,
											className: "w-full h-full object-cover object-center pointer-events-none select-none",
											alt: banner.title || `Featured banner ${index + 1}`
										}) : /* @__PURE__ */ jsx("div", {
											className: "w-full h-full bg-gradient-to-r from-[#f15a24] to-[#f37c4f] flex items-center justify-center p-6 text-white text-center",
											children: /* @__PURE__ */ jsx("h2", {
												className: "text-2xl font-bold",
												children: banner.title || app?.name
											})
										}), banner.badge && /* @__PURE__ */ jsx("span", {
											style: { backgroundColor: "var(--brand-primary-contrast, #9f490e)" },
											className: "absolute top-3.5 left-3.5 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md",
											children: banner.badge
										})]
									})
								}, banner.id || index);
							}) : /* @__PURE__ */ jsx("div", {
								className: "w-full h-full flex items-center justify-center p-8 sm:p-12 text-center bg-gray-100 text-gray-500 shrink-0",
								children: /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("h1", {
										className: "text-2xl sm:text-4xl font-extrabold mb-3 text-gray-800",
										children: ["Welcome to ", app?.name || "Projoss"]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mb-5 text-xs sm:text-sm text-gray-500 max-w-md mx-auto",
										children: "Discover authentic items with nationwide fast cash-on-delivery delivery."
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/shop",
										className: "inline-block bg-[#f15a24] text-white px-7 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-sm hover:bg-[#d84815] transition-all",
										children: ctaDefault
									})
								] })
							})
						}), heroBanners?.length > 1 && /* @__PURE__ */ jsxs(Fragment, { children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: prevSlide,
								className: "absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white shadow-md flex items-center justify-center rounded-full text-[#f15a24] opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 cursor-pointer",
								"aria-label": "Previous slide",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-4 h-4 md:w-5 md:h-5",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.5",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M15 19l-7-7 7-7"
									})
								})
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: nextSlide,
								className: "absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white shadow-md flex items-center justify-center rounded-full text-[#f15a24] opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 cursor-pointer",
								"aria-label": "Next slide",
								children: /* @__PURE__ */ jsx("svg", {
									className: "w-4 h-4 md:w-5 md:h-5",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.5",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ jsx("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										d: "M9 5l7 7-7 7"
									})
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20 bg-black/35 backdrop-blur-xs px-1.5 py-0.5 rounded-full",
								children: heroBanners.map((_, i) => /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => scrollToSlide(i),
									className: "min-w-6 min-h-6 px-1 flex items-center justify-center rounded-full cursor-pointer",
									"aria-label": `Go to slide ${i + 1}`,
									children: /* @__PURE__ */ jsx("span", { className: `block transition-all rounded-full ${i === activeSlide ? "w-5 h-2 bg-[#f15a24] shadow-xs" : "w-2 h-2 bg-white/80 hover:bg-white"}` })
								}, i))
							})
						] })]
					}), heroSideBanner && /* @__PURE__ */ jsx("div", {
						className: "hidden lg:block relative rounded-2xl overflow-hidden lg:h-[420px] bg-orange-50 group shadow-2xs",
						children: /* @__PURE__ */ jsxs("a", {
							href: heroSideBanner.link_url || "/shop",
							className: "block w-full h-full relative",
							title: heroSideBanner.title || "Special Offer",
							children: [heroSideBanner.image ? /* @__PURE__ */ jsx("img", {
								src: imageUrl(heroSideBanner.image, heroSideBanner.title || "Offer", { size: 600 }),
								width: "400",
								height: "420",
								loading: "lazy",
								decoding: "async",
								className: "w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500",
								alt: heroSideBanner.title || "Offer"
							}) : /* @__PURE__ */ jsxs("div", {
								className: "w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-orange-100 to-orange-50",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center mb-3",
										children: /* @__PURE__ */ jsx("svg", {
											className: "w-8 h-8 text-orange-500",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											viewBox: "0 0 24 24",
											children: /* @__PURE__ */ jsx("path", {
												strokeLinecap: "round",
												strokeLinejoin: "round",
												d: "M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
											})
										})
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-xl font-bold text-gray-800 mb-1",
										children: heroSideBanner.title || "Special Offer"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-gray-600 text-xs font-medium",
										children: heroSideBanner.subtitle || "Shop our exclusive deals"
									})
								]
							}), heroSideBanner.badge && /* @__PURE__ */ jsx("span", {
								className: "absolute top-3.5 left-3.5 bg-[#f15a24] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md",
								children: heroSideBanner.badge
							})]
						})
					})]
				}), features?.length > 0 && /* @__PURE__ */ jsx("div", {
					className: "hidden xl:flex items-center justify-between gap-4 mt-2",
					children: features.slice(0, 4).map((feature) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl bg-white border border-gray-100 p-4 flex items-center gap-3 flex-1",
						children: [/* @__PURE__ */ jsx("div", {
							className: "grid h-10 w-10 place-items-center rounded-full bg-[#f15a24]/10 text-[#f15a24] shrink-0",
							children: /* @__PURE__ */ jsx(RenderFeatureIcon, {
								icon: feature.icon,
								sizeClass: "h-5 w-5"
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-bold leading-tight truncate text-gray-800",
								children: feature.title
							}), feature.subtitle && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-600 truncate mt-0.5",
								children: feature.subtitle
							})]
						})]
					}, feature.id))
				})]
			}), features?.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 gap-3 xl:hidden mt-4",
				children: features.slice(0, 4).map((feature) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-xl bg-white border border-gray-100 p-3 flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid h-9 w-9 place-items-center rounded-full bg-[#f15a24]/10 text-[#f15a24] shrink-0",
						children: /* @__PURE__ */ jsx(RenderFeatureIcon, {
							icon: feature.icon,
							sizeClass: "h-4 w-4"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-[13px] font-bold leading-snug truncate text-gray-800",
							children: feature.title
						}), feature.subtitle && /* @__PURE__ */ jsx("p", {
							className: "text-[11px] text-gray-600 truncate",
							children: feature.subtitle
						})]
					})]
				}, feature.id))
			})]
		}),
		featuredCategories?.length > 0 && /* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 mt-2",
			children: [/* @__PURE__ */ jsx("div", {
				className: "flex items-center justify-center mb-8",
				children: /* @__PURE__ */ jsx("h2", {
					className: "text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight",
					children: "Featured Categories"
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative group",
				children: [
					/* @__PURE__ */ jsx("div", {
						ref: catSliderRef,
						className: "flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-4 no-scrollbar scroll-smooth",
						children: featuredCategories.map((cat) => /* @__PURE__ */ jsxs(Link, {
							href: `/category/${cat.slug}`,
							className: "group/item flex flex-col items-center text-center shrink-0 w-24 sm:w-32 snap-start",
							children: [/* @__PURE__ */ jsx("div", {
								className: "w-24 h-24 sm:w-32 sm:h-32 rounded-[24px] bg-white shadow-sm border border-gray-100 overflow-hidden group-hover/item:shadow-lg group-hover/item:border-[#f15a24]/30 transition-all duration-300 group-hover/item:-translate-y-1 flex items-center justify-center p-3",
								children: cat.image ? /* @__PURE__ */ jsx("img", {
									src: imageUrl(cat.image, cat.name, { size: 400 }),
									alt: cat.name,
									width: "128",
									height: "128",
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-contain"
								}) : /* @__PURE__ */ jsx("div", {
									className: "w-full h-full flex items-center justify-center text-3xl sm:text-4xl bg-gray-50 text-gray-600 rounded-xl group-hover/item:text-[#f15a24] transition-colors",
									children: cat.icon ? String(cat.icon).trim().startsWith("<") ? /* @__PURE__ */ jsx("span", {
										dangerouslySetInnerHTML: { __html: cat.icon },
										className: "flex items-center justify-center w-10 h-10"
									}) : /* @__PURE__ */ jsx("span", {
										"aria-hidden": "true",
										className: "leading-none",
										children: cat.icon
									}) : "📦"
								})
							}), /* @__PURE__ */ jsx("span", {
								className: "mt-3 text-[13px] sm:text-sm font-bold text-gray-800 group-hover/item:text-[#f15a24] transition-colors line-clamp-2 leading-tight",
								children: cat.name
							})]
						}, cat.id))
					}),
					/* @__PURE__ */ jsx("button", {
						onClick: () => catSliderRef.current?.scrollBy({
							left: -300,
							behavior: "smooth"
						}),
						className: "hidden md:flex absolute -left-4 top-14 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 text-[#f15a24] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-gray-50",
						"aria-label": "Previous",
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.5",
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M15 19l-7-7 7-7"
							})
						})
					}),
					/* @__PURE__ */ jsx("button", {
						onClick: () => catSliderRef.current?.scrollBy({
							left: 300,
							behavior: "smooth"
						}),
						className: "hidden md:flex absolute -right-4 top-14 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 text-[#f15a24] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-gray-50",
						"aria-label": "Next",
						children: /* @__PURE__ */ jsx("svg", {
							className: "w-5 h-5",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.5",
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ jsx("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								d: "M9 5l7 7-7 7"
							})
						})
					})
				]
			})]
		}),
		trending?.length > 0 && /* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between mb-6 border-b border-gray-100 pb-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight",
					children: "Just For You"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-gray-500 text-sm mt-1",
					children: "Discover trending products"
				})] }), /* @__PURE__ */ jsxs(Link, {
					href: "/shop?featured=1",
					className: "text-sm font-bold text-[#f15a24] hover:underline flex items-center gap-1 mb-1",
					children: [
						viewMore,
						" ",
						/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" })
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5",
				children: trending.slice(0, 5).map((product, idx) => /* @__PURE__ */ jsx("div", {
					className: `h-full min-w-0 ${idx >= 4 ? "hidden lg:block" : ""}`,
					children: /* @__PURE__ */ jsx(ProductCard, { product })
				}, product.id))
			})]
		}),
		middleBanners?.length > 0 && /* @__PURE__ */ jsx("section", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "flex flex-col gap-6",
				children: middleBanners.map((banner) => {
					const midSrc = banner.image ? imageUrl(banner.image, banner.title || "Banner", { size: 1200 }) : null;
					const midMobileW = banner.mobile_image_width || 640;
					const midMobileSrc = banner.mobile_image ? imageUrl(banner.mobile_image, banner.title || "Banner", { size: midMobileW }) : null;
					return /* @__PURE__ */ jsxs("a", {
						href: banner.link_url || banner.link || "/shop",
						className: "block w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-shadow group relative bg-gray-100",
						children: [midSrc ? /* @__PURE__ */ jsx("img", {
							src: midSrc,
							srcSet: midMobileSrc ? `${midMobileSrc} ${midMobileW}w, ${midSrc} 1000w` : void 0,
							sizes: midMobileSrc ? "(max-width: 640px) calc(100vw - 32px), 1200px" : void 0,
							width: "1200",
							height: "400",
							loading: "lazy",
							decoding: "async",
							alt: banner.title || "Banner",
							className: "w-full h-auto object-cover max-h-[400px] group-hover:scale-[1.02] transition-transform duration-500"
						}) : /* @__PURE__ */ jsx("div", {
							className: "w-full h-[300px] flex items-center justify-center text-gray-400 bg-gray-200",
							children: /* @__PURE__ */ jsx("span", {
								className: "font-semibold",
								children: "Banner Image (Upload via Admin)"
							})
						}), !banner.image && (banner.title || banner.subtitle) && /* @__PURE__ */ jsxs("div", {
							className: "absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-r from-gray-900/60 to-gray-800/60 text-white",
							children: [banner.title && /* @__PURE__ */ jsx("h2", {
								className: "text-2xl md:text-4xl font-extrabold mb-2 drop-shadow-md",
								children: banner.title
							}), banner.subtitle && /* @__PURE__ */ jsx("p", {
								className: "text-base md:text-lg font-medium drop-shadow-md",
								children: banner.subtitle
							})]
						})]
					}, banner.id);
				})
			})
		}),
		newArrivals?.length > 0 && /* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 rounded-3xl my-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between mb-6 pb-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight",
					children: "New Arrivals"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-gray-500 text-sm mt-1",
					children: "Fresh off the press"
				})] }), /* @__PURE__ */ jsxs(Link, {
					href: "/new-arrivals",
					className: "text-sm font-bold text-[#f15a24] hover:underline flex items-center gap-1 mb-1",
					children: [
						viewMore,
						" ",
						/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" })
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5",
				children: newArrivals.slice(0, 5).map((product, idx) => /* @__PURE__ */ jsx("div", {
					className: `h-full min-w-0 ${idx >= 4 ? "hidden lg:block" : ""}`,
					children: /* @__PURE__ */ jsx(ProductCard, { product })
				}, product.id))
			})]
		}),
		bestSellers?.length > 0 && /* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 mb-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between mb-6 border-b border-gray-100 pb-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight",
					children: "Best Sellers"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-gray-500 text-sm mt-1",
					children: "Our most popular items"
				})] }), /* @__PURE__ */ jsxs(Link, {
					href: "/best-selling",
					className: "text-sm font-bold text-[#f15a24] hover:underline flex items-center gap-1 mb-1",
					children: [
						viewMore,
						" ",
						/* @__PURE__ */ jsx("svg", {
							className: "w-4 h-4",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" })
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5",
				children: bestSellers.slice(0, 5).map((product, idx) => /* @__PURE__ */ jsx("div", {
					className: `h-full min-w-0 ${idx >= 4 ? "hidden lg:block" : ""}`,
					children: /* @__PURE__ */ jsx(ProductCard, { product })
				}, product.id))
			})]
		})
	] });
}
//#endregion
export { HomePage as default };
