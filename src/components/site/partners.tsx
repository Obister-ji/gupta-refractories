import { useState, useEffect } from "react";
import { Reveal } from "./reveal";
import { getSupabasePartners, type Partner } from "@/lib/supabase";

export function Partners() {
  const [partnerList, setPartnerList] = useState<Partner[]>([]);

  useEffect(() => {
    getSupabasePartners().then(data => {
      setPartnerList(data);
    });
  }, []);

  return (
    <section id="partners" className="relative z-20 bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-center text-[10px] tracking-[0.42em] text-muted-foreground uppercase">
            Authorized Dealerships
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {partnerList.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div className="flex h-24 flex-col items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted/10 p-4 transition-all duration-300 hover:border-accent hover:bg-muted/20">
                {p.logoUrl ? (
                  <img
                    src={p.logoUrl}
                    alt={`${p.name} Logo`}
                    className="max-h-12 object-contain filter grayscale contrast-125 transition-all duration-300 hover:grayscale-0"
                  />
                ) : (
                  <div className="text-center">
                    <span className="font-serif text-sm tracking-wide text-muted-foreground/75 group-hover:text-foreground">
                      {p.name}
                    </span>
                    <span className="block text-[8px] tracking-widest text-muted-foreground/40 uppercase mt-1">
                      [Logo Placeholder]
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl px-6">
          <p className="text-center text-sm leading-relaxed text-muted-foreground">
            Every product on our floor arrives through an authorized channel — with warranty,
            batch traceability and pricing you can hold us to.
          </p>
        </div>
      </div>
    </section>
  );
}