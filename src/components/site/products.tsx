import { useState, useEffect } from "react";
import { collections } from "@/data/products";
import { CategoryRow } from "./product-row";
import { getDynamicCategoriesWithProducts, type CategoryWithProducts } from "@/lib/supabase";

export function Products() {
  const [categoriesList, setCategoriesList] = useState<CategoryWithProducts[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const data = await getDynamicCategoriesWithProducts();
      if (active) {
        setCategoriesList(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="products" className="bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
        <p className="text-[10px] tracking-[0.42em] uppercase" style={{ color: "var(--gold-soft)" }}>
          What We Distribute
        </p>
        <h2 className="mt-8 font-serif text-[clamp(2rem,5vw,4rem)] leading-[1.06] font-light text-cream">
          Quality Materials.
          <span className="block italic" style={{ color: "var(--gold-soft)" }}>
            One standard of supply.
          </span>
        </h2>
      </div>

      {collections.map((collection) => (
        <CategoryRow key={collection.slug} category={collection} />
      ))}

      {loading ? (
        <div className="text-center py-20 text-cream/40 text-sm animate-pulse">
          Loading collections...
        </div>
      ) : (
        categoriesList.map((category) => (
          <CategoryRow key={category.slug} category={category} />
        ))
      )}
    </section>
  );
}
