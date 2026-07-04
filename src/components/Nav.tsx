import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToId } from "../lib/lenis";

const EASE = [0.22, 1, 0.36, 1] as const;

const links = [
  { label: "about", id: "about" },
  { label: "log", id: "log" },
  { label: "work", id: "work" },
  { label: "instruments", id: "instruments" },
  { label: "contact", id: "contact" },
];

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const { id } of links) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-40 bg-paper/95 transition-[border-color] duration-500 ${
          scrolled ? "border-b border-rule" : "border-b border-transparent"
        }`}
        aria-label="Primary"
      >
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6 md:px-16">
          <button
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0 });
              scrollToId("top");
            }}
            className="font-display text-xl font-semibold tracking-tight text-ink"
            aria-label="Back to top"
          >
            BK
          </button>

          {/* desktop links */}
          <div className="hidden items-baseline gap-7 font-mono text-[13px] md:flex">
            <button
              onClick={onOpenPalette}
              className="group flex items-baseline gap-2 text-ink-soft transition-colors hover:text-ink"
            >
              <span className="link-draw">
                <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {"// "}
                </span>
                index
              </span>
              <span className="rounded-none border border-rule px-1.5 py-0.5 text-[10px] text-ink-soft transition-colors group-hover:border-accent group-hover:text-accent">
                ⌘K
              </span>
            </button>
            {links.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="group relative text-ink-soft transition-colors hover:text-ink"
                aria-current={active === id ? "true" : undefined}
              >
                {active === id && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
                  />
                )}
                <span className="link-draw">
                  <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {"// "}
                  </span>
                  {label}
                </span>
              </button>
            ))}
          </div>

          {/* mobile trigger */}
          <button
            className="font-mono text-[13px] text-ink md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? "[ close ]" : "[ menu ]"}
          </button>
        </div>
      </nav>

      {/* mobile full-screen paper overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-30 bg-paper md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mx-auto flex h-full w-full max-w-[1200px] flex-col justify-center gap-2 px-6">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPalette();
                }}
                className="overflow-hidden py-1 text-left"
              >
                <motion.span
                  className="block font-display text-5xl font-semibold text-ink"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
                >
                  index
                </motion.span>
              </button>
              {links.map(({ label, id }, i) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className="overflow-hidden py-1 text-left"
                >
                  <motion.span
                    className="block font-display text-5xl font-semibold text-ink"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: EASE,
                      delay: 0.1 + i * 0.06,
                    }}
                  >
                    {label}
                    {active === id && (
                      <span
                        aria-hidden="true"
                        className="mb-6 ml-3 inline-block h-2 w-2 rounded-full bg-accent"
                      />
                    )}
                  </motion.span>
                </button>
              ))}
              <motion.p
                className="mt-10 font-mono text-xs text-ink-soft"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                FIELD JOURNAL — VOL. III
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
