import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as useCart } from "./router-DRSTS_w4.mjs";
import { a as ShoppingCart } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/product-row-BVgc7uNV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BADGES = {
	new: {
		label: "New Arrival",
		className: "bg-[var(--gold)] text-ink"
	},
	trending: {
		label: "Trending",
		icon: "↗",
		className: "bg-ink/85 text-[var(--gold-soft)] ring-1 ring-inset ring-[var(--gold)]/50 backdrop-blur"
	},
	out_of_stock: {
		label: "Out of Stock",
		className: "bg-ink/85 text-cream/70 ring-1 ring-inset ring-cream/25 backdrop-blur"
	},
	coming_soon: {
		label: "Coming Soon",
		className: "bg-cream/90 text-ink ring-1 ring-inset ring-ink/10 backdrop-blur"
	}
};
function ProductCard({ item }) {
	const badge = item.badge ? BADGES[item.badge] : null;
	const unavailable = item.badge === "out_of_stock" || item.badge === "coming_soon";
	const { addToCart } = useCart();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group w-[240px] shrink-0 snap-start sm:w-[300px] flex flex-col justify-between h-full bg-ink/20 p-3 rounded-lg border border-cream/5 hover:border-cream/15 transition-all",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/products/$category/$product",
			params: {
				category: item.categorySlug,
				product: item.slug
			},
			className: "block flex-1 cursor-pointer",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative aspect-[4/3] overflow-hidden bg-ink/40 rounded",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.image,
						alt: item.name,
						loading: "lazy",
						width: 560,
						height: 420,
						className: `size-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] ${unavailable ? "opacity-45 grayscale" : ""}`
					}), badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase shadow-md shadow-black/30 ${badge.className}`,
						children: [badge.icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							children: badge.icon
						}) : null, badge.label]
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-[10px] tracking-[0.28em] uppercase",
					style: { color: "var(--gold-soft)" },
					children: item.brand
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mt-2 font-serif text-lg leading-snug font-light text-cream group-hover:text-accent transition-colors line-clamp-2",
					children: item.name
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex items-center justify-between gap-3 pt-3 border-t border-cream/5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] tracking-wider uppercase text-cream/60 font-light",
				children: "Quote on Request"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: (e) => {
					e.stopPropagation();
					addToCart(item);
				},
				disabled: unavailable,
				className: "flex items-center gap-1.5 px-3 py-1.5 bg-accent disabled:bg-cream/10 disabled:text-cream/35 text-ink hover:bg-accent/90 disabled:cursor-not-allowed cursor-pointer transition-colors text-[9px] font-bold tracking-widest uppercase rounded",
				title: "Add to quotation list",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "w-3.5 h-3.5" }), "Add to Quote"]
			})]
		})]
	});
}
function CategoryRow({ category }) {
	const scroller = (0, import_react.useRef)(null);
	const nudge = (dir) => {
		scroller.current?.scrollBy({
			left: dir * 320,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "group/row relative border-t border-cream/10 py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-end justify-between gap-6 px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-light text-cream",
				children: category.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-sm leading-relaxed text-cream/60",
				children: category.blurb
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/products/$category",
				params: { category: category.slug },
				className: "shrink-0 border-b border-cream/25 pb-0.5 text-[10px] tracking-[0.28em] text-cream/80 uppercase transition-colors hover:border-accent hover:text-accent",
				children: "View All"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto mt-8 max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: scroller,
					className: "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2",
					children: [category.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { item }, item.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-2 shrink-0",
						"aria-hidden": true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(-1),
					"aria-label": `Scroll ${category.name} left`,
					className: "absolute top-[22%] left-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/row:opacity-100 hover:bg-black/75 md:grid",
					children: "←"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(1),
					"aria-label": `Scroll ${category.name} right`,
					className: "absolute top-[22%] right-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/row:opacity-100 hover:bg-black/75 md:grid",
					children: "→"
				})
			]
		})]
	});
}
export { ProductCard as n, CategoryRow as t };
