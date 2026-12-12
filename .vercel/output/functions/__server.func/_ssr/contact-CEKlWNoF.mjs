import { o as __toESM } from "../_runtime.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-CEKlWNoF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useInView(threshold = .2) {
	const ref = (0, import_react.useRef)(null);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		const obs = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				setVisible(true);
				obs.disconnect();
			}
		}, { threshold });
		obs.observe(node);
		return () => obs.disconnect();
	}, [threshold]);
	return {
		ref,
		visible
	};
}
function Reveal({ children, delay = 0, className = "" }) {
	const { ref, visible } = useInView(.15);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-visible": visible,
		style: { transitionDelay: `${delay}ms` },
		className: `reveal ${className}`,
		children
	});
}
function CountUp({ to, suffix = "" }) {
	const { ref, visible } = useInView(.4);
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!visible) return;
		let frame = 0;
		const total = 60;
		const tick = () => {
			frame += 1;
			const eased = 1 - Math.pow(1 - frame / total, 3);
			setValue(Math.round(to * eased));
			if (frame < total) requestAnimationFrame(tick);
		};
		requestAnimationFrame(tick);
	}, [visible, to]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		children: [value, suffix]
	});
}
var categories = [
	"Tiles",
	"Sanitaryware & CP Fittings",
	"Refractories",
	"Water Tanks",
	"Hilux / Hicem Boards",
	"AC Sheets",
	"Kota Stone & Granite",
	"SWG / CI Pipes",
	"Paints",
	"Cement & Putty"
];
var fieldClass = "w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent";
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "relative z-20 bg-background py-24 sm:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Enquiry"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-8 font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light",
					children: ["Tell us what the site needs.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block italic text-accent",
						children: "We'll quote it honestly."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-12 space-y-8 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
						children: "Showroom"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "mt-2 leading-relaxed",
						children: [
							"Unnao Balaji Road, Jhansi,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Uttar Pradesh — 284002"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
						children: "Telephone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+919415112872",
							className: "hover:text-accent",
							children: "+91 94151 12872"
						})
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						title: "Gupta Refractories location, Jhansi",
						src: "https://www.google.com/maps?q=Unnao%20Balaji%20Road%2C%20Jhansi%2C%20Uttar%20Pradesh%20284002&output=embed",
						loading: "lazy",
						className: "h-64 w-full grayscale"
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 140,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const form = e.currentTarget;
						const data = new FormData(form);
						const field = (k) => String(data.get(k) ?? "").trim();
						const lines = [
							"Hello Gupta Refractories, I'd like to make an enquiry.",
							"",
							`Name: ${field("name")}`,
							`Phone: ${field("phone")}`,
							...field("interest") ? [`Product interest: ${field("interest")}`] : [],
							...field("message") ? [`Message: ${field("message")}`] : []
						];
						const url = `https://wa.me/919415112872?text=${encodeURIComponent(lines.join("\n"))}`;
						window.open(url, "_blank", "noopener,noreferrer");
						form.reset();
						toast.success("Opening WhatsApp — press Send to deliver your enquiry.");
					},
					className: "space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "name",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "name",
							name: "name",
							required: true,
							className: fieldClass,
							placeholder: "Your full name"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "phone",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "phone",
							name: "phone",
							required: true,
							type: "tel",
							className: fieldClass,
							placeholder: "+91"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "interest",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Product Interest"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "interest",
							name: "interest",
							className: fieldClass,
							defaultValue: "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "Select a category"
							}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c,
								children: c
							}, c))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "message",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "message",
							name: "message",
							rows: 4,
							className: fieldClass,
							placeholder: "Quantities, timelines, site location"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full bg-primary py-4 text-[10px] tracking-[0.32em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground",
							children: "Send on WhatsApp"
						})
					]
				})
			})]
		})
	});
}
function WhatsAppButton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "https://wa.me/919415112872?text=Hello%20Gupta%20Refractories%2C%20I%27d%20like%20an%20enquiry.",
		target: "_blank",
		rel: "noreferrer",
		"aria-label": "Enquire on WhatsApp",
		className: "fixed right-5 bottom-5 z-50 flex items-center gap-2 border border-border bg-card/90 px-4 py-3 text-[10px] tracking-[0.28em] uppercase shadow-lg backdrop-blur transition-colors hover:border-accent hover:text-accent",
		children: "WhatsApp"
	});
}
export { WhatsAppButton as i, CountUp as n, Reveal as r, Contact as t };
