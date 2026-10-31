import { useState, useEffect } from "react";
import { Reveal } from "./reveal";
import { getSupabaseGallery, type GalleryShot } from "@/lib/supabase";

export function Gallery() {
  const [shots, setShots] = useState<GalleryShot[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    getSupabaseGallery().then(data => {
      setShots(data);
    });
  }, []);

  return (
    <section id="gallery" className="relative z-20 bg-ink py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-[10px] tracking-[0.42em] uppercase" style={{ color: "var(--gold-soft)" }}>
            Portfolio
          </p>
          <h2 className="mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream">
            Site work, showroom and installed product.
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[240px]">
          {shots.map((shot, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="group relative overflow-hidden"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="size-full object-cover grayscale-[35%] transition-all duration-200 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <span className="absolute inset-0 bg-black/25 transition-opacity duration-200 group-hover:opacity-0" />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-6"
        >
          <img
            src={shots[active]?.src}
            alt={shots[active]?.alt ?? ""}
            className="max-h-[85svh] w-auto max-w-full object-contain"
          />
          <button
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute top-6 right-6 text-[10px] tracking-[0.32em] text-cream/70 uppercase"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}