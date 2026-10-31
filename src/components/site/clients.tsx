import { Reveal } from "./reveal";

const clients = [
  { short: "MES", full: "Military Engineer Services" },
  { short: "Indian Railways", full: "Ministry of Railways" },
  { short: "NBCC", full: "National Buildings Construction Corp." },
  { short: "UPRNNL", full: "U.P. Rajkiya Nirman Nigam" },
  { short: "CPWD", full: "Central Public Works Dept." },
  { short: "PWD", full: "Public Works Department" },
];

export function Clients() {
  return (
    <section id="clients" className="relative z-20 bg-background py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-[10px] tracking-[0.42em] text-muted-foreground uppercase">
            Our Clients
          </p>
          <h2 className="mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light">
            Trusted by India's leading government and
            <span className="italic text-accent"> infrastructure bodies.</span>
          </h2>
        </Reveal>

        <ul className="mt-16 grid gap-px border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((c, i) => (
            <Reveal key={c.short} delay={i * 80}>
              <li className="border-b border-border py-8">
                <p className="font-serif text-2xl font-light">{c.short}</p>
                <p className="mt-2 text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                  {c.full}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}