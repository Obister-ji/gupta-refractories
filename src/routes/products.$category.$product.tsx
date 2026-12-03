import { useState, useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/contact";
import { getProduct, type Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";
import { getSupabaseProducts } from "@/lib/supabase";
import { canonicalLink, absoluteUrl, jsonLd, productSchema, breadcrumbSchema, SITE_NAME } from "@/lib/seo";
import { Plus, Minus, Check, X } from "lucide-react";

export const Route = createFileRoute("/products/$category/$product")({
  loader: async ({ params }) => {
    // Attempt dynamic fetch from database, fallback to static
    const dbProducts = await getSupabaseProducts();
    const product = dbProducts.find(
      (p) => p.categorySlug === params.category && p.slug === params.product
    );
    if (!product) {
      // Try local fallback resolver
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
    const description =
      product?.description ??
      "Building materials and industrial refractories from Gupta Refractories, Jhansi.";
    const image = product?.image ? absoluteUrl(product.image) : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:site_name", content: SITE_NAME },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [canonicalLink(path)],
      scripts: product
        ? [
            jsonLd(productSchema(product, path)),
            jsonLd(
              breadcrumbSchema([
                { name: "Home", path: "/" },
                { name: product.categoryName, path: `/products/${params.category}` },
                { name: product.name, path },
              ]),
            ),
          ]
        : [],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const isUnavailable = product.badge === "out_of_stock" || product.badge === "coming_soon";

  return (
    <main className="bg-ink min-h-screen text-cream">
      <Nav />
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:pt-44">
        {/* Back Link */}
        <Link
          to="/products/$category"
          params={{ category: product.categorySlug }}
          className="text-[10px] tracking-[0.28em] text-cream/60 uppercase transition-colors hover:text-accent"
        >
          ← Back to {product.categoryName}
        </Link>

        {/* Product Layout Grid */}
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {/* Product Image Area */}
          <div className="relative aspect-square overflow-hidden bg-muted/10 rounded-lg border border-cream/10">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                isUnavailable ? "opacity-40" : "opacity-100"
              }`}
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-accent text-ink text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md">
                {product.badge.replace("_", " ")}
              </span>
            )}
          </div>

          {/* Product Info Area */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs tracking-[0.2em] text-accent uppercase font-medium">
                {product.brand}
              </span>
              <h1 className="mt-4 font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.1] font-light text-cream">
                {product.name}
              </h1>

              <div className="mt-6 flex items-center gap-6">
                <p className="text-xl font-light text-accent tracking-wide uppercase">
                  Price on Request
                </p>

                {/* Availability status badge */}
                <div className="flex items-center gap-2">
                  {isUnavailable ? (
                    <span className="flex items-center gap-1.5 text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-3 py-1 rounded-full">
                      <X className="w-3.5 h-3.5" />
                      {product.badge === "out_of_stock" ? "Out of Stock" : "Coming Soon"}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-3 py-1 rounded-full">
                      <Check className="w-3.5 h-3.5" />
                      Available
                    </span>
                  )}
                </div>
              </div>

              <div className="hairline my-8" />

              <p className="text-sm leading-relaxed text-cream/70">{product.description}</p>

              {/* Specs & Attributes */}
              <div className="mt-8 space-y-3">
                <h3 className="text-xs tracking-[0.22em] text-cream/55 uppercase font-medium">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm border-t border-cream/5 pt-3">
                  {product.size && (
                    <div className="flex justify-between border-b border-cream/5 pb-2">
                      <span className="text-cream/50">Size</span>
                      <span className="font-medium text-cream">{product.size}</span>
                    </div>
                  )}
                  {product.finish && (
                    <div className="flex justify-between border-b border-cream/5 pb-2">
                      <span className="text-cream/50">Finish</span>
                      <span className="font-medium text-cream">{product.finish}</span>
                    </div>
                  )}
                  {product.color && (
                    <div className="flex justify-between border-b border-cream/5 pb-2 col-span-2 sm:col-span-1">
                      <span className="text-cream/50">Color</span>
                      <span className="font-medium text-cream">{product.color}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions Area */}
            <div className="mt-12 flex flex-wrap gap-4 items-center">
              {/* Quantity Selector */}
              {!isUnavailable && (
                <div className="flex items-center border border-cream/20 rounded h-12">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 h-full hover:bg-cream/10 text-cream/60 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-medium w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 h-full hover:bg-cream/10 text-cream/60 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Add to Quote button */}
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={isUnavailable}
                className="flex-1 min-w-[200px] h-12 bg-accent hover:bg-accent/90 disabled:bg-cream/10 disabled:text-cream/40 text-ink font-semibold tracking-widest text-xs uppercase transition-colors rounded cursor-pointer disabled:cursor-not-allowed"
              >
                {product.badge === "coming_soon"
                  ? "Coming Soon"
                  : product.badge === "out_of_stock"
                    ? "Out of Stock"
                    : "Add to Quote"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
