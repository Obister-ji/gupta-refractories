import tiles from "@/assets/prod-tiles.jpg";
import sanitary from "@/assets/prod-sanitary.jpg";
import refractories from "@/assets/prod-refractories.jpg";
import tanks from "@/assets/prod-tanks.jpg";
import boards from "@/assets/prod-boards.jpg";
import stone from "@/assets/prod-stone.jpg";
import paints from "@/assets/prod-paints.jpg";
import cement from "@/assets/prod-cement.jpg";

export type ProductBadge = "new" | "trending" | "out_of_stock" | "coming_soon";

export type ProductInput = {
  name: string;
  brand: string;
  image: string;
  badge?: ProductBadge;
  /** Indicative counter price in INR. */
  price?: number;
  unit?: string;
  color?: string;
  size?: string;
  finish?: string;
  description?: string;
};

export type Product = ProductInput & {
  id?: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
};

export type CategoryInput = {
  slug: string;
  name: string;
  blurb: string;
  items: ProductInput[];
};

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  items: Product[];
};

/** Swatch values for the colour filter. */
export const COLOR_SWATCHES: Record<string, string> = {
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
  Natural: "#c9b79b",
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const raw: CategoryInput[] = [
  {
    slug: "tiles",
    name: "Tiles",
    blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike.",
    items: [
      { name: "Large-Format Porcelain Slabs", brand: "AGL Tiles", image: tiles, badge: "new", price: 145, unit: "per sq ft", color: "Ivory", size: "800×1600 mm", finish: "Matt", description: "Seamless large-format porcelain for feature walls and continuous flooring, with rectified edges for near-invisible grout lines." },
      { name: "Glazed Vitrified Flooring", brand: "AGL Tiles", image: tiles, price: 68, unit: "per sq ft", color: "Beige", size: "600×600 mm", finish: "Glossy", description: "A dependable glazed vitrified floor for living areas and offices — high gloss retention and easy upkeep." },
      { name: "Double-Charged Vitrified", brand: "Sona", image: tiles, badge: "trending", price: 58, unit: "per sq ft", color: "Grey", size: "600×600 mm", finish: "Polished", description: "Twin-layer pressed body built for heavy footfall in corridors, showrooms and institutional projects." },
      { name: "Wall Tiles — Digital Print", brand: "Sona", image: tiles, price: 42, unit: "per sq ft", color: "White", size: "300×600 mm", finish: "Satin", description: "High-definition digital prints for kitchens and bathrooms, with consistent shade batching." },
      { name: "Outdoor Anti-Skid Tiles", brand: "AGL Tiles", image: stone, badge: "out_of_stock", price: 62, unit: "per sq ft", color: "Terracotta", size: "400×400 mm", finish: "Rustic", description: "Textured anti-skid body for balconies, ramps and open terraces exposed to rain." },
      { name: "Wood-Finish Planks", brand: "Sona", image: tiles, price: 78, unit: "per sq ft", color: "Brown", size: "200×1200 mm", finish: "Wood Grain", description: "Plank-format porcelain with a natural timber grain — warmth of wood, upkeep of tile." },
    ],
  },
  {
    slug: "sanitaryware",
    name: "Sanitaryware & CP Fittings",
    blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use.",
    items: [
      { name: "Wall-Hung Water Closet", brand: "Hindware Italian", image: sanitary, badge: "trending", price: 12800, unit: "per piece", color: "White", finish: "Glossy Ceramic", description: "Rimless wall-hung pan with a concealed fixing system — quieter flush, easier cleaning." },
      { name: "Counter-Top Basins", brand: "Hindware Italian", image: sanitary, price: 6400, unit: "per piece", color: "White", finish: "Glossy Ceramic", description: "Sculpted counter-top basin for vanity installations, with overflow and centre tap hole." },
      { name: "Single-Lever Basin Mixer", brand: "Hindware", image: sanitary, price: 4200, unit: "per piece", color: "Grey", finish: "Chrome", description: "Ceramic-cartridge single-lever mixer with a 25-year chrome finish warranty from the brand." },
      { name: "Concealed Cistern Systems", brand: "Hindware Italian", image: sanitary, badge: "coming_soon", price: 9800, unit: "per set", color: "White", finish: "Matt Plate", description: "In-wall cistern with dual-flush actuator plate for a flush, minimal bathroom wall." },
      { name: "Overhead Shower Sets", brand: "Hindware", image: sanitary, price: 5600, unit: "per set", color: "Grey", finish: "Chrome", description: "Rain-pattern overhead shower with anti-scale silicone nozzles and swivel joint." },
      { name: "Health Faucets & Angle Valves", brand: "Hindware", image: sanitary, price: 1250, unit: "per piece", color: "Grey", finish: "Chrome", description: "Brass-body health faucet and quarter-turn angle valves stocked in depth for site schedules." },
    ],
  },
  {
    slug: "refractories",
    name: "Refractories",
    blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature.",
    items: [
      { name: "Induction Furnace Ramming Mass", brand: "Refractories", image: refractories, badge: "trending", price: 26, unit: "per kg", color: "Natural", finish: "Silica", description: "High-purity silica ramming mass for induction furnace linings, graded for extended campaign life." },
      { name: "Blast Furnace Fire Bricks", brand: "Refractories", image: refractories, price: 92, unit: "per brick", color: "Terracotta", size: "230×114×64 mm", finish: "Fired Clay", description: "Standard-shape fire brick for blast furnace and boiler linings with reliable refractoriness." },
      { name: "High-Alumina Bricks", brand: "Refractories", image: refractories, price: 165, unit: "per brick", color: "Ivory", size: "230×114×76 mm", finish: "High Alumina", description: "60–70% alumina brick for high-abrasion, high-temperature zones." },
      { name: "Insulating Castables", brand: "Refractories", image: refractories, price: 48, unit: "per kg", color: "Grey", finish: "Castable", description: "Low-density insulating castable for backup linings and irregular shapes cast on site." },
      { name: "Ceramic Fibre Blanket", brand: "Refractories", image: refractories, badge: "new", price: 320, unit: "per sq m", color: "White", size: "25 mm thick", finish: "Fibre", description: "Lightweight ceramic fibre blanket for furnace doors, ducting and hot-face insulation." },
      { name: "Nozzles & Tundish Shapes", brand: "Refractories", image: refractories, price: 1450, unit: "per piece", color: "Charcoal", finish: "Pressed Shape", description: "Precision-pressed nozzles and tundish shapes made to drawing for steel-melting shops." },
    ],
  },
  {
    slug: "water-tanks",
    name: "Water Tanks",
    blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand.",
    items: [
      { name: "Triple-Layer 500 L", brand: "Storage", image: tanks, price: 4200, unit: "per tank", color: "Black", size: "500 L", finish: "Triple Layer", description: "UV-stabilised triple-layer tank with a food-grade inner surface for rooftop storage." },
      { name: "Triple-Layer 1000 L", brand: "Storage", image: tanks, price: 7400, unit: "per tank", color: "Black", size: "1000 L", finish: "Triple Layer", description: "The most-specified household capacity, with moulded lifting lugs and a threaded lid." },
      { name: "Four-Layer 2000 L", brand: "Storage", image: tanks, badge: "new", price: 15200, unit: "per tank", color: "Blue", size: "2000 L", finish: "Four Layer", description: "Four-layer construction with a reflective middle layer that keeps stored water cooler." },
      { name: "Loft Tanks 200 L", brand: "Storage", image: tanks, price: 2100, unit: "per tank", color: "Black", size: "200 L", finish: "Triple Layer", description: "Slim loft-profile tank sized to pass through standard doorways and sit above false ceilings." },
      { name: "Underground Tanks", brand: "Storage", image: tanks, badge: "coming_soon", price: 22500, unit: "per tank", color: "Black", size: "3000 L", finish: "Reinforced", description: "Sump-grade underground tank with reinforced walls for buried installation." },
      { name: "Industrial 5000 L", brand: "Storage", image: tanks, price: 36500, unit: "per tank", color: "Blue", size: "5000 L", finish: "Four Layer", description: "Bulk storage for industrial sheds, institutions and site water arrangements." },
    ],
  },
  {
    slug: "boards",
    name: "Hilux & Hicem Boards",
    blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions.",
    items: [
      { name: "Hilux Calcium Silicate Board", brand: "Ramco", image: boards, badge: "trending", price: 64, unit: "per sq ft", color: "Ivory", size: "8×4 ft · 8 mm", finish: "Smooth", description: "Asbestos-free calcium silicate board — dimensionally stable, fire-resistant and moisture-tolerant." },
      { name: "Hicem Fibre Cement Board", brand: "Ramco", image: boards, price: 52, unit: "per sq ft", color: "Grey", size: "8×4 ft · 6 mm", finish: "Smooth", description: "Fibre cement board for ceilings and partitions where cost and durability both matter." },
      { name: "Ceiling Tiles & Grids", brand: "Ramco", image: boards, price: 38, unit: "per sq ft", color: "White", size: "600×600 mm", finish: "Laminated", description: "Modular ceiling tiles with matching grid sections for offices and institutional interiors." },
      { name: "Dry-Wall Partition Board", brand: "Ramco", image: boards, price: 58, unit: "per sq ft", color: "Ivory", size: "8×4 ft · 10 mm", finish: "Smooth", description: "Partition-grade board that screws directly onto steel framing for fast dry construction." },
      { name: "Exterior Cladding Planks", brand: "Ramco", image: boards, badge: "out_of_stock", price: 96, unit: "per sq ft", color: "Brown", size: "8 ft plank", finish: "Wood Grain", description: "Weather-resistant cladding plank with a timber-grain face for exteriors and facades." },
      { name: "Wet-Area Backer Board", brand: "Ramco", image: boards, price: 72, unit: "per sq ft", color: "Grey", size: "8×4 ft · 12 mm", finish: "Textured", description: "Tile backer board engineered for bathrooms, balconies and other permanently wet areas." },
    ],
  },
  {
    slug: "ac-sheets",
    name: "AC Sheets",
    blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure.",
    items: [
      { name: "Corrugated AC Sheet 6 ft", brand: "Roofing", image: boards, price: 640, unit: "per sheet", color: "Grey", size: "6 ft", finish: "Corrugated", description: "Standard corrugated roofing sheet for sheds and outhouses, cut to common rafter spacing." },
      { name: "Corrugated AC Sheet 10 ft", brand: "Roofing", image: boards, price: 1060, unit: "per sheet", color: "Grey", size: "10 ft", finish: "Corrugated", description: "Longer-span sheet that reduces laps across warehouse and factory roofs." },
      { name: "Ridge Caps & Accessories", brand: "Roofing", image: boards, price: 320, unit: "per piece", color: "Grey", finish: "Moulded", description: "Ridge caps, north-light adaptors and closing pieces to finish a sheet roof properly." },
      { name: "Northlight Curved Sheets", brand: "Roofing", image: boards, badge: "coming_soon", price: 1450, unit: "per sheet", color: "Grey", finish: "Curved", description: "Curved north-light sheets for daylighting large industrial roof spans." },
      { name: "Sheet Fixing Hardware", brand: "Roofing", image: boards, price: 24, unit: "per set", color: "Charcoal", finish: "Galvanised", description: "J-hooks, GI washers and bitumen seals — the hardware that keeps a roof leak-free." },
      { name: "Translucent Roof Panels", brand: "Roofing", image: boards, badge: "new", price: 890, unit: "per sheet", color: "White", size: "6 ft", finish: "Translucent", description: "Matched-profile translucent panels that bring daylight into covered sheds." },
    ],
  },
  {
    slug: "stone",
    name: "Kota Stone & Granite",
    blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations.",
    items: [
      { name: "Kota Blue Polished", brand: "Natural Stone", image: stone, price: 48, unit: "per sq ft", color: "Blue", finish: "Polished", description: "Classic Kota blue limestone, mirror-polished for corridors and utility flooring." },
      { name: "Kota Brown Honed", brand: "Natural Stone", image: stone, price: 42, unit: "per sq ft", color: "Brown", finish: "Honed", description: "Honed Kota brown with a soft matt surface and excellent slip behaviour." },
      { name: "Black Galaxy Granite", brand: "Natural Stone", image: stone, badge: "trending", price: 210, unit: "per sq ft", color: "Black", finish: "Polished", description: "Premium Black Galaxy granite with fine golden flecks — countertops and feature cladding." },
      { name: "Granite Staircase Treads", brand: "Natural Stone", image: stone, price: 165, unit: "per sq ft", color: "Grey", finish: "Polished", description: "Full-length treads and risers cut to your staircase drawing, with nosing options." },
      { name: "Elevation Cladding Stone", brand: "Natural Stone", image: stone, price: 88, unit: "per sq ft", color: "Natural", finish: "Rough Split", description: "Split-face cladding stone for elevations, compound walls and landscape features." },
      { name: "Custom-Cut Countertops", brand: "Natural Stone", image: stone, badge: "new", price: 240, unit: "per sq ft", color: "Charcoal", finish: "Polished", description: "Measured, cut and edge-finished countertops for kitchens and vanity units." },
    ],
  },
  {
    slug: "pipes",
    name: "SWG & CI Pipes",
    blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects.",
    items: [
      { name: "SWG Pipe 100 mm", brand: "Drainage", image: boards, price: 340, unit: "per metre", color: "Terracotta", size: "100 mm", finish: "Salt Glazed", description: "Salt-glazed stoneware pipe for external drainage lines with excellent chemical resistance." },
      { name: "SWG Pipe 150 mm", brand: "Drainage", image: boards, price: 520, unit: "per metre", color: "Terracotta", size: "150 mm", finish: "Salt Glazed", description: "Larger-bore SWG pipe for main drainage runs and municipal connections." },
      { name: "CI Soil Pipe", brand: "Plumbing", image: boards, price: 680, unit: "per metre", color: "Charcoal", size: "100 mm", finish: "Cast Iron", description: "Cast iron soil pipe for multi-storey stacks — quiet, rigid and long-lived." },
      { name: "CI Bends & Junctions", brand: "Plumbing", image: boards, badge: "out_of_stock", price: 420, unit: "per piece", color: "Charcoal", finish: "Cast Iron", description: "Full range of CI bends, single and double junctions to complete a stack." },
      { name: "Gully Traps", brand: "Drainage", image: boards, price: 380, unit: "per piece", color: "Terracotta", finish: "Salt Glazed", description: "Gully traps and inspection pieces for waste water entry into the drainage line." },
      { name: "Manhole Covers & Frames", brand: "Drainage", image: boards, price: 2450, unit: "per set", color: "Charcoal", finish: "Cast Iron", description: "Load-rated manhole covers with frames for driveways, campuses and municipal roads." },
    ],
  },
  {
    slug: "paints",
    name: "Paints",
    blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter.",
    items: [
      { name: "Royale Interior Emulsion", brand: "Asian Paints", image: paints, badge: "trending", price: 1180, unit: "per 4 L", color: "Ivory", finish: "Luxury Sheen", description: "Premium interior emulsion with a rich sheen, low odour and excellent washability." },
      { name: "Apex Exterior Emulsion", brand: "Asian Paints", image: paints, price: 1450, unit: "per 4 L", color: "White", finish: "Matt", description: "Exterior emulsion with dirt-resistant film and long-term shade retention through monsoons." },
      { name: "Primer & Undercoats", brand: "Asian Paints", image: paints, price: 620, unit: "per 4 L", color: "White", finish: "Matt", description: "Interior and exterior primers that give the topcoat an even, well-bonded base." },
      { name: "Enamel & Wood Finishes", brand: "Asian Paints", image: paints, price: 980, unit: "per 4 L", color: "Brown", finish: "Glossy", description: "Synthetic enamels and wood finishes for joinery, grills and metal work." },
      { name: "Waterproofing Range", brand: "Asian Paints", image: paints, price: 1690, unit: "per 4 L", color: "Grey", finish: "Elastomeric", description: "Roof and wall waterproofing systems that bridge hairline cracks and stop damp ingress." },
      { name: "Texture & Designer Finishes", brand: "Asian Paints", image: paints, badge: "new", price: 2250, unit: "per 4 L", color: "Beige", finish: "Textured", description: "Applied texture and designer finishes for accent walls, executed by trained applicators." },
    ],
  },
  {
    slug: "cement",
    name: "Cement & Putty",
    blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules.",
    items: [
      { name: "WhiteMaxX White Cement", brand: "JK Cement", image: cement, price: 640, unit: "per 25 kg", color: "White", finish: "White Cement", description: "High-whiteness cement for tile joints, decorative finishes and base coats." },
      { name: "WallMaxX Wall Putty", brand: "JK Cement", image: cement, badge: "trending", price: 980, unit: "per 40 kg", color: "White", finish: "Putty", description: "White cement-based putty that gives plaster a smooth, paint-ready surface." },
      { name: "OPC 53 Grade Cement", brand: "JK Cement", image: cement, price: 420, unit: "per 50 kg", color: "Grey", finish: "OPC 53", description: "High-strength OPC for structural concrete, columns and load-bearing members." },
      { name: "PPC Blended Cement", brand: "JK Cement", image: cement, price: 390, unit: "per 50 kg", color: "Grey", finish: "PPC", description: "Blended cement with better workability and durability for masonry and plaster." },
      { name: "Tile Adhesive", brand: "JK Cement", image: cement, badge: "coming_soon", price: 560, unit: "per 20 kg", color: "Grey", finish: "Adhesive", description: "Polymer-modified adhesive for large-format tiles and tile-over-tile applications." },
      { name: "Water-Proof Compound", brand: "JK Cement", image: cement, price: 310, unit: "per 5 L", color: "Charcoal", finish: "Liquid", description: "Integral waterproofing compound added at the mixer for slabs, sumps and plaster." },
    ],
  },
];

const decorate = (c: CategoryInput): Category => ({
  slug: c.slug,
  name: c.name,
  blurb: c.blurb,
  items: c.items.map((i) => ({
    ...i,
    slug: slugify(i.name),
    categorySlug: c.slug,
    categoryName: c.name,
  })),
});

export const categories: Category[] = raw.map(decorate);

export const allProducts: Product[] = categories.flatMap((c) => c.items);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

/** Virtual, badge-driven collections that behave like categories. */
export const collections: Category[] = [
  {
    slug: "trending",
    name: "Trending Choices",
    blurb: "What Jhansi is specifying most this season, across every counter we stock.",
    items: allProducts.filter((i) => i.badge === "trending"),
  },
  {
    slug: "new",
    name: "New Arrivals",
    blurb: "Freshly landed ranges — newly added to our shelves and site schedules.",
    items: allProducts.filter((i) => i.badge === "new"),
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug) ?? getCategory(slug);
}

export function getProduct(categorySlug: string, productSlug: string) {
  const inCategory = getCategory(categorySlug)?.items.find((i) => i.slug === productSlug);
  if (inCategory) return inCategory;
  // collection routes (/products/trending/...) still resolve the underlying product
  return allProducts.find((i) => i.slug === productSlug);
}

export const formatPrice = (n: number) =>
  `₹${n.toLocaleString("en-IN")}`;
