import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { h as Outlet, m as useChildMatches, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Nav, t as Footer } from "./footer-ByfmOwOe.mjs";
import { i as WhatsAppButton } from "./contact-CEKlWNoF.mjs";
import { n as ProductCard } from "./product-row-CrZeoSge.mjs";
import { C as COLOR_SWATCHES, f as getProducts, r as Route$1 } from "./router-CWi8pJqj.mjs";
import { h as Funnel, i as SlidersHorizontal, t as X, v as ArrowUpDown } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/products._category-C9Q0ivE0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryLayout() {
	const childMatches = useChildMatches();
	if (childMatches && childMatches.length > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPage, {});
}
function CategoryPage() {
	const { category } = Route$1.useLoaderData();
	const [products, setProducts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function load() {
			setLoading(true);
			const dbProducts = await getProducts();
			if (active) {
				const filtered = dbProducts.filter((p) => p.categorySlug === category.slug);
				setProducts(filtered);
				setLoading(false);
			}
		}
		load();
		return () => {
			active = false;
		};
	}, [category]);
	const [selectedBrands, setSelectedBrands] = (0, import_react.useState)([]);
	const [selectedColors, setSelectedColors] = (0, import_react.useState)([]);
	const [selectedFinishes, setSelectedFinishes] = (0, import_react.useState)([]);
	const [selectedStatuses, setSelectedStatuses] = (0, import_react.useState)([]);
	const [sortBy, setSortBy] = (0, import_react.useState)("default");
	const filterOptions = (0, import_react.useMemo)(() => {
		return {
			brands: Array.from(new Set(products.map((p) => p.brand).filter((v) => Boolean(v)))),
			colors: Array.from(new Set(products.map((p) => p.color).filter((v) => Boolean(v)))),
			finishes: Array.from(new Set(products.map((p) => p.finish).filter((v) => Boolean(v))))
		};
	}, [products]);
	const toggleFilter = (list, setList, val) => {
		setList(list.includes(val) ? list.filter((item) => item !== val) : [...list, val]);
	};
	const filteredProducts = (0, import_react.useMemo)(() => {
		let result = [...products];
		if (selectedBrands.length > 0) result = result.filter((p) => selectedBrands.includes(p.brand));
		if (selectedColors.length > 0) result = result.filter((p) => p.color && selectedColors.includes(p.color));
		if (selectedFinishes.length > 0) result = result.filter((p) => p.finish && selectedFinishes.includes(p.finish));
		if (selectedStatuses.length > 0) result = result.filter((p) => {
			const isOutOfStock = p.badge === "out_of_stock";
			const isComingSoon = p.badge === "coming_soon";
			const isAvailable = !isOutOfStock && !isComingSoon;
			if (selectedStatuses.includes("available") && isAvailable) return true;
			if (selectedStatuses.includes("out_of_stock") && isOutOfStock) return true;
			if (selectedStatuses.includes("coming_soon") && isComingSoon) return true;
			return false;
		});
		if (sortBy === "name_asc") result.sort((a, b) => a.name.localeCompare(b.name));
		else if (sortBy === "name_desc") result.sort((a, b) => b.name.localeCompare(a.name));
		return result;
	}, [
		products,
		selectedBrands,
		selectedColors,
		selectedFinishes,
		selectedStatuses,
		sortBy
	]);
	const clearAllFilters = () => {
		setSelectedBrands([]);
		setSelectedColors([]);
		setSelectedFinishes([]);
		setSelectedStatuses([]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "bg-ink min-h-screen text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 pt-36 pb-24 sm:pt-44",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-[10px] tracking-[0.28em] text-cream/60 uppercase transition-colors hover:text-accent",
						children: "← Home"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-8 font-serif text-[clamp(2.2rem,6vw,4rem)] leading-[1.04] font-light text-cream",
						children: category.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-sm leading-relaxed text-cream/65",
						children: category.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-16 grid gap-10 lg:grid-cols-[240px_1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "space-y-8 border-r border-cream/10 pr-6 hidden lg:block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pb-4 border-b border-cream/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "w-3.5 h-3.5 text-accent" }), " Filters"]
									}), (selectedBrands.length > 0 || selectedColors.length > 0 || selectedFinishes.length > 0 || selectedStatuses.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: clearAllFilters,
										className: "text-[9px] tracking-wider uppercase text-accent hover:text-accent/80 transition-colors",
										children: "Clear All"
									})]
								}),
								filterOptions.brands.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[10px] tracking-widest uppercase text-cream/50 font-medium",
										children: "Brand"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: filterOptions.brands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: selectedBrands.includes(b),
												onChange: () => toggleFilter(selectedBrands, setSelectedBrands, b),
												className: "rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
											}), b]
										}, b))
									})]
								}),
								filterOptions.colors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[10px] tracking-widest uppercase text-cream/50 font-medium",
										children: "Color"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: filterOptions.colors.map((color) => {
											const swatch = COLOR_SWATCHES[color] || "#fff";
											const isSelected = selectedColors.includes(color);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => toggleFilter(selectedColors, setSelectedColors, color),
												className: `w-6 h-6 rounded-full border transition-all cursor-pointer relative flex items-center justify-center`,
												style: {
													backgroundColor: swatch,
													borderColor: isSelected ? "var(--gold)" : "rgba(255,255,255,0.1)",
													boxShadow: isSelected ? "0 0 8px var(--gold)" : "none"
												},
												title: color,
												children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-1.5 h-1.5 rounded-full bg-ink",
													style: { backgroundColor: color === "White" || color === "Ivory" ? "#000" : "#fff" }
												})
											}, color);
										})
									})]
								}),
								filterOptions.finishes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[10px] tracking-widest uppercase text-cream/50 font-medium",
										children: "Finish"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: filterOptions.finishes.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: selectedFinishes.includes(f),
												onChange: () => toggleFilter(selectedFinishes, setSelectedFinishes, f),
												className: "rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
											}), f]
										}, f))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[10px] tracking-widest uppercase text-cream/50 font-medium",
										children: "Availability"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: [
											{
												value: "available",
												label: "In Stock / Available"
											},
											{
												value: "out_of_stock",
												label: "Out of Stock"
											},
											{
												value: "coming_soon",
												label: "Coming Soon"
											}
										].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: selectedStatuses.includes(s.value),
												onChange: () => toggleFilter(selectedStatuses, setSelectedStatuses, s.value),
												className: "rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
											}), s.label]
										}, s.value))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-cream/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 items-center flex-1",
									children: [
										(selectedBrands.length > 0 || selectedColors.length > 0 || selectedFinishes.length > 0 || selectedStatuses.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] tracking-wider uppercase text-cream/40 mr-1 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5" }), " Active:"]
										}),
										selectedBrands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80",
											children: [b, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => toggleFilter(selectedBrands, setSelectedBrands, b),
												className: "hover:text-accent ml-0.5 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
											})]
										}, b)),
										selectedColors.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80",
											children: [
												"Color: ",
												c,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => toggleFilter(selectedColors, setSelectedColors, c),
													className: "hover:text-accent ml-0.5 cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
												})
											]
										}, c)),
										selectedFinishes.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80",
											children: [
												"Finish: ",
												f,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => toggleFilter(selectedFinishes, setSelectedFinishes, f),
													className: "hover:text-accent ml-0.5 cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
												})
											]
										}, f)),
										selectedStatuses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80",
											children: [s === "available" ? "In Stock" : s === "out_of_stock" ? "Out of Stock" : "Coming Soon", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => toggleFilter(selectedStatuses, setSelectedStatuses, s),
												className: "hover:text-accent ml-0.5 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
											})]
										}, s)),
										(selectedBrands.length > 0 || selectedColors.length > 0 || selectedFinishes.length > 0 || selectedStatuses.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: clearAllFilters,
											className: "text-[10px] tracking-wider text-accent uppercase font-medium hover:underline ml-2 cursor-pointer",
											children: "Clear All"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "w-3.5 h-3.5 text-cream/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: sortBy,
										onChange: (e) => setSortBy(e.target.value),
										className: "bg-ink border border-cream/20 text-cream text-xs rounded px-3 py-1.5 focus:border-accent focus:outline-none cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "default",
												children: "Default Sorting"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "name_asc",
												children: "Name: A to Z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "name_desc",
												children: "Name: Z to A"
											})
										]
									})]
								})]
							}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-center py-32",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-cream/60 animate-pulse",
									children: "Loading products..."
								})
							}) : filteredProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center justify-center py-20 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-cream/50",
									children: "No products match your active filters."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: clearAllFilters,
									className: "mt-4 border border-accent text-accent px-4 py-2 text-xs tracking-wider uppercase hover:bg-accent/10 transition-colors",
									children: "Reset All Filters"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3",
								children: filteredProducts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full [&>article]:w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { item })
								}, item.slug))
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {})
		]
	});
}
export { CategoryLayout as component };
