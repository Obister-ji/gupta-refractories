import { o as __toESM } from "../_runtime.mjs";
import { n as Nav, t as Footer } from "./footer-CRU33boM.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as ClientOnly, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as collections, T as categories, d as getPartners, l as getCategories, p as getTestimonials, u as getGallery, x as hero_showroom_default } from "./router-DRSTS_w4.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as CategoryRow } from "./product-row-BVgc7uNV.mjs";
import { i as WhatsAppButton, n as CountUp, r as Reveal, t as Contact } from "./contact-CEKlWNoF.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BLyR6U1D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: 767px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
var MARKERS = [
	{
		x: "58%",
		y: "26%",
		label: "839 / 603",
		delay: "1.2s"
	},
	{
		x: "78%",
		y: "44%",
		label: "412 / 218",
		delay: "2.4s"
	},
	{
		x: "64%",
		y: "68%",
		label: "907 / 155",
		delay: "3.1s"
	},
	{
		x: "88%",
		y: "72%",
		label: "336 / 741",
		delay: "4.0s"
	}
];
var MEASURES = [{
	x: "54%",
	y: "38%",
	w: "12%",
	h: "16%",
	delay: "2.0s"
}, {
	x: "72%",
	y: "56%",
	w: "16%",
	h: "12%",
	delay: "3.4s"
}];
function Reticle({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative block size-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 left-0 h-px w-full bg-gold/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-0 left-1/2 h-full w-px bg-gold/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-[9px] tracking-[0.24em] text-gold/70",
			children: label
		})]
	});
}
function Hero() {
	const isMobile = useIsMobile();
	const [variant, setVariant] = (0, import_react.useState)("bathroom");
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const onChange = () => setReduced(mq.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);
	(0, import_react.useEffect)(() => {
		if (reduced || isMobile) return;
		const interval = setInterval(() => {
			setVariant((prev) => prev === "bathroom" ? "kitchen" : "bathroom");
		}, 8e3);
		return () => clearInterval(interval);
	}, [
		reduced,
		isMobile,
		variant
	]);
	const use3d = !isMobile && !reduced;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative min-h-[100svh] overflow-hidden bg-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: use3d ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_showroom_default,
					alt: "",
					"aria-hidden": true,
					className: "size-full object-cover opacity-40"
				}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_showroom_default,
					alt: "Gupta Refractories showroom with tiles, sanitaryware and CP fittings",
					width: 1920,
					height: 1200,
					className: "size-full object-cover"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hero-sweep" })
			}),
			use3d && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 hidden md:block",
				children: [MEASURES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hero-measure absolute rounded-sm border border-gold/45",
					style: {
						left: m.x,
						top: m.y,
						width: m.w,
						height: m.h,
						animationDelay: m.delay
					}
				}, m.x + m.y)), MARKERS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hero-marker absolute",
					style: {
						left: m.x,
						top: m.y,
						animationDelay: m.delay
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reticle, { label: m.label })
				}, m.label))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85 md:bg-gradient-to-r md:from-black/85 md:via-black/55 md:to-black/25" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl text-center md:text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "animate-fade-in text-[10px] tracking-[0.42em] uppercase",
							style: { color: "var(--gold-soft)" },
							children: "Quality · Supply · Trust"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "animate-fade-in mt-7 font-serif text-[clamp(2.6rem,6.4vw,5.2rem)] leading-[1.02] font-light tracking-tight text-cream",
							style: {
								animationDelay: "60ms",
								animationFillMode: "backwards"
							},
							children: ["Every Space,", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block italic",
								style: { color: "var(--gold-soft)" },
								children: "Perfectly Built."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "animate-fade-in mt-7 max-w-lg text-sm leading-relaxed text-cream/70 sm:text-base",
							style: {
								animationDelay: "120ms",
								animationFillMode: "backwards"
							},
							children: "From tiles to fittings — Gupta Refractories supplies everything your bathroom, kitchen, and build need, under one roof."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "animate-fade-in mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start",
							style: {
								animationDelay: "180ms",
								animationFillMode: "backwards"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#products",
								className: "inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-xs tracking-[0.2em] uppercase text-accent-foreground transition-transform duration-200 hover:scale-[1.03]",
								children: "Explore Products"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#contact",
								className: "inline-flex items-center justify-center rounded-full border border-cream/30 px-7 py-3 text-xs tracking-[0.2em] uppercase text-cream/85 transition-colors duration-200 hover:border-accent hover:text-accent",
								children: "Request a Quote"
							})]
						}),
						use3d && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex items-center justify-center gap-2 md:justify-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] tracking-[0.28em] text-cream/40 uppercase",
								children: "Scene"
							}), ["bathroom", "kitchen"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setVariant(v),
								"aria-pressed": variant === v,
								className: `rounded-full border px-4 py-1.5 text-[10px] tracking-[0.22em] uppercase transition-colors duration-200 ${variant === v ? "border-accent/80 bg-accent/15 text-accent font-medium shadow-[0_0_12px_rgba(201,160,92,0.2)]" : "border-cream/20 text-cream/50 hover:text-cream/80 hover:border-cream/40"}`,
								children: v
							}, v))]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "/#products",
				className: "absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] tracking-[0.32em] text-cream/55 uppercase transition-colors hover:text-gold",
				children: ["Scroll", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-auto mt-3 block h-10 w-px bg-cream/35" })]
			})
		]
	});
}
var ICONS$1 = {
	tiles: "▦",
	sanitaryware: "❍",
	refractories: "◈",
	"water-tanks": "◉",
	boards: "▤",
	"ac-sheets": "◤",
	stone: "◧",
	pipes: "≡",
	paints: "◐",
	cement: "▣"
};
function ShopByCategory() {
	const [categories, setCategories] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function load() {
			const data = await getCategories();
			if (active) {
				setCategories(data);
				setLoading(false);
			}
		}
		load();
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "categories",
		className: "bg-[#fbf9f4] text-[#1c1917] py-24 sm:py-32 border-t border-[#e5dfd5]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] uppercase text-[#a07a3e] font-semibold",
					children: "Browse Collections"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-[clamp(2rem,5vw,3.6rem)] leading-none font-light text-[#1c1917]",
						children: "Shop by Category"
					})
				})]
			}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center py-20 text-[#78716c] text-sm animate-pulse",
				children: "Loading categories..."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-6",
				children: categories.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 60,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/products/$category",
						params: { category: c.slug },
						className: "group block relative p-6 h-48 bg-white hover:bg-white border border-[#e5dfd5] hover:border-[#c9a05c] rounded-xl transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-3xl text-[#a07a3e] mb-4 block group-hover:scale-110 transition-transform origin-left",
							children: ICONS$1[c.slug] ?? "◦"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-serif text-lg font-normal text-[#1c1917] group-hover:text-[#a07a3e] transition-colors leading-snug",
							children: c.name
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] tracking-widest text-[#78716c] group-hover:text-[#1c1917] uppercase transition-colors font-medium",
							children: "Explore →"
						})]
					})
				}, c.slug))
			})]
		})
	});
}
function TestimonialCard({ item }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "group w-[300px] shrink-0 snap-start sm:w-[340px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col justify-between border border-cream/10 bg-ink/40 p-7 transition-colors duration-200 hover:border-cream/20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "font-serif text-5xl leading-none text-accent",
				children: "\""
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-4 font-serif text-lg leading-snug font-light text-cream",
				children: item.quote
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-[11px] tracking-[0.18em] text-cream uppercase",
						children: item.name
					}),
					item.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] leading-relaxed text-cream/55",
						children: item.role
					}) : null
				]
			})]
		})
	});
}
function Testimonials() {
	const scroller = (0, import_react.useRef)(null);
	const [list, setList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getTestimonials().then((data) => {
			setList(data);
		});
	}, []);
	const nudge = (dir) => {
		scroller.current?.scrollBy({
			left: dir * 360,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "testimonials",
		className: "bg-ink py-24 sm:py-36",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] uppercase",
				style: { color: "var(--gold-soft)" },
				children: "Testimonials"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream",
				children: ["Voices from the field.", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "italic",
					style: { color: "var(--gold-soft)" },
					children: [" ", "Built on trust."]
				})]
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "group/testimonials relative mx-auto mt-14 max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: scroller,
					className: "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2",
					children: [list.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialCard, { item }, item.name + index)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-2 shrink-0",
						"aria-hidden": true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(-1),
					"aria-label": "Scroll testimonials left",
					className: "absolute top-[40%] left-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid",
					children: "←"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(1),
					"aria-label": "Scroll testimonials right",
					className: "absolute top-[40%] right-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid",
					children: "→"
				})
			]
		})]
	});
}
function Legacy() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "legacy",
		className: "bg-background py-28 sm:py-40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Our Legacy"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-14 lg:grid-cols-[1.1fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-light tracking-tight",
						children: [
							"A family name that has quietly held up",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "italic text-accent",
								children: " India's foundations"
							}),
							" since 2001."
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: 140,
						className: "space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Founded in 2001 under the Gandhi Groups banner, Gupta Refractories began by supplying precision refractories to induction and blast furnaces across the Bundelkhand industrial belt." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Two decades later, the same family still signs every order — now across a full spectrum of building materials, from Italian sanitaryware to cement, granite and cladding boards. The scale has changed. The standard has not." })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline mt-20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid grid-cols-2 gap-y-12 pt-14 lg:grid-cols-4",
					children: [
						{
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
								to: 20,
								suffix: "+"
							}),
							label: "Years of Trade"
						},
						{
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
								to: 10,
								suffix: "+"
							}),
							label: "Brand Partnerships"
						},
						{
							value: "Govt.",
							label: "& Institutional Clients"
						},
						{
							value: "Jhansi",
							label: "Uttar Pradesh, India"
						}
					].map((stat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 110,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-light",
							children: stat.value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-4 text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: stat.label
						})] })
					}, i))
				})
			]
		})
	});
}
function Partners() {
	const [partnerList, setPartnerList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getPartners().then((data) => {
			setPartnerList(data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "partners",
		className: "relative z-20 bg-background py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Authorized Dealerships"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6",
					children: partnerList.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 80,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-24 flex-col items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted/10 p-4 transition-all duration-300 hover:border-accent hover:bg-muted/20",
							children: p.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.logoUrl,
								alt: `${p.name} Logo`,
								className: "max-h-12 object-contain filter grayscale contrast-125 transition-all duration-300 hover:grayscale-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-sm tracking-wide text-muted-foreground/75 group-hover:text-foreground",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[8px] tracking-widest text-muted-foreground/40 uppercase mt-1",
									children: "[Logo Placeholder]"
								})]
							})
						})
					}, p.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mt-16 max-w-3xl px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm leading-relaxed text-muted-foreground",
						children: "Every product on our floor arrives through an authorized channel — with warranty, batch traceability and pricing you can hold us to."
					})
				})
			]
		})
	});
}
var award_default = "/assets/award-CMafBrmV.jpg";
function Milestone() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative z-20 bg-ink py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: award_default,
				alt: "Recognition trophy from the AGL Styloscope programme",
				width: 1400,
				height: 1100,
				loading: "lazy",
				className: "aspect-4/3 w-full object-cover"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: 140,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] tracking-[0.42em] uppercase",
						style: { color: "var(--gold-soft)" },
						children: "Milestones & Recognition"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-8 font-serif text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.08] font-light text-cream",
						children: ["Recognized among AGL's top-performing partners", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic",
							style: { color: "var(--gold-soft)" },
							children: " nationally."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-7 max-w-lg text-sm leading-relaxed text-cream/70",
						children: "The AGL Styloscope programme honoured our counter with its Dubai and Phuket recognition tours — an acknowledgement earned not by volume alone, but by six decades of consistent, honest trade."
					})
				]
			})]
		})
	});
}
var clients = [
	{
		short: "MES",
		full: "Military Engineer Services"
	},
	{
		short: "Indian Railways",
		full: "Ministry of Railways"
	},
	{
		short: "NBCC",
		full: "National Buildings Construction Corp."
	},
	{
		short: "UPRNNL",
		full: "U.P. Rajkiya Nirman Nigam"
	},
	{
		short: "CPWD",
		full: "Central Public Works Dept."
	},
	{
		short: "PWD",
		full: "Public Works Department"
	}
];
function Clients() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "clients",
		className: "relative z-20 bg-background py-24 sm:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
				children: "Our Clients"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light",
				children: ["Trusted by India's leading government and", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "italic text-accent",
					children: " infrastructure bodies."
				})]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-16 grid gap-px border-t border-border sm:grid-cols-2 lg:grid-cols-3",
				children: clients.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-border py-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-2xl font-light",
							children: c.short
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
							children: c.full
						})]
					})
				}, c.short))
			})]
		})
	});
}
function Gallery() {
	const [shots, setShots] = (0, import_react.useState)([]);
	const [active, setActive] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getGallery().then((data) => {
			setShots(data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "gallery",
		className: "relative z-20 bg-ink py-24 sm:py-36",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] uppercase",
				style: { color: "var(--gold-soft)" },
				children: "Portfolio"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream",
				children: "Site work, showroom and installed product."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[240px]",
				children: shots.map((shot, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setActive(i),
					className: "group relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: shot.src,
						alt: shot.alt,
						loading: "lazy",
						className: "size-full object-cover grayscale-[35%] transition-all duration-200 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-black/25 transition-opacity duration-200 group-hover:opacity-0" })]
				}, i))
			})]
		}), active !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			onClick: () => setActive(null),
			className: "animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: shots[active]?.src,
				alt: shots[active]?.alt ?? "",
				className: "max-h-[85svh] w-auto max-w-full object-contain"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setActive(null),
				"aria-label": "Close",
				className: "absolute top-6 right-6 text-[10px] tracking-[0.32em] text-cream/70 uppercase",
				children: "Close"
			})]
		})]
	});
}
var ICONS = {
	tiles: "▦",
	sanitaryware: "❍",
	refractories: "◈",
	"water-tanks": "◉",
	boards: "▤",
	"ac-sheets": "◤",
	stone: "◧",
	pipes: "≡",
	paints: "◐",
	cement: "▣"
};
function CategoryDock() {
	const [categoriesList, setCategoriesList] = (0, import_react.useState)(categories);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function load() {
			const data = await getCategories();
			if (active && data && data.length > 0) setCategoriesList(data);
		}
		load();
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sticky top-[55px] z-40 border-b border-white/10 border-t-0 bg-ink/95 shadow-md backdrop-blur-xl transition-all",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Browse categories",
				className: "no-scrollbar flex items-center gap-1.5 overflow-x-auto py-2",
				children: categoriesList.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/products/$category",
					params: { category: c.slug },
					className: "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.18em] whitespace-nowrap text-cream/70 uppercase transition-colors duration-200 hover:bg-cream/10 hover:text-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						className: "text-sm leading-none",
						style: { color: "var(--gold-soft)" },
						children: ICONS[c.slug] ?? "◦"
					}), c.name]
				}, c.slug))
			})
		})
	});
}
function Index() {
	const trendingCollection = collections.find((c) => c.slug === "trending");
	const newCollection = collections.find((c) => c.slug === "new");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryDock, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-ink pt-14 pb-4 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] uppercase text-accent font-medium",
					children: "What We Distribute"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-3 font-serif text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] font-light text-cream",
					children: ["Curated Building Materials.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block italic text-accent",
						children: "One standard of supply."
					})]
				})]
			}),
			trendingCollection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryRow, { category: trendingCollection })
			}),
			newCollection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryRow, { category: newCollection })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopByCategory, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Milestone, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Partners, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clients, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legacy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {})
		]
	});
}
export { Index as component };
