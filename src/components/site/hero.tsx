import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import hero from "@/assets/hero-showroom.jpg";
import { useIsMobile } from "@/hooks/use-mobile";
import type { SceneVariant } from "./hero-scene";

const HeroScene = lazy(() => import("./hero-scene"));

const MARKERS = [
  { x: "58%", y: "26%", label: "839 / 603", delay: "1.2s" },
  { x: "78%", y: "44%", label: "412 / 218", delay: "2.4s" },
  { x: "64%", y: "68%", label: "907 / 155", delay: "3.1s" },
  { x: "88%", y: "72%", label: "336 / 741", delay: "4.0s" },
];

const MEASURES = [
  { x: "54%", y: "38%", w: "12%", h: "16%", delay: "2.0s" },
  { x: "72%", y: "56%", w: "16%", h: "12%", delay: "3.4s" },
];

function Reticle({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="relative block size-4">
        <span className="absolute top-1/2 left-0 h-px w-full bg-gold/70" />
        <span className="absolute top-0 left-1/2 h-full w-px bg-gold/70" />
        <span className="absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </span>
      <span className="font-mono text-[9px] tracking-[0.24em] text-gold/70">{label}</span>
    </span>
  );
}

export function Hero() {
  const isMobile = useIsMobile();
  const [variant, setVariant] = useState<SceneVariant>("bathroom");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Spontaneous continuous cycling between Bathroom and Kitchen
  useEffect(() => {
    if (reduced || isMobile) return;
    const interval = setInterval(() => {
      setVariant((prev) => (prev === "bathroom" ? "kitchen" : "bathroom"));
    }, 8000);
    return () => clearInterval(interval);
  }, [reduced, isMobile, variant]);

  const use3d = !isMobile && !reduced;

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink">
      {/* Scene / fallback layer */}
      <div className="absolute inset-0">
        {use3d ? (
          <ClientOnly
            fallback={
              <img
                src={hero}
                alt=""
                aria-hidden
                className="size-full object-cover opacity-40"
              />
            }
          >
            <Suspense
              fallback={
                <img
                  src={hero}
                  alt=""
                  aria-hidden
                  className="size-full object-cover opacity-40"
                />
              }
            >
              <div className="absolute inset-0 md:left-[28%]">
                <HeroScene variant={variant} />
              </div>
            </Suspense>
          </ClientOnly>
        ) : (
          <img
            src={hero}
            alt="Gupta Refractories showroom with tiles, sanitaryware and CP fittings"
            width={1920}
            height={1200}
            className="size-full object-cover"
          />
        )}
      </div>

      {/* Atmosphere: diagonal light sweep */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="hero-sweep" />
      </div>

      {/* Precision markers + measuring outlines */}
      {use3d && (
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {MEASURES.map((m) => (
            <span
              key={m.x + m.y}
              className="hero-measure absolute rounded-sm border border-gold/45"
              style={{
                left: m.x,
                top: m.y,
                width: m.w,
                height: m.h,
                animationDelay: m.delay,
              }}
            />
          ))}
          {MARKERS.map((m) => (
            <span
              key={m.label}
              className="hero-marker absolute"
              style={{ left: m.x, top: m.y, animationDelay: m.delay }}
            >
              <Reticle label={m.label} />
            </span>
          ))}
        </div>
      )}

      {/* Legibility scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85 md:bg-gradient-to-r md:from-black/85 md:via-black/55 md:to-black/25" />

      {/* Foreground copy */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-28">
        <div className="max-w-xl text-center md:text-left">
          <p
            className="animate-fade-in text-[10px] tracking-[0.42em] uppercase"
            style={{ color: "var(--gold-soft)" }}
          >
            Quality · Supply · Trust
          </p>
          <h1
            className="animate-fade-in mt-7 font-serif text-[clamp(2.6rem,6.4vw,5.2rem)] leading-[1.02] font-light tracking-tight text-cream"
            style={{ animationDelay: "60ms", animationFillMode: "backwards" }}
          >
            Every Space,
            <span className="block italic" style={{ color: "var(--gold-soft)" }}>
              Perfectly Built.
            </span>
          </h1>
          <p
            className="animate-fade-in mt-7 max-w-lg text-sm leading-relaxed text-cream/70 sm:text-base"
            style={{ animationDelay: "120ms", animationFillMode: "backwards" }}
          >
            From tiles to fittings — Gupta Refractories supplies everything your bathroom,
            kitchen, and build need, under one roof.
          </p>

          <div
            className="animate-fade-in mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            style={{ animationDelay: "180ms", animationFillMode: "backwards" }}
          >
            <a
              href="/#products"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-xs tracking-[0.2em] uppercase text-accent-foreground transition-transform duration-200 hover:scale-[1.03]"
            >
              Explore Products
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-cream/30 px-7 py-3 text-xs tracking-[0.2em] uppercase text-cream/85 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Request a Quote
            </a>
          </div>

          {use3d && (
            <div className="mt-10 flex items-center justify-center gap-2 md:justify-start">
              <span className="text-[9px] tracking-[0.28em] text-cream/40 uppercase">
                Scene
              </span>
              {(["bathroom", "kitchen"] as SceneVariant[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  aria-pressed={variant === v}
                  className={`rounded-full border px-4 py-1.5 text-[10px] tracking-[0.22em] uppercase transition-colors duration-200 ${
                    variant === v
                      ? "border-accent/80 bg-accent/15 text-accent font-medium shadow-[0_0_12px_rgba(201,160,92,0.2)]"
                      : "border-cream/20 text-cream/50 hover:text-cream/80 hover:border-cream/40"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <a
        href="/#products"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] tracking-[0.32em] text-cream/55 uppercase transition-colors hover:text-gold"
      >
        Scroll
        <span className="mx-auto mt-3 block h-10 w-px bg-cream/35" />
      </a>
    </section>
  );
}
