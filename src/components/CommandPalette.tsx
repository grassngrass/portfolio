import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToId } from "../lib/lenis";
import { SITE } from "../data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Entry {
  label: string;
  tag: string;
  run: () => void;
}

/** simple subsequence fuzzy match */
function fuzzy(query: string, target: string): boolean {
  const q = query.toLowerCase().replace(/\s+/g, "");
  const t = target.toLowerCase();
  let i = 0;
  for (const ch of t) {
    if (ch === q[i]) i++;
    if (i === q.length) return true;
  }
  return q.length === 0;
}

export default function CommandPalette({
  open,
  onClose,
  showToast,
}: {
  open: boolean;
  onClose: () => void;
  showToast: (msg: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<Entry[]>(() => {
    const goTo = (id: string) => () => {
      onClose();
      // wait a beat so the overlay is gone before scrolling
      setTimeout(() => scrollToId(id), 60);
    };
    return [
      { label: "abstract", tag: "FIG. 01", run: goTo("about") },
      { label: "experience log", tag: "FIG. 02", run: goTo("log") },
      { label: "selected work", tag: "FIG. 03", run: goTo("work") },
      { label: "instruments", tag: "FIG. 04", run: goTo("instruments") },
      { label: "correspondence", tag: "FIG. 05", run: goTo("contact") },
      {
        label: "copy email",
        tag: "ACTION",
        run: () => {
          navigator.clipboard.writeText(SITE.email).then(
            () => showToast("copied ✓"),
            () => showToast("copy failed — " + SITE.email),
          );
          onClose();
        },
      },
      {
        label: "open github",
        tag: "LINK ↗",
        run: () => {
          window.open(SITE.github, "_blank", "noopener");
          onClose();
        },
      },
      {
        label: "open linkedin",
        tag: "LINK ↗",
        run: () => {
          window.open(SITE.linkedin, "_blank", "noopener");
          onClose();
        },
      },
      {
        label: "download resume (pdf)",
        tag: "FILE ↓",
        run: () => {
          const a = document.createElement("a");
          a.href = SITE.resume;
          a.download = "bhakti-kulkarni-resume.pdf";
          a.click();
          onClose();
        },
      },
    ];
  }, [onClose, showToast]);

  const filtered = useMemo(
    () => entries.filter((e) => fuzzy(query, e.label)),
    [entries, query],
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      // focus after the overlay mounts
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selected]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label="Index"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          onKeyDown={onKeyDown}
        >
          <div className="mx-auto w-full max-w-[720px] px-6 pb-24 pt-24 md:pt-32">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-soft">
                INDEX — FIELD JOURNAL, VOL. III
              </p>
              <button
                onClick={onClose}
                className="font-mono text-xs text-ink-soft transition-colors hover:text-accent"
              >
                [ esc ]
              </button>
            </div>
            <div className="mt-3 h-px bg-rule" />

            {/* search field with blinking block cursor */}
            <div className="relative mt-10 flex items-center border-b border-rule pb-3">
              <span className="mr-3 font-mono text-sm text-accent" aria-hidden="true">
                &gt;
              </span>
              <div className="relative min-h-[1.4em] flex-1 font-mono text-sm text-ink">
                <span className="whitespace-pre">{query}</span>
                <span className="block-cursor ml-px" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="absolute inset-0 w-full bg-transparent font-mono text-sm text-transparent caret-transparent outline-none"
                  aria-label="Search the index"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
            </div>

            <ul role="listbox" aria-label="Index entries" className="mt-8">
              {filtered.map((entry, i) => (
                <motion.li
                  key={entry.label}
                  role="option"
                  aria-selected={i === selected}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.035 }}
                >
                  <button
                    onClick={entry.run}
                    onMouseEnter={() => setSelected(i)}
                    className={`flex w-full items-baseline px-2 py-2.5 text-left font-mono text-sm transition-colors ${
                      i === selected
                        ? "bg-accent/5 text-accent"
                        : "text-ink hover:text-accent"
                    }`}
                  >
                    <span>{entry.label}</span>
                    <span className="leader" aria-hidden="true" />
                    <span
                      className={
                        i === selected ? "text-accent" : "text-ink-soft"
                      }
                    >
                      {entry.tag}
                    </span>
                  </button>
                </motion.li>
              ))}
              {filtered.length === 0 && (
                <li className="px-2 py-4 font-mono text-sm text-ink-soft">
                  no entries found — try fewer letters
                </li>
              )}
            </ul>

            <p className="mt-12 font-mono text-[11px] text-ink-soft">
              ↑↓ navigate · enter select · esc close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
