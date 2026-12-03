import { toast } from "sonner";
import { Reveal } from "./reveal";

const categories = [
  "Tiles",
  "Sanitaryware & CP Fittings",
  "Refractories",
  "Water Tanks",
  "Hilux / Hicem Boards",
  "AC Sheets",
  "Kota Stone & Granite",
  "SWG / CI Pipes",
  "Paints",
  "Cement & Putty",
];

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent";

export function Contact() {
  return (
    <section id="contact" className="relative z-20 bg-background py-24 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-[10px] tracking-[0.42em] text-muted-foreground uppercase">
            Enquiry
          </p>
          <h2 className="mt-8 font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light">
            Tell us what the site needs.
            <span className="block italic text-accent">We'll quote it honestly.</span>
          </h2>

          <dl className="mt-12 space-y-8 text-sm">
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Showroom
              </dt>
              <dd className="mt-2 leading-relaxed">
                Unnao Balaji Road, Jhansi,
                <br />
                Uttar Pradesh — 284002
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Telephone
              </dt>
              <dd className="mt-2">
                <a href="tel:+919415112872" className="hover:text-accent">
                  +91 94151 12872
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-12 overflow-hidden border border-border">
            <iframe
              title="Gupta Refractories location, Jhansi"
              src="https://www.google.com/maps?q=Unnao%20Balaji%20Road%2C%20Jhansi%2C%20Uttar%20Pradesh%20284002&output=embed"
              loading="lazy"
              className="h-64 w-full grayscale"
            />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const field = (k: string) => String(data.get(k) ?? "").trim();
              const lines = [
                "Hello Gupta Refractories, I'd like to make an enquiry.",
                "",
                `Name: ${field("name")}`,
                `Phone: ${field("phone")}`,
                ...(field("interest") ? [`Product interest: ${field("interest")}`] : []),
                ...(field("message") ? [`Message: ${field("message")}`] : []),
              ];
              const url = `https://wa.me/919415112872?text=${encodeURIComponent(lines.join("\n"))}`;
              window.open(url, "_blank", "noopener,noreferrer");
              form.reset();
              toast.success("Opening WhatsApp — press Send to deliver your enquiry.");
            }}
            className="space-y-8"
          >
            <div>
              <label htmlFor="name" className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Name
              </label>
              <input id="name" name="name" required className={fieldClass} placeholder="Your full name" />
            </div>
            <div>
              <label htmlFor="phone" className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Phone
              </label>
              <input id="phone" name="phone" required type="tel" className={fieldClass} placeholder="+91" />
            </div>
            <div>
              <label htmlFor="interest" className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Product Interest
              </label>
              <select id="interest" name="interest" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className={fieldClass}
                placeholder="Quantities, timelines, site location"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary py-4 text-[10px] tracking-[0.32em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Send on WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919415112872?text=Hello%20Gupta%20Refractories%2C%20I%27d%20like%20an%20enquiry."
      target="_blank"
      rel="noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 border border-border bg-card/90 px-4 py-3 text-[10px] tracking-[0.28em] uppercase shadow-lg backdrop-blur transition-colors hover:border-accent hover:text-accent"
    >
      WhatsApp
    </a>
  );
}