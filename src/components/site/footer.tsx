import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="relative z-20 bg-ink py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <img
              src={logo}
              alt="Gupta Refractories emblem"
              width={96}
              height={96}
              loading="lazy"
              className="size-16 rounded-full bg-cream"
            />
            <p className="mt-5 max-w-xs font-serif text-lg leading-snug text-cream">
              Precision, craftsmanship and trust — supplied from Jhansi since 2001.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-[11px] tracking-[0.2em] text-cream/60 uppercase">
            <a href="/#legacy" className="hover:text-accent">Legacy</a>
            <a href="/#products" className="hover:text-accent">Products</a>
            <a href="/#partners" className="hover:text-accent">Partners</a>
            <a href="/#clients" className="hover:text-accent">Clients</a>
            <a href="/#testimonials" className="hover:text-accent">Testimonials</a>
            <a href="/#gallery" className="hover:text-accent">Gallery</a>
            <a href="/#contact" className="hover:text-accent">Contact</a>
          </nav>
        </div>

        <div className="hairline mt-14" />
        <p className="mt-8 text-[10px] tracking-[0.24em] text-cream/45 uppercase">
          © Gupta Refractories, Gandhi Groups — Since 2001.
        </p>
      </div>
    </footer>
  );
}