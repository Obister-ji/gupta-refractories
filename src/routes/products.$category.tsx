import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link, notFound, Outlet, useChildMatches } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/contact";
import { ProductCard } from "@/components/site/product-row";
import { COLOR_SWATCHES, type Category, type Product } from "@/data/products";
import { getProducts, getCategories } from "@/lib/db";
import { canonicalLink, absoluteUrl, jsonLd, breadcrumbSchema, SITE_NAME } from "@/lib/seo";
import { X, Filter, SlidersHorizontal, ArrowUpDown } from "lucide-react";

export const Route = createFileRoute("/products/$category")({
  loader: async ({ params }) => {
    const cats = await getCategories();
    const matched = cats.find((c) => c.slug === params.category);
    if (matched) {
      return { 
        category: {
          slug: matched.slug,
          name: matched.name,
          blurb: matched.blurb || "",
          items: [],
        }
      };
    }
    const { getCollection } = await import("@/data/products");
    const coll = getCollection(params.category);
    if (!coll) throw notFound();
    return { category: coll };
  },
  head: ({ loaderData, params, matches }) => {
    // The product route (child) supplies its own canonical + schema.
    const isLeaf = !matches.some((m) => (m.routeId as string) === "/products/$category/$product");
    const path = `/products/${params.category}`;
    const name = loaderData?.category.name ?? "Products";
    const title = `${name} — Gupta Refractories, Jhansi`;
    const description =
      loaderData?.category.blurb ??
      "Building materials and industrial refractories distributed from Jhansi since 2001.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:site_name", content: SITE_NAME },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: isLeaf ? [canonicalLink(path)] : [],
      scripts: isLeaf
        ? [
            jsonLd(
              breadcrumbSchema([
                { name: "Home", path: "/" },
                { name, path },
              ]),
            ),
          ]
        : [],
    };
  },
  component: CategoryLayout,
});

function CategoryLayout() {
  const childMatches = useChildMatches();
  if (childMatches && childMatches.length > 0) {
    return <Outlet />;
  }
  return <CategoryPage />;
}

function CategoryPage() {
  const { category } = Route.useLoaderData() as { category: Category };
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Load products from MongoDB/fallback
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const dbProducts = await getProducts();
      if (active) {
        // Filter by category
        const isBadge = category.slug === "trending" || category.slug === "new";
        const filtered = dbProducts.filter((p) =>
          isBadge ? p.badge === category.slug : p.categorySlug === category.slug,
        );
        setProducts(filtered);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [category]);

  // Filtering states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("default");

  // Get available filter values dynamically based on products in this category
  const filterOptions = useMemo(() => {
    const brands = Array.from(
      new Set(products.map((p) => p.brand).filter((v): v is string => Boolean(v))),
    );
    const colors = Array.from(
      new Set(products.map((p) => p.color).filter((v): v is string => Boolean(v))),
    );
    const finishes = Array.from(
      new Set(products.map((p) => p.finish).filter((v): v is string => Boolean(v))),
    );

    return { brands, colors, finishes };
  }, [products]);

  // Handle multi-select toggle
  const toggleFilter = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    setList(list.includes(val) ? list.filter((item) => item !== val) : [...list, val]);
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Color filter
    if (selectedColors.length > 0) {
      result = result.filter((p) => p.color && selectedColors.includes(p.color));
    }

    // Finish filter
    if (selectedFinishes.length > 0) {
      result = result.filter((p) => p.finish && selectedFinishes.includes(p.finish));
    }

    // Availability filter
    if (selectedStatuses.length > 0) {
      result = result.filter((p) => {
        const isOutOfStock = p.badge === "out_of_stock";
        const isComingSoon = p.badge === "coming_soon";
        const isAvailable = !isOutOfStock && !isComingSoon;

        if (selectedStatuses.includes("available") && isAvailable) return true;
        if (selectedStatuses.includes("out_of_stock") && isOutOfStock) return true;
        if (selectedStatuses.includes("coming_soon") && isComingSoon) return true;
        return false;
      });
    }

    // Sorting logic
    if (sortBy === "name_asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name_desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [products, selectedBrands, selectedColors, selectedFinishes, selectedStatuses, sortBy]);

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedColors([]);
    setSelectedFinishes([]);
    setSelectedStatuses([]);
  };

  return (
    <main className="bg-ink min-h-screen text-cream">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 pt-36 pb-24 sm:pt-44">
        {/* Back Link */}
        <Link
          to="/"
          className="text-[10px] tracking-[0.28em] text-cream/60 uppercase transition-colors hover:text-accent"
        >
          ← Home
        </Link>

        {/* Heading */}
        <h1 className="mt-8 font-serif text-[clamp(2.2rem,6vw,4rem)] leading-[1.04] font-light text-cream">
          {category.name}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/65">{category.blurb}</p>

        {/* Two-Column Grid Layout */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Left Column: Sidebar Filters */}
          <aside className="space-y-8 border-r border-cream/10 pr-6 hidden lg:block">
            <div className="flex items-center justify-between pb-4 border-b border-cream/10">
              <h2 className="text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-accent" /> Filters
              </h2>
              {(selectedBrands.length > 0 ||
                selectedColors.length > 0 ||
                selectedFinishes.length > 0 ||
                selectedStatuses.length > 0) && (
                <button
                  onClick={clearAllFilters}
                  className="text-[9px] tracking-wider uppercase text-accent hover:text-accent/80 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Brand Filter */}
            {filterOptions.brands.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[10px] tracking-widest uppercase text-cream/50 font-medium">Brand</h3>
                <div className="space-y-2">
                  {filterOptions.brands.map((b) => (
                    <label key={b} className="flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(b)}
                        onChange={() => toggleFilter(selectedBrands, setSelectedBrands, b)}
                        className="rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
                      />
                      {b}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Color Swatch Filter */}
            {filterOptions.colors.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[10px] tracking-widest uppercase text-cream/50 font-medium">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.colors.map((color) => {
                    const swatch = COLOR_SWATCHES[color] || "#fff";
                    const isSelected = selectedColors.includes(color);
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => toggleFilter(selectedColors, setSelectedColors, color)}
                        className={`w-6 h-6 rounded-full border transition-all cursor-pointer relative flex items-center justify-center`}
                        style={{
                          backgroundColor: swatch,
                          borderColor: isSelected ? "var(--gold)" : "rgba(255,255,255,0.1)",
                          boxShadow: isSelected ? "0 0 8px var(--gold)" : "none",
                        }}
                        title={color}
                      >
                        {isSelected && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-ink"
                            style={{
                              backgroundColor: color === "White" || color === "Ivory" ? "#000" : "#fff",
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Finish Filter */}
            {filterOptions.finishes.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[10px] tracking-widest uppercase text-cream/50 font-medium">Finish</h3>
                <div className="space-y-2">
                  {filterOptions.finishes.map((f) => (
                    <label key={f} className="flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFinishes.includes(f)}
                        onChange={() => toggleFilter(selectedFinishes, setSelectedFinishes, f)}
                        className="rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
                      />
                      {f}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Availability Filter */}
            <div className="space-y-3">
              <h3 className="text-[10px] tracking-widest uppercase text-cream/50 font-medium">Availability</h3>
              <div className="space-y-2">
                {[
                  { value: "available", label: "In Stock / Available" },
                  { value: "out_of_stock", label: "Out of Stock" },
                  { value: "coming_soon", label: "Coming Soon" },
                ].map((s) => (
                  <label key={s.value} className="flex items-center gap-2.5 text-xs text-cream/70 hover:text-cream cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedStatuses.includes(s.value)}
                      onChange={() => toggleFilter(selectedStatuses, setSelectedStatuses, s.value)}
                      className="rounded border-cream/20 bg-ink/50 text-accent focus:ring-accent"
                    />
                    {s.label}
                  </label>
                ))}
              </div>
            </div>

          </aside>

          {/* Right Column: Active Chips + Sort + Product Grid */}
          <section className="flex-1">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-cream/10">
              {/* Active Filter Chips */}
              <div className="flex flex-wrap gap-2 items-center flex-1">
                {(selectedBrands.length > 0 ||
                  selectedColors.length > 0 ||
                  selectedFinishes.length > 0 ||
                  selectedStatuses.length > 0) && (
                  <span className="text-[10px] tracking-wider uppercase text-cream/40 mr-1 flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Active:
                  </span>
                )}
                
                {/* Brand Chips */}
                {selectedBrands.map((b) => (
                  <span key={b} className="inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80">
                    {b}
                    <button onClick={() => toggleFilter(selectedBrands, setSelectedBrands, b)} className="hover:text-accent ml-0.5 cursor-pointer">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {/* Color Chips */}
                {selectedColors.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80">
                    Color: {c}
                    <button onClick={() => toggleFilter(selectedColors, setSelectedColors, c)} className="hover:text-accent ml-0.5 cursor-pointer">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {/* Finish Chips */}
                {selectedFinishes.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80">
                    Finish: {f}
                    <button onClick={() => toggleFilter(selectedFinishes, setSelectedFinishes, f)} className="hover:text-accent ml-0.5 cursor-pointer">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {/* Status Chips */}
                {selectedStatuses.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 bg-cream/10 text-[10px] px-2.5 py-1 rounded-full text-cream/80">
                    {s === "available" ? "In Stock" : s === "out_of_stock" ? "Out of Stock" : "Coming Soon"}
                    <button onClick={() => toggleFilter(selectedStatuses, setSelectedStatuses, s)} className="hover:text-accent ml-0.5 cursor-pointer">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {(selectedBrands.length > 0 ||
                  selectedColors.length > 0 ||
                  selectedFinishes.length > 0 ||
                  selectedStatuses.length > 0) && (
                  <button onClick={clearAllFilters} className="text-[10px] tracking-wider text-accent uppercase font-medium hover:underline ml-2 cursor-pointer">
                    Clear All
                  </button>
                )}
              </div>

              {/* Sorting Selection */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-cream/40" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-ink border border-cream/20 text-cream text-xs rounded px-3 py-1.5 focus:border-accent focus:outline-none cursor-pointer"
                >
                  <option value="default">Default Sorting</option>
                  <option value="name_asc">Name: A to Z</option>
                  <option value="name_desc">Name: Z to A</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-32">
                <span className="text-sm text-cream/60 animate-pulse">Loading products...</span>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-sm text-cream/50">No products match your active filters.</p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 border border-accent text-accent px-4 py-2 text-xs tracking-wider uppercase hover:bg-accent/10 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((item) => (
                  <div key={item.slug} className="w-full [&>article]:w-full">
                    <ProductCard item={item} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
