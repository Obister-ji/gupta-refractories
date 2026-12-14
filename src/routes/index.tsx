import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { CategoryRow } from "@/components/site/product-row";
import { ShopByCategory } from "@/components/site/shop-by-category";
import { Testimonials } from "@/components/site/testimonials";
import { Legacy } from "@/components/site/legacy";
import { Partners } from "@/components/site/partners";
import { Milestone } from "@/components/site/milestone";
import { Clients } from "@/components/site/clients";
import { Gallery } from "@/components/site/gallery";
import { Contact, WhatsAppButton } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { CategoryDock } from "@/components/site/category-dock";
import { useEffect, useState } from "react";
import { collections, type Category } from "@/data/products";
import { getDynamicCollections } from "@/lib/db";
import { canonicalLink, jsonLd, localBusinessSchema, absoluteUrl } from "@/lib/seo";

const title = "Gupta Refractories, Jhansi — Tiles, Sanitaryware & Refractories";
const description =
  "Authorized distributor since 2001 of AGL Tiles, Hindware, Sona, Asian Paints, JK Cement and Ramco boards — plus industrial refractories, in Jhansi, Uttar Pradesh.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/") },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [canonicalLink("/")],
    scripts: [jsonLd(localBusinessSchema)],
  }),
  component: Index,
});

function Index() {
  const [liveCollections, setLiveCollections] = useState<Category[]>(collections);
  useEffect(() => {
    let active = true;
    getDynamicCollections()
      .then((c) => active && setLiveCollections(c))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const trendingCollection = liveCollections.find((c) => c.slug === "trending");
  const newCollection = liveCollections.find((c) => c.slug === "new");

  return (
    <main className="min-h-screen">
      <Nav />
      
      {/* 1. Hero */}
      <Hero />

      {/* Sticky Category Dock directly below Hero */}
      <CategoryDock />
      
      {/* Products Intro Header bridging CategoryDock & Collections */}
      <div className="bg-ink pt-14 pb-4 text-center">
        <p className="text-[10px] tracking-[0.42em] uppercase text-accent font-medium">
          What We Distribute
        </p>
        <h2 className="mt-3 font-serif text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] font-light text-cream">
          Curated Building Materials.
          <span className="block italic text-accent">
            One standard of supply.
          </span>
        </h2>
      </div>

      {/* 2. Trending Choices */}
      {trendingCollection && (
        <div className="bg-ink">
          <CategoryRow category={trendingCollection} />
        </div>
      )}
      
      {/* 3. New Arrivals */}
      {newCollection && (
        <div className="bg-ink">
          <CategoryRow category={newCollection} />
        </div>
      )}
      
      {/* 4. Shop by Category (Warm Stone/Cream Pavilion) */}
      <ShopByCategory />

      {/* 5. National Milestones (Dark Stage) */}
      <Milestone />

      {/* 6. Authorized Dealerships (Warm Sandstone) */}
      <Partners />

      {/* 7. Client Testimonials (Dark Charcoal) */}
      <Testimonials />

      {/* 8. Institutional Clients (Warm Ivory) */}
      <Clients />

      {/* 9. Project Gallery (Cinematic Black) */}
      <Gallery />

      {/* 10. Heritage & About Us (Warm Sandstone) */}
      <Legacy />
      
      {/* 11. Contact (Dark Ink) */}
      <Contact />
      
      {/* 12. Footer */}
      <Footer />
      
      <WhatsAppButton />
    </main>
  );
}
