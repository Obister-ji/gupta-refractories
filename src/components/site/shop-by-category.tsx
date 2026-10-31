import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { getSupabaseCategories, type DbCategory } from "@/lib/supabase";
import { Reveal } from "./reveal";

const ICONS: Record<string, string> = {
  tiles: "▦",
  sanitaryware: "❍",
  refractories: "◈",
  "water-tanks": "◉",
  boards: "▤",
  "ac-sheets": "◤",
  stone: "◧",
  pipes: "≡",
  paints: "◐",
  cement: "▣",
};

export function ShopByCategory() {
  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const data = await getSupabaseCategories();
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

  return (
    <section id="categories" className="bg-[#fbf9f4] text-[#1c1917] py-24 sm:py-32 border-t border-[#e5dfd5]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center pb-16">
          <Reveal>
            <p className="text-[10px] tracking-[0.42em] uppercase text-[#a07a3e] font-semibold">
              Browse Collections
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-serif text-[clamp(2rem,5vw,3.6rem)] leading-none font-light text-[#1c1917]">
              Shop by Category
            </h2>
          </Reveal>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[#78716c] text-sm animate-pulse">
            Loading categories...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-6">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60}>
                <Link
                  to="/products/$category"
                  params={{ category: c.slug }}
                  className="group block relative p-6 h-48 bg-white hover:bg-white border border-[#e5dfd5] hover:border-[#c9a05c] rounded-xl transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1"
                >
                  <div>
                    <span className="text-3xl text-[#a07a3e] mb-4 block group-hover:scale-110 transition-transform origin-left">
                      {ICONS[c.slug] ?? "◦"}
                    </span>
                    <h3 className="font-serif text-lg font-normal text-[#1c1917] group-hover:text-[#a07a3e] transition-colors leading-snug">
                      {c.name}
                    </h3>
                  </div>
                  <span className="text-[10px] tracking-widest text-[#78716c] group-hover:text-[#1c1917] uppercase transition-colors font-medium">
                    Explore →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
