import { createFileRoute } from "@tanstack/react-router";
import { getSupabaseCategories, getSupabaseProducts } from "@/lib/supabase";
import { SITE_URL } from "@/lib/seo";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const [cats, products] = await Promise.all([getSupabaseCategories(), getSupabaseProducts()]);
        const today = new Date().toISOString().slice(0, 10);
        const urls: { loc: string; priority: string }[] = [
          { loc: `${SITE_URL}/`, priority: "1.0" },
          ...cats.map((c) => ({ loc: `${SITE_URL}/products/${c.slug}`, priority: "0.8" })),
          ...products.map((p) => ({
            loc: `${SITE_URL}/products/${p.categorySlug}/${p.slug}`,
            priority: "0.6",
          })),
        ];
        const body =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls
            .map(
              (u) =>
                `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`,
            )
            .join("\n") +
          `\n</urlset>\n`;
        return new Response(body, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600",
          },
        });
      },
    },
  },
});
