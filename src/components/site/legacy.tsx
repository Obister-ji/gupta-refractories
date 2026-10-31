import { CountUp, Reveal } from "./reveal";

export function Legacy() {
  return (
    <section id="legacy" className="bg-background py-28 sm:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-[10px] tracking-[0.42em] text-muted-foreground uppercase">
            Our Legacy
          </p>
        </Reveal>
        <div className="mt-10 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-light tracking-tight">
              A family name that has quietly held up
              <span className="italic text-accent"> India's foundations</span> since 2001.
            </h2>
          </Reveal>
          <Reveal delay={140} className="space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Founded in 2001 under the Gandhi Groups banner, Gupta Refractories began by
              supplying precision refractories to induction and blast furnaces across the
              Bundelkhand industrial belt.
            </p>
            <p>
              Two decades later, the same family still signs every order — now across a
              full spectrum of building materials, from Italian sanitaryware to cement,
              granite and cladding boards. The scale has changed. The standard has not.
            </p>
          </Reveal>
        </div>

        <div className="hairline mt-20" />

        <dl className="grid grid-cols-2 gap-y-12 pt-14 lg:grid-cols-4">
          {[
            { value: <CountUp to={20} suffix="+" />, label: "Years of Trade" },
            { value: <CountUp to={10} suffix="+" />, label: "Brand Partnerships" },
            { value: "Govt.", label: "& Institutional Clients" },
            { value: "Jhansi", label: "Uttar Pradesh, India" },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 110}>
              <div>
                <dt className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-light">
                  {stat.value}
                </dt>
                <dd className="mt-4 text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                  {stat.label}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}