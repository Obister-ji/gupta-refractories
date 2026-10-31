import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpg";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCart } from "lucide-react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Legacy", href: "/#legacy" },
  { label: "Products", href: "/#products" },
  { label: "Partners", href: "/#partners" },
  { label: "Clients", href: "/#clients" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const { cartCount, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ease-out flex items-center ${
        condensed
          ? "h-14 border-b border-black/10 bg-white/95 text-ink backdrop-blur-xl shadow-sm"
          : "h-20 border-b border-transparent text-cream bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl w-full items-center justify-between px-6 transition-colors duration-200 ${
          condensed ? "text-ink" : "text-cream"
        }`}
      >
        <a href="/#top" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Gupta Refractories emblem"
            className={`rounded-full bg-cream transition-all duration-200 ease-out ${
              condensed ? "size-9" : "size-11"
            }`}
            width={96}
            height={96}
          />
          <span className="hidden sm:block">
            <span className="block font-serif text-lg leading-none tracking-tight">
              Gupta Refractories
            </span>
            <span
              className={`block text-[10px] tracking-[0.28em] uppercase ${
                condensed ? "text-ink/60" : "text-cream/60"
              }`}
            >
              Gandhi Groups · Since 2001
            </span>
          </span>
        </a>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-xs tracking-[0.2em] uppercase transition-colors hover:text-accent ${
                  condensed ? "text-ink/75 hover:text-accent" : "text-cream/75 hover:text-accent"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(true)}
            className={`relative p-2 rounded-full cursor-pointer transition-colors ${
              condensed ? "hover:bg-black/5 text-ink" : "hover:bg-cream/10 text-cream"
            }`}
            aria-label="View Quotation List"
            title="View Quotation List"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-ink text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/admin"
            className={`hidden sm:inline-block text-[10px] tracking-[0.2em] uppercase hover:text-accent border px-3 py-1.5 transition-colors ${
              condensed
                ? "border-ink/20 text-ink/80 hover:border-accent hover:text-accent"
                : "border-cream/20 text-cream/75 hover:border-accent hover:text-accent"
            }`}
          >
            Sign In
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`flex size-10 flex-col items-center justify-center gap-1.5 md:hidden ${
              condensed ? "text-ink" : "text-cream"
            }`}
          >
            <span className="h-px w-6 bg-current" />
            <span className="h-px w-6 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-fade-in border-t border-border/60 bg-background/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <ul className="space-y-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}