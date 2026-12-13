import { o as __toESM } from "../_runtime.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Ut as notFound, _ as createFileRoute, b as useRouter, d as HeadContent, g as lazyRouteComponent, h as Outlet, p as createRouter, u as Scripts, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as toast, t as Toaster$1 } from "../_libs/sonner.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { l as Plus, n as Trash2, t as X, u as Minus } from "../_libs/lucide-react.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as TSS_SERVER_FUNCTION, i as createServerFn, o as getServerFnById, u as __exportAll } from "./server-CesTzqJy.mjs";
import { t as testimonials } from "./testimonials-BvGD7psq.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-CWi8pJqj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var prod_tiles_default = "/assets/prod-tiles-BCzMCrnP.jpg";
var prod_sanitary_default = "/assets/prod-sanitary-ClxsYM7C.jpg";
var prod_refractories_default = "/assets/prod-refractories-CWHEcWaN.jpg";
var prod_tanks_default = "/assets/prod-tanks-BfdiWV45.jpg";
var prod_boards_default = "/assets/prod-boards-aLClKRT0.jpg";
var prod_stone_default = "/assets/prod-stone-aaPU8h02.jpg";
var prod_paints_default = "/assets/prod-paints-CsiFtJLv.jpg";
var prod_cement_default = "/assets/prod-cement-qJYbMqMs.jpg";
/** Swatch values for the colour filter. */
var COLOR_SWATCHES = {
	Beige: "#d8c7ad",
	Ivory: "#f1e9dc",
	White: "#f8f7f4",
	Grey: "#9a9a97",
	Charcoal: "#3a3a3c",
	Black: "#141416",
	Brown: "#7a5a3c",
	Blue: "#4a6b86",
	Terracotta: "#b25f3d",
	Green: "#5d7a5f",
	Natural: "#c9b79b"
};
var slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var raw = [
	{
		slug: "tiles",
		name: "Tiles",
		blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike.",
		items: [
			{
				name: "Large-Format Porcelain Slabs",
				brand: "AGL Tiles",
				image: prod_tiles_default,
				badge: "new",
				price: 145,
				unit: "per sq ft",
				color: "Ivory",
				size: "800×1600 mm",
				finish: "Matt",
				description: "Seamless large-format porcelain for feature walls and continuous flooring, with rectified edges for near-invisible grout lines."
			},
			{
				name: "Glazed Vitrified Flooring",
				brand: "AGL Tiles",
				image: prod_tiles_default,
				price: 68,
				unit: "per sq ft",
				color: "Beige",
				size: "600×600 mm",
				finish: "Glossy",
				description: "A dependable glazed vitrified floor for living areas and offices — high gloss retention and easy upkeep."
			},
			{
				name: "Double-Charged Vitrified",
				brand: "Sona",
				image: prod_tiles_default,
				badge: "trending",
				price: 58,
				unit: "per sq ft",
				color: "Grey",
				size: "600×600 mm",
				finish: "Polished",
				description: "Twin-layer pressed body built for heavy footfall in corridors, showrooms and institutional projects."
			},
			{
				name: "Wall Tiles — Digital Print",
				brand: "Sona",
				image: prod_tiles_default,
				price: 42,
				unit: "per sq ft",
				color: "White",
				size: "300×600 mm",
				finish: "Satin",
				description: "High-definition digital prints for kitchens and bathrooms, with consistent shade batching."
			},
			{
				name: "Outdoor Anti-Skid Tiles",
				brand: "AGL Tiles",
				image: prod_stone_default,
				badge: "out_of_stock",
				price: 62,
				unit: "per sq ft",
				color: "Terracotta",
				size: "400×400 mm",
				finish: "Rustic",
				description: "Textured anti-skid body for balconies, ramps and open terraces exposed to rain."
			},
			{
				name: "Wood-Finish Planks",
				brand: "Sona",
				image: prod_tiles_default,
				price: 78,
				unit: "per sq ft",
				color: "Brown",
				size: "200×1200 mm",
				finish: "Wood Grain",
				description: "Plank-format porcelain with a natural timber grain — warmth of wood, upkeep of tile."
			}
		]
	},
	{
		slug: "sanitaryware",
		name: "Sanitaryware & CP Fittings",
		blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use.",
		items: [
			{
				name: "Wall-Hung Water Closet",
				brand: "Hindware Italian",
				image: prod_sanitary_default,
				badge: "trending",
				price: 12800,
				unit: "per piece",
				color: "White",
				finish: "Glossy Ceramic",
				description: "Rimless wall-hung pan with a concealed fixing system — quieter flush, easier cleaning."
			},
			{
				name: "Counter-Top Basins",
				brand: "Hindware Italian",
				image: prod_sanitary_default,
				price: 6400,
				unit: "per piece",
				color: "White",
				finish: "Glossy Ceramic",
				description: "Sculpted counter-top basin for vanity installations, with overflow and centre tap hole."
			},
			{
				name: "Single-Lever Basin Mixer",
				brand: "Hindware",
				image: prod_sanitary_default,
				price: 4200,
				unit: "per piece",
				color: "Grey",
				finish: "Chrome",
				description: "Ceramic-cartridge single-lever mixer with a 25-year chrome finish warranty from the brand."
			},
			{
				name: "Concealed Cistern Systems",
				brand: "Hindware Italian",
				image: prod_sanitary_default,
				badge: "coming_soon",
				price: 9800,
				unit: "per set",
				color: "White",
				finish: "Matt Plate",
				description: "In-wall cistern with dual-flush actuator plate for a flush, minimal bathroom wall."
			},
			{
				name: "Overhead Shower Sets",
				brand: "Hindware",
				image: prod_sanitary_default,
				price: 5600,
				unit: "per set",
				color: "Grey",
				finish: "Chrome",
				description: "Rain-pattern overhead shower with anti-scale silicone nozzles and swivel joint."
			},
			{
				name: "Health Faucets & Angle Valves",
				brand: "Hindware",
				image: prod_sanitary_default,
				price: 1250,
				unit: "per piece",
				color: "Grey",
				finish: "Chrome",
				description: "Brass-body health faucet and quarter-turn angle valves stocked in depth for site schedules."
			}
		]
	},
	{
		slug: "refractories",
		name: "Refractories",
		blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature.",
		items: [
			{
				name: "Induction Furnace Ramming Mass",
				brand: "Refractories",
				image: prod_refractories_default,
				badge: "trending",
				price: 26,
				unit: "per kg",
				color: "Natural",
				finish: "Silica",
				description: "High-purity silica ramming mass for induction furnace linings, graded for extended campaign life."
			},
			{
				name: "Blast Furnace Fire Bricks",
				brand: "Refractories",
				image: prod_refractories_default,
				price: 92,
				unit: "per brick",
				color: "Terracotta",
				size: "230×114×64 mm",
				finish: "Fired Clay",
				description: "Standard-shape fire brick for blast furnace and boiler linings with reliable refractoriness."
			},
			{
				name: "High-Alumina Bricks",
				brand: "Refractories",
				image: prod_refractories_default,
				price: 165,
				unit: "per brick",
				color: "Ivory",
				size: "230×114×76 mm",
				finish: "High Alumina",
				description: "60–70% alumina brick for high-abrasion, high-temperature zones."
			},
			{
				name: "Insulating Castables",
				brand: "Refractories",
				image: prod_refractories_default,
				price: 48,
				unit: "per kg",
				color: "Grey",
				finish: "Castable",
				description: "Low-density insulating castable for backup linings and irregular shapes cast on site."
			},
			{
				name: "Ceramic Fibre Blanket",
				brand: "Refractories",
				image: prod_refractories_default,
				badge: "new",
				price: 320,
				unit: "per sq m",
				color: "White",
				size: "25 mm thick",
				finish: "Fibre",
				description: "Lightweight ceramic fibre blanket for furnace doors, ducting and hot-face insulation."
			},
			{
				name: "Nozzles & Tundish Shapes",
				brand: "Refractories",
				image: prod_refractories_default,
				price: 1450,
				unit: "per piece",
				color: "Charcoal",
				finish: "Pressed Shape",
				description: "Precision-pressed nozzles and tundish shapes made to drawing for steel-melting shops."
			}
		]
	},
	{
		slug: "water-tanks",
		name: "Water Tanks",
		blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand.",
		items: [
			{
				name: "Triple-Layer 500 L",
				brand: "Storage",
				image: prod_tanks_default,
				price: 4200,
				unit: "per tank",
				color: "Black",
				size: "500 L",
				finish: "Triple Layer",
				description: "UV-stabilised triple-layer tank with a food-grade inner surface for rooftop storage."
			},
			{
				name: "Triple-Layer 1000 L",
				brand: "Storage",
				image: prod_tanks_default,
				price: 7400,
				unit: "per tank",
				color: "Black",
				size: "1000 L",
				finish: "Triple Layer",
				description: "The most-specified household capacity, with moulded lifting lugs and a threaded lid."
			},
			{
				name: "Four-Layer 2000 L",
				brand: "Storage",
				image: prod_tanks_default,
				badge: "new",
				price: 15200,
				unit: "per tank",
				color: "Blue",
				size: "2000 L",
				finish: "Four Layer",
				description: "Four-layer construction with a reflective middle layer that keeps stored water cooler."
			},
			{
				name: "Loft Tanks 200 L",
				brand: "Storage",
				image: prod_tanks_default,
				price: 2100,
				unit: "per tank",
				color: "Black",
				size: "200 L",
				finish: "Triple Layer",
				description: "Slim loft-profile tank sized to pass through standard doorways and sit above false ceilings."
			},
			{
				name: "Underground Tanks",
				brand: "Storage",
				image: prod_tanks_default,
				badge: "coming_soon",
				price: 22500,
				unit: "per tank",
				color: "Black",
				size: "3000 L",
				finish: "Reinforced",
				description: "Sump-grade underground tank with reinforced walls for buried installation."
			},
			{
				name: "Industrial 5000 L",
				brand: "Storage",
				image: prod_tanks_default,
				price: 36500,
				unit: "per tank",
				color: "Blue",
				size: "5000 L",
				finish: "Four Layer",
				description: "Bulk storage for industrial sheds, institutions and site water arrangements."
			}
		]
	},
	{
		slug: "boards",
		name: "Hilux & Hicem Boards",
		blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions.",
		items: [
			{
				name: "Hilux Calcium Silicate Board",
				brand: "Ramco",
				image: prod_boards_default,
				badge: "trending",
				price: 64,
				unit: "per sq ft",
				color: "Ivory",
				size: "8×4 ft · 8 mm",
				finish: "Smooth",
				description: "Asbestos-free calcium silicate board — dimensionally stable, fire-resistant and moisture-tolerant."
			},
			{
				name: "Hicem Fibre Cement Board",
				brand: "Ramco",
				image: prod_boards_default,
				price: 52,
				unit: "per sq ft",
				color: "Grey",
				size: "8×4 ft · 6 mm",
				finish: "Smooth",
				description: "Fibre cement board for ceilings and partitions where cost and durability both matter."
			},
			{
				name: "Ceiling Tiles & Grids",
				brand: "Ramco",
				image: prod_boards_default,
				price: 38,
				unit: "per sq ft",
				color: "White",
				size: "600×600 mm",
				finish: "Laminated",
				description: "Modular ceiling tiles with matching grid sections for offices and institutional interiors."
			},
			{
				name: "Dry-Wall Partition Board",
				brand: "Ramco",
				image: prod_boards_default,
				price: 58,
				unit: "per sq ft",
				color: "Ivory",
				size: "8×4 ft · 10 mm",
				finish: "Smooth",
				description: "Partition-grade board that screws directly onto steel framing for fast dry construction."
			},
			{
				name: "Exterior Cladding Planks",
				brand: "Ramco",
				image: prod_boards_default,
				badge: "out_of_stock",
				price: 96,
				unit: "per sq ft",
				color: "Brown",
				size: "8 ft plank",
				finish: "Wood Grain",
				description: "Weather-resistant cladding plank with a timber-grain face for exteriors and facades."
			},
			{
				name: "Wet-Area Backer Board",
				brand: "Ramco",
				image: prod_boards_default,
				price: 72,
				unit: "per sq ft",
				color: "Grey",
				size: "8×4 ft · 12 mm",
				finish: "Textured",
				description: "Tile backer board engineered for bathrooms, balconies and other permanently wet areas."
			}
		]
	},
	{
		slug: "ac-sheets",
		name: "AC Sheets",
		blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure.",
		items: [
			{
				name: "Corrugated AC Sheet 6 ft",
				brand: "Roofing",
				image: prod_boards_default,
				price: 640,
				unit: "per sheet",
				color: "Grey",
				size: "6 ft",
				finish: "Corrugated",
				description: "Standard corrugated roofing sheet for sheds and outhouses, cut to common rafter spacing."
			},
			{
				name: "Corrugated AC Sheet 10 ft",
				brand: "Roofing",
				image: prod_boards_default,
				price: 1060,
				unit: "per sheet",
				color: "Grey",
				size: "10 ft",
				finish: "Corrugated",
				description: "Longer-span sheet that reduces laps across warehouse and factory roofs."
			},
			{
				name: "Ridge Caps & Accessories",
				brand: "Roofing",
				image: prod_boards_default,
				price: 320,
				unit: "per piece",
				color: "Grey",
				finish: "Moulded",
				description: "Ridge caps, north-light adaptors and closing pieces to finish a sheet roof properly."
			},
			{
				name: "Northlight Curved Sheets",
				brand: "Roofing",
				image: prod_boards_default,
				badge: "coming_soon",
				price: 1450,
				unit: "per sheet",
				color: "Grey",
				finish: "Curved",
				description: "Curved north-light sheets for daylighting large industrial roof spans."
			},
			{
				name: "Sheet Fixing Hardware",
				brand: "Roofing",
				image: prod_boards_default,
				price: 24,
				unit: "per set",
				color: "Charcoal",
				finish: "Galvanised",
				description: "J-hooks, GI washers and bitumen seals — the hardware that keeps a roof leak-free."
			},
			{
				name: "Translucent Roof Panels",
				brand: "Roofing",
				image: prod_boards_default,
				badge: "new",
				price: 890,
				unit: "per sheet",
				color: "White",
				size: "6 ft",
				finish: "Translucent",
				description: "Matched-profile translucent panels that bring daylight into covered sheds."
			}
		]
	},
	{
		slug: "stone",
		name: "Kota Stone & Granite",
		blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations.",
		items: [
			{
				name: "Kota Blue Polished",
				brand: "Natural Stone",
				image: prod_stone_default,
				price: 48,
				unit: "per sq ft",
				color: "Blue",
				finish: "Polished",
				description: "Classic Kota blue limestone, mirror-polished for corridors and utility flooring."
			},
			{
				name: "Kota Brown Honed",
				brand: "Natural Stone",
				image: prod_stone_default,
				price: 42,
				unit: "per sq ft",
				color: "Brown",
				finish: "Honed",
				description: "Honed Kota brown with a soft matt surface and excellent slip behaviour."
			},
			{
				name: "Black Galaxy Granite",
				brand: "Natural Stone",
				image: prod_stone_default,
				badge: "trending",
				price: 210,
				unit: "per sq ft",
				color: "Black",
				finish: "Polished",
				description: "Premium Black Galaxy granite with fine golden flecks — countertops and feature cladding."
			},
			{
				name: "Granite Staircase Treads",
				brand: "Natural Stone",
				image: prod_stone_default,
				price: 165,
				unit: "per sq ft",
				color: "Grey",
				finish: "Polished",
				description: "Full-length treads and risers cut to your staircase drawing, with nosing options."
			},
			{
				name: "Elevation Cladding Stone",
				brand: "Natural Stone",
				image: prod_stone_default,
				price: 88,
				unit: "per sq ft",
				color: "Natural",
				finish: "Rough Split",
				description: "Split-face cladding stone for elevations, compound walls and landscape features."
			},
			{
				name: "Custom-Cut Countertops",
				brand: "Natural Stone",
				image: prod_stone_default,
				badge: "new",
				price: 240,
				unit: "per sq ft",
				color: "Charcoal",
				finish: "Polished",
				description: "Measured, cut and edge-finished countertops for kitchens and vanity units."
			}
		]
	},
	{
		slug: "pipes",
		name: "SWG & CI Pipes",
		blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects.",
		items: [
			{
				name: "SWG Pipe 100 mm",
				brand: "Drainage",
				image: prod_boards_default,
				price: 340,
				unit: "per metre",
				color: "Terracotta",
				size: "100 mm",
				finish: "Salt Glazed",
				description: "Salt-glazed stoneware pipe for external drainage lines with excellent chemical resistance."
			},
			{
				name: "SWG Pipe 150 mm",
				brand: "Drainage",
				image: prod_boards_default,
				price: 520,
				unit: "per metre",
				color: "Terracotta",
				size: "150 mm",
				finish: "Salt Glazed",
				description: "Larger-bore SWG pipe for main drainage runs and municipal connections."
			},
			{
				name: "CI Soil Pipe",
				brand: "Plumbing",
				image: prod_boards_default,
				price: 680,
				unit: "per metre",
				color: "Charcoal",
				size: "100 mm",
				finish: "Cast Iron",
				description: "Cast iron soil pipe for multi-storey stacks — quiet, rigid and long-lived."
			},
			{
				name: "CI Bends & Junctions",
				brand: "Plumbing",
				image: prod_boards_default,
				badge: "out_of_stock",
				price: 420,
				unit: "per piece",
				color: "Charcoal",
				finish: "Cast Iron",
				description: "Full range of CI bends, single and double junctions to complete a stack."
			},
			{
				name: "Gully Traps",
				brand: "Drainage",
				image: prod_boards_default,
				price: 380,
				unit: "per piece",
				color: "Terracotta",
				finish: "Salt Glazed",
				description: "Gully traps and inspection pieces for waste water entry into the drainage line."
			},
			{
				name: "Manhole Covers & Frames",
				brand: "Drainage",
				image: prod_boards_default,
				price: 2450,
				unit: "per set",
				color: "Charcoal",
				finish: "Cast Iron",
				description: "Load-rated manhole covers with frames for driveways, campuses and municipal roads."
			}
		]
	},
	{
		slug: "paints",
		name: "Paints",
		blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter.",
		items: [
			{
				name: "Royale Interior Emulsion",
				brand: "Asian Paints",
				image: prod_paints_default,
				badge: "trending",
				price: 1180,
				unit: "per 4 L",
				color: "Ivory",
				finish: "Luxury Sheen",
				description: "Premium interior emulsion with a rich sheen, low odour and excellent washability."
			},
			{
				name: "Apex Exterior Emulsion",
				brand: "Asian Paints",
				image: prod_paints_default,
				price: 1450,
				unit: "per 4 L",
				color: "White",
				finish: "Matt",
				description: "Exterior emulsion with dirt-resistant film and long-term shade retention through monsoons."
			},
			{
				name: "Primer & Undercoats",
				brand: "Asian Paints",
				image: prod_paints_default,
				price: 620,
				unit: "per 4 L",
				color: "White",
				finish: "Matt",
				description: "Interior and exterior primers that give the topcoat an even, well-bonded base."
			},
			{
				name: "Enamel & Wood Finishes",
				brand: "Asian Paints",
				image: prod_paints_default,
				price: 980,
				unit: "per 4 L",
				color: "Brown",
				finish: "Glossy",
				description: "Synthetic enamels and wood finishes for joinery, grills and metal work."
			},
			{
				name: "Waterproofing Range",
				brand: "Asian Paints",
				image: prod_paints_default,
				price: 1690,
				unit: "per 4 L",
				color: "Grey",
				finish: "Elastomeric",
				description: "Roof and wall waterproofing systems that bridge hairline cracks and stop damp ingress."
			},
			{
				name: "Texture & Designer Finishes",
				brand: "Asian Paints",
				image: prod_paints_default,
				badge: "new",
				price: 2250,
				unit: "per 4 L",
				color: "Beige",
				finish: "Textured",
				description: "Applied texture and designer finishes for accent walls, executed by trained applicators."
			}
		]
	},
	{
		slug: "cement",
		name: "Cement & Putty",
		blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules.",
		items: [
			{
				name: "WhiteMaxX White Cement",
				brand: "JK Cement",
				image: prod_cement_default,
				price: 640,
				unit: "per 25 kg",
				color: "White",
				finish: "White Cement",
				description: "High-whiteness cement for tile joints, decorative finishes and base coats."
			},
			{
				name: "WallMaxX Wall Putty",
				brand: "JK Cement",
				image: prod_cement_default,
				badge: "trending",
				price: 980,
				unit: "per 40 kg",
				color: "White",
				finish: "Putty",
				description: "White cement-based putty that gives plaster a smooth, paint-ready surface."
			},
			{
				name: "OPC 53 Grade Cement",
				brand: "JK Cement",
				image: prod_cement_default,
				price: 420,
				unit: "per 50 kg",
				color: "Grey",
				finish: "OPC 53",
				description: "High-strength OPC for structural concrete, columns and load-bearing members."
			},
			{
				name: "PPC Blended Cement",
				brand: "JK Cement",
				image: prod_cement_default,
				price: 390,
				unit: "per 50 kg",
				color: "Grey",
				finish: "PPC",
				description: "Blended cement with better workability and durability for masonry and plaster."
			},
			{
				name: "Tile Adhesive",
				brand: "JK Cement",
				image: prod_cement_default,
				badge: "coming_soon",
				price: 560,
				unit: "per 20 kg",
				color: "Grey",
				finish: "Adhesive",
				description: "Polymer-modified adhesive for large-format tiles and tile-over-tile applications."
			},
			{
				name: "Water-Proof Compound",
				brand: "JK Cement",
				image: prod_cement_default,
				price: 310,
				unit: "per 5 L",
				color: "Charcoal",
				finish: "Liquid",
				description: "Integral waterproofing compound added at the mixer for slabs, sumps and plaster."
			}
		]
	}
];
var decorate = (c) => ({
	slug: c.slug,
	name: c.name,
	blurb: c.blurb,
	items: c.items.map((i) => ({
		...i,
		slug: slugify(i.name),
		categorySlug: c.slug,
		categoryName: c.name
	}))
});
var categories = raw.map(decorate);
var allProducts = categories.flatMap((c) => c.items);
function getCategory(slug) {
	return categories.find((c) => c.slug === slug);
}
/** Virtual, badge-driven collections that behave like categories. */
var collections = [{
	slug: "trending",
	name: "Trending Choices",
	blurb: "What Jhansi is specifying most this season, across every counter we stock.",
	items: allProducts.filter((i) => i.badge === "trending")
}, {
	slug: "new",
	name: "New Arrivals",
	blurb: "Freshly landed ranges — newly added to our shelves and site schedules.",
	items: allProducts.filter((i) => i.badge === "new")
}];
function getCollection(slug) {
	return collections.find((c) => c.slug === slug) ?? getCategory(slug);
}
function getProduct(categorySlug, productSlug) {
	const inCategory = getCategory(categorySlug)?.items.find((i) => i.slug === productSlug);
	if (inCategory) return inCategory;
	return allProducts.find((i) => i.slug === productSlug);
}
/**
* Public site URL used for canonical links, sitemap and structured data.
* Set VITE_SITE_URL in Vercel (e.g. https://www.guptarefractories.co.in).
*/
var SITE_URL = ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SITE_URL": "https://www.guptarefractories.co.in"
}["VITE_SITE_URL"] || "https://www.guptarefractories.co.in").replace(/\/+$/, "");
var SITE_NAME = "Gupta Refractories";
var DEFAULT_OG_IMAGE = `${SITE_URL}/logo.jpg`;
var absoluteUrl = (path) => /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
var canonicalLink = (path) => ({
	rel: "canonical",
	href: absoluteUrl(path)
});
var jsonLd = (data) => ({
	type: "application/ld+json",
	children: JSON.stringify(data)
});
var localBusinessSchema = {
	"@context": "https://schema.org",
	"@type": "HomeImprovementStore",
	"@id": `${SITE_URL}/#business`,
	name: SITE_NAME,
	alternateName: "Gupta Refractories, Gandhi Groups",
	url: SITE_URL,
	logo: `${SITE_URL}/logo.jpg`,
	image: `${SITE_URL}/logo.jpg`,
	telephone: "+91-94151-12872",
	description: "Authorized distributor of tiles, sanitaryware, paints, cement, boards and industrial refractories in Jhansi, Uttar Pradesh.",
	foundingDate: "2001",
	priceRange: "₹₹",
	address: {
		"@type": "PostalAddress",
		streetAddress: "Unnao Balaji Road",
		addressLocality: "Jhansi",
		addressRegion: "Uttar Pradesh",
		postalCode: "284002",
		addressCountry: "IN"
	},
	areaServed: [
		"Jhansi",
		"Bundelkhand",
		"Uttar Pradesh"
	],
	brand: [
		"AGL Tiles",
		"Hindware",
		"Sona",
		"Asian Paints",
		"JK Cement",
		"Ramco"
	].map((name) => ({
		"@type": "Brand",
		name
	}))
};
var productSchema = (p, path) => ({
	"@context": "https://schema.org",
	"@type": "Product",
	name: p.name,
	description: p.description,
	image: absoluteUrl(p.image),
	brand: {
		"@type": "Brand",
		name: p.brand
	},
	category: p.categoryName,
	url: absoluteUrl(path),
	...p.price ? { offers: {
		"@type": "Offer",
		price: p.price,
		priceCurrency: "INR",
		url: absoluteUrl(path),
		seller: {
			"@type": "Organization",
			name: SITE_NAME
		},
		availability: p.badge === "out_of_stock" ? "https://schema.org/OutOfStock" : p.badge === "coming_soon" ? "https://schema.org/PreOrder" : "https://schema.org/InStock"
	} } : {}
});
var breadcrumbSchema = (items) => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: items.map((it, i) => ({
		"@type": "ListItem",
		position: i + 1,
		name: it.name,
		item: absoluteUrl(it.path)
	}))
});
var CartContext = (0, import_react.createContext)(void 0);
function CartProvider({ children }) {
	const [items, setItems] = (0, import_react.useState)([]);
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined") {
			const stored = sessionStorage.getItem("gupta_cart");
			if (stored) try {
				setItems(JSON.parse(stored));
			} catch (e) {
				console.error("Failed to load cart", e);
			}
		}
	}, []);
	const saveCart = (newItems) => {
		setItems(newItems);
		if (typeof window !== "undefined") sessionStorage.setItem("gupta_cart", JSON.stringify(newItems));
	};
	const addToCart = (product, quantity = 1) => {
		if (product.badge === "out_of_stock" || product.badge === "coming_soon") {
			toast.error("This product is currently unavailable.");
			return;
		}
		const existingIndex = items.findIndex((i) => i.product.slug === product.slug);
		let newItems = [...items];
		if (existingIndex > -1) newItems[existingIndex].quantity += quantity;
		else newItems.push({
			product,
			quantity
		});
		saveCart(newItems);
		toast.success(`Added ${product.name} to quotation list.`);
	};
	const removeFromCart = (productSlug) => {
		const newItems = items.filter((i) => i.product.slug !== productSlug);
		saveCart(newItems);
	};
	const updateQuantity = (productSlug, quantity) => {
		if (quantity <= 0) {
			removeFromCart(productSlug);
			return;
		}
		const newItems = items.map((i) => i.product.slug === productSlug ? {
			...i,
			quantity
		} : i);
		saveCart(newItems);
	};
	const clearCart = () => {
		saveCart([]);
	};
	const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartContext.Provider, {
		value: {
			items,
			addToCart,
			removeFromCart,
			updateQuantity,
			clearCart,
			cartCount,
			isOpen,
			setIsOpen
		},
		children
	});
}
function useCart() {
	const context = (0, import_react.useContext)(CartContext);
	if (!context) throw new Error("useCart must be used within a CartProvider");
	return context;
}
var styles_default = "/assets/styles-_SdxoxgL.css";
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var gallery_1_default = "/assets/gallery-1-DSet6Iyi.jpg";
var gallery_2_default = "/assets/gallery-2-CIbFuLRw.jpg";
var hero_showroom_default = "/assets/hero-showroom-BGjVRq5H.jpg";
var defaultShots = [
	{
		id: "default-0",
		src: gallery_1_default,
		alt: "Warehouse aisle stocked with tiles and stone slabs"
	},
	{
		id: "default-1",
		src: hero_showroom_default,
		alt: "Showroom display of large-format slabs"
	},
	{
		id: "default-2",
		src: gallery_2_default,
		alt: "Completed institutional facade clad in tile and granite"
	},
	{
		id: "default-3",
		src: prod_tiles_default,
		alt: "Installed marble-look porcelain flooring"
	},
	{
		id: "default-4",
		src: prod_stone_default,
		alt: "Kota stone and granite slab detail"
	},
	{
		id: "default-5",
		src: prod_sanitary_default,
		alt: "Italian collection sanitaryware installation"
	}
];
var defaultPartners = [
	{
		name: "AGL Tiles",
		logoUrl: ""
	},
	{
		name: "Hindware",
		logoUrl: ""
	},
	{
		name: "Sona",
		logoUrl: ""
	},
	{
		name: "Asian Paints",
		logoUrl: ""
	},
	{
		name: "JK Cement",
		logoUrl: ""
	},
	{
		name: "Ramco (Hicem/Hilux)",
		logoUrl: ""
	}
];
var defaultDbCategories = [
	{
		slug: "tiles",
		name: "Tiles",
		blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike."
	},
	{
		slug: "sanitaryware",
		name: "Sanitaryware & CP Fittings",
		blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use."
	},
	{
		slug: "refractories",
		name: "Refractories",
		blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature."
	},
	{
		slug: "water-tanks",
		name: "Water Tanks",
		blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand."
	},
	{
		slug: "boards",
		name: "Hilux & Hicem Boards",
		blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions."
	},
	{
		slug: "ac-sheets",
		name: "AC Sheets",
		blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure."
	},
	{
		slug: "stone",
		name: "Kota Stone & Granite",
		blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations."
	},
	{
		slug: "pipes",
		name: "SWG & CI Pipes",
		blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects."
	},
	{
		slug: "paints",
		name: "Paints",
		blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter."
	},
	{
		slug: "cement",
		name: "Cement & Putty",
		blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules."
	}
];
function readLocalJson(key) {
	if (typeof window === "undefined") return null;
	const raw = localStorage.getItem(key);
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch (err) {
		console.error(`Failed to parse localStorage key "${key}"`, err);
		return null;
	}
}
var fetchProductsServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("2ce88e0e02dcc291d2ee595981e24eefb2a6864d27ec7aa541dffb170ea68bd6"));
var fetchCategoriesServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("45837a9b0bbf684060ef3424a1b52027a54d18242980a39ac1d8fc540a82b55e"));
var fetchTestimonialsServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("791caeb2243a088b1a39d9701c429875ad2a169b4e539b8b6cc3bf0005341258"));
var fetchGalleryServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("444b789d4ee5e3eb55eab7db8a9786bae95dfa6ef7f3ec270a24625522f3ba74"));
var fetchPartnersServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("9b02a8d6fa23d831c228bd7b253b9f9380a370b8594df60192c2eb02a336f6ad"));
var submitQuoteServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("0c6225067bd51c3e21b44e1c05f22636ba8c17fd8b38a261d04c1c4ddfa708f2"));
var getAdminSessionServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("7fc6461e0c05639dabf433c92c007294149306f2ad8e028520df87656ac009ed"));
var loginAdminServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("d76830f0bcc9bd5c196f84cf89629a032c3912d54d7cf86b56b5020b9b1c5d7b"));
var logoutAdminServerFn = createServerFn({ method: "POST" }).handler(createSsrRpc("872bc8348b5e5987e10aa1bfea0272f8d75852161ccd2bc02d45857e38d4a72a"));
var saveProductServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("2d7bd190a0da5d8bb4a927ec0038f86318c96183028d0f0bea3a72d32563cfbf"));
var deleteProductServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("5a6c3a59562d8bfa5ca42578e8bf9e2b1be8601020e3180e44813eb1d2d22d19"));
var saveCategoryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("455605b7203116353f5e024c8191d62dcced60476f81a778f00fe5e12bf690b5"));
var saveTestimonialServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("8087385297111c22922400eed6eacd5c94294298a644b944c93ab140868c2a44"));
var deleteTestimonialServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("46ec334e087b885f094c60633163fdc23aac1fd46da657b8589ced8f567b613e"));
var saveGalleryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("295659c144667ef28efb1fb1e34892feed1928cde1301f77e95cfbaa258423e6"));
var deleteGalleryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("bb91d0bfe1d5d827855f12cedbeb27b46eeb1182cbaf0eb1f7af2b82279ca241"));
var savePartnerServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("83a444206893bd2df97b246e7226c81a95bf52c42cf39f60ffd97205b839adc8"));
var deletePartnerServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("852ad86ee7071574f30dfbf94299837c45d85a4caf0f7bd4e31110bac2dddc67"));
async function getProducts() {
	try {
		const res = await fetchProductsServerFn();
		if (res.configured) {
			const deletedSet = new Set(res.deletedSlugs ?? []);
			const dbBySlug = new Map((res.items ?? []).map((p) => [p.slug, p]));
			const merged = [];
			for (const base of allProducts) {
				if (deletedSet.has(base.slug)) {
					dbBySlug.delete(base.slug);
					continue;
				}
				const override = dbBySlug.get(base.slug);
				if (override) {
					merged.push(override);
					dbBySlug.delete(base.slug);
				} else merged.push(base);
			}
			for (const added of dbBySlug.values()) merged.push(added);
			return merged;
		}
	} catch (err) {
		console.error("Error loading products from MongoDB, falling back:", err);
	}
	return readLocalJson("gupta_products") ?? allProducts;
}
async function saveQuoteRequest(quote) {
	try {
		if (!(await submitQuoteServerFn({ data: quote })).configured && typeof window !== "undefined") {
			const existing = readLocalJson("gupta_quotes") ?? [];
			existing.push({
				...quote,
				id: crypto.randomUUID(),
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			localStorage.setItem("gupta_quotes", JSON.stringify(existing));
		}
		return { error: null };
	} catch (err) {
		return { error: err instanceof Error ? err : /* @__PURE__ */ new Error("Failed to save quote request") };
	}
}
async function getTestimonials() {
	try {
		const res = await fetchTestimonialsServerFn();
		if (res.configured) {
			if (res.items && res.items.length > 0) return res.items;
			return testimonials;
		}
	} catch (err) {
		console.error("Error loading testimonials from MongoDB, falling back:", err);
	}
	return readLocalJson("gupta_testimonials") ?? testimonials;
}
async function getGallery() {
	try {
		const res = await fetchGalleryServerFn();
		if (res.configured) {
			const deletedSet = new Set(res.deletedDefaultIds ?? []);
			const dbById = new Map((res.items ?? []).filter((g) => Boolean(g.id)).map((g) => [g.id, g]));
			const merged = [];
			for (const base of defaultShots) {
				if (base.id && deletedSet.has(base.id)) {
					dbById.delete(base.id);
					continue;
				}
				const override = base.id ? dbById.get(base.id) : void 0;
				if (override && base.id) {
					merged.push(override);
					dbById.delete(base.id);
				} else merged.push(base);
			}
			for (const added of dbById.values()) merged.push(added);
			return merged;
		}
	} catch (err) {
		console.error("Error loading gallery from MongoDB, falling back:", err);
	}
	return readLocalJson("gupta_gallery") ?? defaultShots;
}
async function getPartners() {
	try {
		const res = await fetchPartnersServerFn();
		if (res.configured) {
			if (res.items && res.items.length > 0) return res.items;
			return defaultPartners;
		}
	} catch (err) {
		console.error("Error loading partners from MongoDB, falling back:", err);
	}
	return readLocalJson("gupta_partners") ?? defaultPartners;
}
async function getCategories() {
	try {
		const res = await fetchCategoriesServerFn();
		if (res.configured) {
			if (res.items && res.items.length > 0) return res.items;
			return defaultDbCategories;
		}
	} catch (err) {
		console.error("Error loading categories from MongoDB, falling back:", err);
	}
	return readLocalJson("gupta_categories") ?? defaultDbCategories;
}
async function saveCategory(category, isDelete = false) {
	await saveCategoryServerFn({ data: {
		category,
		isDelete
	} });
}
async function getAdminSession() {
	return getAdminSessionServerFn();
}
async function loginAdmin(username, password) {
	return loginAdminServerFn({ data: {
		username,
		password
	} });
}
async function logoutAdmin() {
	await logoutAdminServerFn();
}
async function saveProduct(input) {
	await saveProductServerFn({ data: input });
}
async function deleteProduct(slug) {
	await deleteProductServerFn({ data: {
		slug,
		isDefaultSlug: allProducts.some((p) => p.slug === slug)
	} });
}
async function saveTestimonial(input) {
	await saveTestimonialServerFn({ data: input });
}
async function deleteTestimonial(id) {
	await deleteTestimonialServerFn({ data: { id } });
}
async function saveGalleryItem(input) {
	await saveGalleryServerFn({ data: input });
}
async function deleteGalleryItem(id) {
	await deleteGalleryServerFn({ data: { id } });
}
async function savePartner(input) {
	await savePartnerServerFn({ data: input });
}
async function deletePartner(id) {
	await deletePartnerServerFn({ data: { id } });
}
function CartDrawer() {
	const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, clearCart } = useCart();
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		phone: "",
		email: "",
		delivery_location: "",
		notes: ""
	});
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (items.length === 0) {
			toast.error("Your cart is empty.");
			return;
		}
		setSubmitting(true);
		try {
			const cartItemsSummary = items.map((item) => ({
				product_slug: item.product.slug,
				product_name: item.product.name,
				brand: item.product.brand,
				quantity: item.quantity,
				price: item.product.price || 0
			}));
			const { error } = await saveQuoteRequest({
				...formData,
				cart_items: cartItemsSummary
			});
			if (error) throw error;
			toast.success("Quote request submitted successfully! We will get in touch with you shortly.");
			clearCart();
			setIsOpen(false);
			setFormData({
				name: "",
				phone: "",
				email: "",
				delivery_location: "",
				notes: ""
			});
		} catch (err) {
			console.error("Failed to submit quote request", err);
			toast.error("Failed to submit quote request. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: isOpen,
		onOpenChange: setIsOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: "right",
			className: "w-full sm:max-w-md bg-ink text-cream border-cream/10 overflow-y-auto no-scrollbar",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
				className: "border-b border-cream/10 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "text-xl font-serif text-cream",
					children: "Request a Quote"
				})
			}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center py-20 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-cream/50",
					children: "Your cart is empty"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setIsOpen(false),
					className: "mt-4 border border-accent text-accent px-4 py-2 text-xs tracking-wider uppercase hover:bg-accent/10 transition-colors",
					children: "Browse Products"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col h-full justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto py-4 space-y-4 no-scrollbar max-h-[40vh]",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4 border-b border-cream/5 pb-4 items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.product.image,
								alt: item.product.name,
								className: "w-16 h-16 object-cover bg-muted rounded"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-serif truncate",
										children: item.product.name
									}),
									item.product.size && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-cream/40 mt-0.5",
										children: item.product.size
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-accent mt-1",
										children: "Price on Request"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center border border-cream/20 rounded",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => updateQuantity(item.product.slug, item.quantity - 1),
											className: "p-1 hover:bg-cream/10 text-cream/60 transition-colors",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 text-xs",
											children: item.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => updateQuantity(item.product.slug, item.quantity + 1),
											className: "p-1 hover:bg-cream/10 text-cream/60 transition-colors",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => removeFromCart(item.product.slug),
									className: "text-red-400 hover:text-red-300 transition-colors p-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})]
							})
						]
					}, item.product.slug))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "border-t border-cream/10 pt-4 space-y-4 pb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm tracking-[0.2em] text-accent uppercase font-medium",
							children: "Contact Details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
							children: "Full Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: formData.name,
							onChange: (e) => setFormData({
								...formData,
								name: e.target.value
							}),
							placeholder: "John Doe",
							className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
								children: "Phone Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: formData.phone,
								onChange: (e) => setFormData({
									...formData,
									phone: e.target.value
								}),
								placeholder: "+91 98765 43210",
								className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
								children: "Email Address"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								required: true,
								value: formData.email,
								onChange: (e) => setFormData({
									...formData,
									email: e.target.value
								}),
								placeholder: "john@example.com",
								className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
							children: "Delivery Location"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: formData.delivery_location,
							onChange: (e) => setFormData({
								...formData,
								delivery_location: e.target.value
							}),
							placeholder: "Jhansi, UP",
							className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
							children: "Notes / Instructions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: formData.notes,
							onChange: (e) => setFormData({
								...formData,
								notes: e.target.value
							}),
							placeholder: "Specify sizes, attributes, or delivery requirements...",
							rows: 2,
							className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full py-3 bg-accent hover:bg-accent/90 disabled:bg-accent/40 text-ink font-semibold tracking-widest text-xs uppercase transition-colors",
							children: submitting ? "Submitting Request..." : "Request a Quote"
						})
					]
				})]
			})]
		})
	});
}
function CustomCursor() {
	const dotRef = (0, import_react.useRef)(null);
	const ringRef = (0, import_react.useRef)(null);
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const [isHovered, setIsHovered] = (0, import_react.useState)(false);
	const [isSceneHovered, setIsSceneHovered] = (0, import_react.useState)(false);
	const [isClicking, setIsClicking] = (0, import_react.useState)(false);
	const [isTouch, setIsTouch] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
			setIsTouch(true);
			return;
		}
		document.body.classList.add("has-custom-cursor");
		let mouseX = -100;
		let mouseY = -100;
		let ringX = -100;
		let ringY = -100;
		let rafId;
		const onMouseMove = (e) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
			if (!isVisible) setIsVisible(true);
			if (dotRef.current) dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
			const target = e.target;
			if (target) {
				const interactive = Boolean(target.closest("a, button, [role=\"button\"], input, select, textarea, .cursor-pointer, [data-interactive=\"true\"]"));
				setIsHovered(interactive);
				const in3D = Boolean(target.closest("canvas, #top, .hero-sweep"));
				setIsSceneHovered(in3D && !interactive);
			}
		};
		const onMouseDown = () => setIsClicking(true);
		const onMouseUp = () => setIsClicking(false);
		const onMouseLeave = () => setIsVisible(false);
		const onMouseEnter = () => setIsVisible(true);
		const render = () => {
			const lerpFactor = .18;
			ringX += (mouseX - ringX) * lerpFactor;
			ringY += (mouseY - ringY) * lerpFactor;
			if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
			rafId = requestAnimationFrame(render);
		};
		window.addEventListener("mousemove", onMouseMove, { passive: true });
		window.addEventListener("mousedown", onMouseDown);
		window.addEventListener("mouseup", onMouseUp);
		document.documentElement.addEventListener("mouseleave", onMouseLeave);
		document.documentElement.addEventListener("mouseenter", onMouseEnter);
		rafId = requestAnimationFrame(render);
		return () => {
			document.body.classList.remove("has-custom-cursor");
			window.removeEventListener("mousemove", onMouseMove);
			window.removeEventListener("mousedown", onMouseDown);
			window.removeEventListener("mouseup", onMouseUp);
			document.documentElement.removeEventListener("mouseleave", onMouseLeave);
			document.documentElement.removeEventListener("mouseenter", onMouseEnter);
			cancelAnimationFrame(rafId);
		};
	}, [isVisible]);
	if (isTouch) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: ringRef,
			className: "will-change-transform absolute -top-4 -left-4 flex items-center justify-center transition-[width,height,border-color,background-color] duration-200 ease-out",
			style: {
				width: isClicking ? 26 : isHovered ? 52 : isSceneHovered ? 62 : 36,
				height: isClicking ? 26 : isHovered ? 52 : isSceneHovered ? 62 : 36,
				marginLeft: isClicking ? 3 : isHovered ? -10 : isSceneHovered ? -15 : -2,
				marginTop: isClicking ? 3 : isHovered ? -10 : isSceneHovered ? -15 : -2
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `size-full rounded-full transition-all duration-200 backdrop-blur-[1px] relative flex items-center justify-center ${isClicking ? "border-2 border-accent bg-accent/25 scale-90" : isHovered ? "border border-emerald-400/70 bg-emerald-400/10 shadow-[0_0_15px_rgba(110,231,183,0.3)]" : isSceneHovered ? "border border-amber-300/50 bg-amber-400/5 shadow-[0_0_12px_rgba(245,208,115,0.25)]" : "border border-cream/40 bg-cream/5 shadow-[0_0_8px_rgba(245,241,232,0.15)]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-cream/60 rounded-full" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-cream/60 rounded-full" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 -left-1 -translate-y-1/2 h-1 w-0.5 bg-cream/60 rounded-full" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 -right-1 -translate-y-1/2 h-1 w-0.5 bg-cream/60 rounded-full" }),
					isSceneHovered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[7px] tracking-[0.24em] text-amber-200/80 uppercase select-none",
						children: "3D"
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: dotRef,
			className: "will-change-transform absolute -top-1 -left-1 size-2 rounded-full transition-transform duration-75 ease-out",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `size-full rounded-full transition-all duration-150 ${isClicking ? "bg-accent scale-125 shadow-[0_0_8px_var(--gold)]" : isHovered ? "bg-emerald-300 scale-75 shadow-[0_0_6px_rgba(110,231,183,0.8)]" : "bg-cream shadow-[0_0_6px_rgba(255,255,255,0.8)]"}` })
		})]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$6 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Gupta Refractories — Gandhi Groups, Since 2001" },
			{
				name: "description",
				content: "Gupta Refractories, Jhansi — two decades of trusted distribution in tiles, sanitaryware, refractories and building materials."
			},
			{
				name: "author",
				content: "Gupta Refractories"
			},
			{
				property: "og:title",
				content: "Gupta Refractories — Gandhi Groups, Since 2001"
			},
			{
				property: "og:description",
				content: "Gupta Refractories, Jhansi — two decades of trusted distribution in tiles, sanitaryware, refractories and building materials."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: SITE_NAME
			},
			{
				property: "og:locale",
				content: "en_IN"
			},
			{
				property: "og:image",
				content: DEFAULT_OG_IMAGE
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: DEFAULT_OG_IMAGE
			},
			{
				name: "geo.region",
				content: "IN-UP"
			},
			{
				name: "geo.placename",
				content: "Jhansi"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "any"
			},
			{
				rel: "icon",
				href: "/icon-48.png",
				type: "image/png",
				sizes: "48x48"
			},
			{
				rel: "icon",
				href: "/icon-96.png",
				type: "image/png",
				sizes: "96x96"
			},
			{
				rel: "icon",
				href: "/icon-192.png",
				type: "image/png",
				sizes: "192x192"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$6.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CartProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomCursor, {})
		] })
	});
}
var $$splitComponentImporter$3 = () => import("./routes-D8aPTx1t.mjs");
var title = "Gupta Refractories, Jhansi — Tiles, Sanitaryware & Refractories";
var description = "Authorized distributor since 2001 of AGL Tiles, Hindware, Sona, Asian Paints, JK Cement and Ramco boards — plus industrial refractories, in Jhansi, Uttar Pradesh.";
var Route$5 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:url",
				content: absoluteUrl("/")
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			}
		],
		links: [canonicalLink("/")],
		scripts: [jsonLd(localBusinessSchema)]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin-CSVmeZqC.mjs");
var Route$4 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Admin — Gupta Refractories" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var Route$3 = createFileRoute("/robots.txt")({ server: { handlers: { GET: () => new Response(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } }) } } });
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var Route$2 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const [cats, products] = await Promise.all([getCategories(), getProducts()]);
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const body = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n" + [
		{
			loc: `${SITE_URL}/`,
			priority: "1.0"
		},
		...cats.map((c) => ({
			loc: `${SITE_URL}/products/${c.slug}`,
			priority: "0.8"
		})),
		...products.map((p) => ({
			loc: `${SITE_URL}/products/${p.categorySlug}/${p.slug}`,
			priority: "0.6"
		}))
	].map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join("\n") + `\n</urlset>\n`;
	return new Response(body, { headers: {
		"Content-Type": "application/xml; charset=utf-8",
		"Cache-Control": "public, max-age=0, s-maxage=3600"
	} });
} } } });
var $$splitComponentImporter$1 = () => import("./products._category-C9Q0ivE0.mjs");
var Route$1 = createFileRoute("/products/$category")({
	loader: async ({ params }) => {
		const matched = (await getCategories()).find((c) => c.slug === params.category);
		if (matched) return { category: {
			slug: matched.slug,
			name: matched.name,
			blurb: matched.blurb || "",
			items: []
		} };
		const { getCollection } = await import("./products-CENmhXOO.mjs");
		const coll = getCollection(params.category);
		if (!coll) throw notFound();
		return { category: coll };
	},
	head: ({ loaderData, params, matches }) => {
		const isLeaf = !matches.some((m) => m.routeId === "/products/$category/$product");
		const path = `/products/${params.category}`;
		const name = loaderData?.category.name ?? "Products";
		const title = `${name} — Gupta Refractories, Jhansi`;
		const description = loaderData?.category.blurb ?? "Building materials and industrial refractories distributed from Jhansi since 2001.";
		return {
			meta: [
				{ title },
				{
					name: "description",
					content: description
				},
				{
					property: "og:title",
					content: title
				},
				{
					property: "og:description",
					content: description
				},
				{
					property: "og:type",
					content: "website"
				},
				{
					property: "og:url",
					content: absoluteUrl(path)
				},
				{
					property: "og:site_name",
					content: SITE_NAME
				},
				{
					name: "twitter:card",
					content: "summary_large_image"
				},
				{
					name: "twitter:title",
					content: title
				},
				{
					name: "twitter:description",
					content: description
				}
			],
			links: isLeaf ? [canonicalLink(path)] : [],
			scripts: isLeaf ? [jsonLd(breadcrumbSchema([{
				name: "Home",
				path: "/"
			}, {
				name,
				path
			}]))] : []
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./products._category._product-B_K6lQYA.mjs");
var Route = createFileRoute("/products/$category/$product")({
	loader: async ({ params }) => {
		const product = (await getProducts()).find((p) => p.categorySlug === params.category && p.slug === params.product);
		if (!product) {
			const staticProduct = getProduct(params.category, params.product);
			if (!staticProduct) throw notFound();
			return { product: staticProduct };
		}
		return { product };
	},
	head: ({ loaderData, params }) => {
		const product = loaderData?.product;
		const path = `/products/${params.category}/${params.product}`;
		const title = `${product?.name ?? "Product Detail"} — Gupta Refractories, Jhansi`;
		const description = product?.description ?? "Building materials and industrial refractories from Gupta Refractories, Jhansi.";
		const image = product?.image ? absoluteUrl(product.image) : void 0;
		return {
			meta: [
				{ title },
				{
					name: "description",
					content: description
				},
				{
					property: "og:title",
					content: title
				},
				{
					property: "og:description",
					content: description
				},
				{
					property: "og:type",
					content: "product"
				},
				{
					property: "og:url",
					content: absoluteUrl(path)
				},
				{
					property: "og:site_name",
					content: SITE_NAME
				},
				...image ? [{
					property: "og:image",
					content: image
				}, {
					name: "twitter:image",
					content: image
				}] : [],
				{
					name: "twitter:card",
					content: "summary_large_image"
				},
				{
					name: "twitter:title",
					content: title
				},
				{
					name: "twitter:description",
					content: description
				}
			],
			links: [canonicalLink(path)],
			scripts: product ? [jsonLd(productSchema(product, path)), jsonLd(breadcrumbSchema([
				{
					name: "Home",
					path: "/"
				},
				{
					name: product.categoryName,
					path: `/products/${params.category}`
				},
				{
					name: product.name,
					path
				}
			]))] : []
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$6
});
var AdminRoute = Route$4.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$6
});
var RobotsDottxtRoute = Route$3.update({
	id: "/robots.txt",
	path: "/robots.txt",
	getParentRoute: () => Route$6
});
var SitemapDotxmlRoute = Route$2.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$6
});
var ProductsCategoryRoute = Route$1.update({
	id: "/products/$category",
	path: "/products/$category",
	getParentRoute: () => Route$6
});
var ProductsCategoryRouteChildren = { ProductsCategoryProductRoute: Route.update({
	id: "/$product",
	path: "/$product",
	getParentRoute: () => ProductsCategoryRoute
}) };
var rootRouteChildren = {
	IndexRoute,
	AdminRoute,
	RobotsDottxtRoute,
	SitemapDotxmlRoute,
	ProductsCategoryRoute: ProductsCategoryRoute._addFileChildren(ProductsCategoryRouteChildren)
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { COLOR_SWATCHES as C, collections as E, getCollection as O, useCart as S, categories as T, saveGalleryItem as _, deletePartner as a, saveTestimonial as b, getAdminSession as c, getPartners as d, getProducts as f, saveCategory as g, logoutAdmin as h, deleteGalleryItem as i, getCategories as l, loginAdmin as m, Route as n, deleteProduct as o, getTestimonials as p, Route$1 as r, deleteTestimonial as s, router_exports as t, getGallery as u, savePartner as v, hero_showroom_default as x, saveProduct as y };
