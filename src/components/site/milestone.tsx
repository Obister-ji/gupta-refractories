import award from "@/assets/award.jpg";
import { Reveal } from "./reveal";

export function Milestone() {
  return (
    <section className="relative z-20 bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal>
          <img
            src={award}
            alt="Recognition trophy from the AGL Styloscope programme"
            width={1400}
            height={1100}
            loading="lazy"
            className="aspect-4/3 w-full object-cover"
          />
        </Reveal>
        <Reveal delay={140}>
          <p className="text-[10px] tracking-[0.42em] uppercase" style={{ color: "var(--gold-soft)" }}>
            Milestones & Recognition
          </p>
          <h2 className="mt-8 font-serif text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.08] font-light text-cream">
            Recognized among AGL's top-performing partners
            <span className="italic" style={{ color: "var(--gold-soft)" }}> nationally.</span>
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-relaxed text-cream/70">
            The AGL Styloscope programme honoured our counter with its Dubai and Phuket
            recognition tours — an acknowledgement earned not by volume alone, but by six
            decades of consistent, honest trade.
          </p>
        </Reveal>
      </div>
    </section>
  );
}