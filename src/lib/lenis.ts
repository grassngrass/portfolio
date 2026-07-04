import Lenis from "lenis";

let lenis: Lenis | null = null;

export function initLenis(): (() => void) | undefined {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ lerp: 0.11 });
  let frame = 0;
  const raf = (time: number) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(frame);
    lenis?.destroy();
    lenis = null;
  };
}

/** fixed nav (64px) + breathing room below it */
const NAV_CLEARANCE = 104;

/** Smooth-scroll to an element id so its content (not its top padding)
 *  lands just below the fixed nav. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // let the section's own top padding absorb the nav instead of stacking
  // an extra gap on top of it
  const paddingTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
  const offset = paddingTop - NAV_CLEARANCE;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.1 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
