import { useRef, useState, useEffect } from "react";
import { type Testimonial } from "@/data/testimonials";
import { getSupabaseTestimonials } from "@/lib/supabase";
import { Reveal } from "./reveal";

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="group w-[300px] shrink-0 snap-start sm:w-[340px]">
      <div className="flex h-full flex-col justify-between border border-cream/10 bg-ink/40 p-7 transition-colors duration-200 hover:border-cream/20">
        <div>
          <span
            aria-hidden="true"
            className="font-serif text-5xl leading-none text-accent"
          >
            "
          </span>
          <blockquote className="mt-4 font-serif text-lg leading-snug font-light text-cream">
            {item.quote}
          </blockquote>
        </div>
        <div className="mt-8">
          <div className="hairline" />
          <p className="mt-5 text-[11px] tracking-[0.18em] text-cream uppercase">
            {item.name}
          </p>
          {item.role ? (
            <p className="mt-1 text-[11px] leading-relaxed text-cream/55">
              {item.role}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const scroller = useRef<HTMLDivElement | null>(null);
  const [list, setList] = useState<Testimonial[]>([]);

  useEffect(() => {
    getSupabaseTestimonials().then(data => {
      setList(data);
    });
  }, []);

  const nudge = (dir: -1 | 1) => {
    scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="bg-ink py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-[10px] tracking-[0.42em] uppercase" style={{ color: "var(--gold-soft)" }}>
            Testimonials
          </p>
          <h2 className="mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream">
            Voices from the field.
            <span className="italic" style={{ color: "var(--gold-soft)" }}>
              {" "}Built on trust.
            </span>
          </h2>
        </Reveal>
      </div>

      <div className="group/testimonials relative mx-auto mt-14 max-w-6xl px-6">
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        >
          {list.map((item, index) => (
            <TestimonialCard key={item.name + index} item={item} />
          ))}
          <span className="w-2 shrink-0" aria-hidden />
        </div>

        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Scroll testimonials left"
          className="absolute top-[40%] left-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Scroll testimonials right"
          className="absolute top-[40%] right-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid"
        >
          →
        </button>
      </div>
    </section>
  );
}
