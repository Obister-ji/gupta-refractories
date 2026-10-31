import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { categories as staticCategories } from "@/data/products";
import { getSupabaseCategories } from "@/lib/supabase";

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

export function CategoryDock() {
  const [categoriesList, setCategoriesList] = useState<Array<{ slug: string; name: string }>>(staticCategories);

  useEffect(() => {
    let active = true;
    async function load() {
      const data = await getSupabaseCategories();
      if (active && data && data.length > 0) {
        setCategoriesList(data);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="sticky top-[55px] z-40 border-b border-white/10 border-t-0 bg-ink/95 shadow-md backdrop-blur-xl transition-all">
      <div className="mx-auto max-w-7xl px-3">
        <nav aria-label="Browse categories" className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-2">
          {categoriesList.map((c) => (
            <Link
              key={c.slug}
              to="/products/$category"
              params={{ category: c.slug }}
              className="flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.18em] whitespace-nowrap text-cream/70 uppercase transition-colors duration-200 hover:bg-cream/10 hover:text-accent"
            >
              <span aria-hidden className="text-sm leading-none" style={{ color: "var(--gold-soft)" }}>
                {ICONS[c.slug] ?? "◦"}
              </span>
              {c.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
