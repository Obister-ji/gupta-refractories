import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isSceneHovered, setIsSceneHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch / coarse pointer devices
    const mq = window.matchMedia("(pointer: coarse)");
    if (mq.matches || "ontouchstart" in window) {
      setIsTouch(true);
      return;
    }

    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Fast pinpoint update
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check hover target
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = Boolean(
          target.closest(
            'a, button, [role="button"], input, select, textarea, .cursor-pointer, [data-interactive="true"]'
          )
        );
        setIsHovered(interactive);

        const in3D = Boolean(target.closest("canvas, #top, .hero-sweep"));
        setIsSceneHovered(in3D && !interactive);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    // Smooth lerp loop for the trailing precision ring
    const render = () => {
      const lerpFactor = 0.18;
      ringX += (mouseX - ringX) * lerpFactor;
      ringY += (mouseY - ringY) * lerpFactor;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if (isTouch) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* 1. Fluid Trailing Architectural Ring */}
      <div
        ref={ringRef}
        className="will-change-transform absolute -top-4 -left-4 flex items-center justify-center transition-[width,height,border-color,background-color] duration-200 ease-out"
        style={{
          width: isClicking ? 26 : isHovered ? 52 : isSceneHovered ? 62 : 36,
          height: isClicking ? 26 : isHovered ? 52 : isSceneHovered ? 62 : 36,
          marginLeft: isClicking ? 3 : isHovered ? -10 : isSceneHovered ? -15 : -2,
          marginTop: isClicking ? 3 : isHovered ? -10 : isSceneHovered ? -15 : -2,
        }}
      >
        <div
          className={`size-full rounded-full transition-all duration-200 backdrop-blur-[1px] relative flex items-center justify-center ${
            isClicking
              ? "border-2 border-accent bg-accent/25 scale-90"
              : isHovered
                ? "border border-emerald-400/70 bg-emerald-400/10 shadow-[0_0_15px_rgba(110,231,183,0.3)]"
                : isSceneHovered
                  ? "border border-amber-300/50 bg-amber-400/5 shadow-[0_0_12px_rgba(245,208,115,0.25)]"
                  : "border border-cream/40 bg-cream/5 shadow-[0_0_8px_rgba(245,241,232,0.15)]"
          }`}
        >
          {/* Architectural reticle ticks on the ring */}
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-cream/60 rounded-full" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-cream/60 rounded-full" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-1 w-0.5 bg-cream/60 rounded-full" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-1 w-0.5 bg-cream/60 rounded-full" />

          {/* Precision 3D Scene hint */}
          {isSceneHovered && (
            <span className="font-mono text-[7px] tracking-[0.24em] text-amber-200/80 uppercase select-none">
              3D
            </span>
          )}
        </div>
      </div>

      {/* 2. Instantaneous Pinpoint Center Dot */}
      <div
        ref={dotRef}
        className="will-change-transform absolute -top-1 -left-1 size-2 rounded-full transition-transform duration-75 ease-out"
      >
        <div
          className={`size-full rounded-full transition-all duration-150 ${
            isClicking
              ? "bg-accent scale-125 shadow-[0_0_8px_var(--gold)]"
              : isHovered
                ? "bg-emerald-300 scale-75 shadow-[0_0_6px_rgba(110,231,183,0.8)]"
                : "bg-cream shadow-[0_0_6px_rgba(255,255,255,0.8)]"
          }`}
        />
      </div>
    </div>
  );
}
