import { type Product } from "@/data/products";

/**
 * Public site URL used for canonical links, sitemap and structured data.
 * Set VITE_SITE_URL in Vercel (e.g. https://www.guptarefractories.co.in).
 */
export const SITE_URL = (
  (import.meta.env["VITE_SITE_URL"] as string | undefined) || "https://www.guptarefractories.co.in"
).replace(/\/+$/, "");

export const SITE_NAME = "Gupta Refractories";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.jpg`;

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

export const canonicalLink = (path: string) => ({ rel: "canonical", href: absoluteUrl(path) });

export const jsonLd = (data: unknown) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeImprovementStore",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: "Gupta Refractories, Gandhi Groups",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpg`,
  image: `${SITE_URL}/logo.jpg`,
  telephone: "+91-94151-12872",
  description:
    "Authorized distributor of tiles, sanitaryware, paints, cement, boards and industrial refractories in Jhansi, Uttar Pradesh.",
  foundingDate: "2001",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Unnao Balaji Road",
    addressLocality: "Jhansi",
    addressRegion: "Uttar Pradesh",
    postalCode: "284002",
    addressCountry: "IN",
  },
  areaServed: ["Jhansi", "Bundelkhand", "Uttar Pradesh"],
  brand: ["AGL Tiles", "Hindware", "Sona", "Asian Paints", "JK Cement", "Ramco"].map((name) => ({
    "@type": "Brand",
    name,
  })),
};

export const productSchema = (p: Product, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: p.name,
  description: p.description,
  image: absoluteUrl(p.image),
  brand: { "@type": "Brand", name: p.brand },
  category: p.categoryName,
  url: absoluteUrl(path),
  ...(p.price
    ? {
        offers: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: "INR",
          url: absoluteUrl(path),
          seller: { "@type": "Organization", name: SITE_NAME },
          availability:
            p.badge === "out_of_stock"
              ? "https://schema.org/OutOfStock"
              : p.badge === "coming_soon"
                ? "https://schema.org/PreOrder"
                : "https://schema.org/InStock",
        },
      }
    : {}),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});
