import { o as __toESM } from "../_runtime.mjs";
import { S as useCart } from "./router-CWi8pJqj.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as ShoppingCart } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/footer-ByfmOwOe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var logo_default = "/assets/logo-VaAmk5A0.jpg";
var links = [
	{
		label: "Legacy",
		href: "/#legacy"
	},
	{
		label: "Products",
		href: "/#products"
	},
	{
		label: "Partners",
		href: "/#partners"
	},
	{
		label: "Clients",
		href: "/#clients"
	},
	{
		label: "Testimonials",
		href: "/#testimonials"
	},
	{
		label: "Gallery",
		href: "/#gallery"
	},
	{
		label: "Contact",
		href: "/#contact"
	}
];
function Nav() {
	const [condensed, setCondensed] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const { cartCount, setIsOpen } = useCart();
	(0, import_react.useEffect)(() => {
		const onScroll = () => setCondensed(window.scrollY > 60);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-200 ease-out flex items-center ${condensed ? "h-14 border-b border-black/10 bg-white/95 text-ink backdrop-blur-xl shadow-sm" : "h-20 border-b border-transparent text-cream bg-gradient-to-b from-black/80 to-transparent"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `mx-auto flex max-w-7xl w-full items-center justify-between px-6 transition-colors duration-200 ${condensed ? "text-ink" : "text-cream"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "/#top",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: logo_default,
					alt: "Gupta Refractories emblem",
					className: `rounded-full bg-cream transition-all duration-200 ease-out ${condensed ? "size-9" : "size-11"}`,
					width: 96,
					height: 96
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "hidden sm:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-serif text-lg leading-none tracking-tight",
						children: "Gupta Refractories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `block text-[10px] tracking-[0.28em] uppercase ${condensed ? "text-ink/60" : "text-cream/60"}`,
						children: "Gandhi Groups · Since 2001"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden items-center gap-6 md:flex",
						children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: l.href,
							className: `text-xs tracking-[0.2em] uppercase transition-colors hover:text-accent ${condensed ? "text-ink/75 hover:text-accent" : "text-cream/75 hover:text-accent"}`,
							children: l.label
						}, l.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIsOpen(true),
						className: `relative p-2 rounded-full cursor-pointer transition-colors ${condensed ? "hover:bg-black/5 text-ink" : "hover:bg-cream/10 text-cream"}`,
						"aria-label": "View Quotation List",
						title: "View Quotation List",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "w-5 h-5" }), cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -top-1 -right-1 bg-accent text-ink text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center",
							children: cartCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						className: `hidden sm:inline-block text-[10px] tracking-[0.2em] uppercase hover:text-accent border px-3 py-1.5 transition-colors ${condensed ? "border-ink/20 text-ink/80 hover:border-accent hover:text-accent" : "border-cream/20 text-cream/75 hover:border-accent hover:text-accent"}`,
						children: "Sign In"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setOpen((v) => !v),
						"aria-label": "Toggle menu",
						className: `flex size-10 flex-col items-center justify-center gap-1.5 md:hidden ${condensed ? "text-ink" : "text-cream"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-6 bg-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-6 bg-current" })]
					})
				]
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "animate-fade-in border-t border-border/60 bg-background/95 px-6 py-6 backdrop-blur-xl md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-4",
				children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: l.href,
					onClick: () => setOpen(false),
					className: "font-serif text-2xl",
					children: l.label
				}) }, l.href))
			})
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative z-20 bg-ink py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_default,
						alt: "Gupta Refractories emblem",
						width: 96,
						height: 96,
						loading: "lazy",
						className: "size-16 rounded-full bg-cream"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xs font-serif text-lg leading-snug text-cream",
						children: "Precision, craftsmanship and trust — supplied from Jhansi since 2001."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "grid grid-cols-2 gap-x-12 gap-y-3 text-[11px] tracking-[0.2em] text-cream/60 uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#legacy",
								className: "hover:text-accent",
								children: "Legacy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#products",
								className: "hover:text-accent",
								children: "Products"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#partners",
								className: "hover:text-accent",
								children: "Partners"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#clients",
								className: "hover:text-accent",
								children: "Clients"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#testimonials",
								className: "hover:text-accent",
								children: "Testimonials"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#gallery",
								className: "hover:text-accent",
								children: "Gallery"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#contact",
								className: "hover:text-accent",
								children: "Contact"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline mt-14" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-[10px] tracking-[0.24em] text-cream/45 uppercase",
					children: "© Gupta Refractories, Gandhi Groups — Since 2001."
				})
			]
		})
	});
}
export { Nav as n, Footer as t };
