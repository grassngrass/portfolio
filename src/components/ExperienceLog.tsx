import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import Marginalia from "./Marginalia";
import { logEntries, type LogEntry } from "../data/experience";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---- time axis: JUL 2024 (0) → JUL 2028 (48 months) ---- */
const TOTAL_MONTHS = 48;

/** months since JUL 2024 for a "YYYY-MM" string */
function toMonths(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return (y - 2024) * 12 + (m - 1) - 6;
}
const toPct = (months: number) =>
  Math.max(0, Math.min(100, (months / TOTAL_MONTHS) * 100));

function nowMonths(): number {
  const d = new Date();
  return (d.getFullYear() - 2024) * 12 + d.getMonth() - 6;
}

/* year boundaries (JAN 1) on the axis */
const yearTicks = [2025, 2026, 2027, 2028].map((year) => ({
  year,
  pct: toPct((year - 2024) * 12 - 6),
}));

/* waveform geometry inside a 100 × 40 viewBox */
const LOW = 31;
const HIGH = 9;
const MIN_PULSE = 1.8; // never thinner than this, so short stints stay visible

interface Segment {
  xs: number;
  solidEnd: number;
  /** dashed continuation: ongoing role or scheduled future (e.g. degree) */
  dashEnd: number | null;
}

function segmentFor(entry: LogEntry, now: number): Segment {
  const xs = toPct(toMonths(entry.start));
  if (entry.end === "present") {
    const solidEnd = Math.max(toPct(now), xs + MIN_PULSE);
    return { xs, solidEnd, dashEnd: Math.min(solidEnd + 6, 100) };
  }
  const endM = toMonths(entry.end) + 1; // inclusive month
  if (endM > now) {
    // runs past today (the degree): solid for the elapsed part, dashed ahead
    const solidEnd = Math.max(toPct(now), xs + MIN_PULSE);
    return { xs, solidEnd, dashEnd: toPct(endM) };
  }
  return { xs, solidEnd: Math.max(toPct(endM), xs + MIN_PULSE), dashEnd: null };
}

/** one channel's waveform: LOW baseline, rising edge, HIGH while held */
function Waveform({
  seg,
  active,
  delay,
  nowPct,
}: {
  seg: Segment;
  active: boolean;
  delay: number;
  nowPct: number;
}) {
  const reduced = useReducedMotion();
  const closes = seg.dashEnd === null;
  const basePath = `M 0 ${LOW} H ${seg.xs} V ${HIGH} H ${seg.solidEnd} ${
    closes ? `V ${LOW} H 100` : ""
  }`;
  const highPath = `M ${seg.xs} ${LOW} V ${HIGH} H ${seg.solidEnd} ${
    closes ? `V ${LOW}` : ""
  }`;

  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      {/* year gridlines + the NOW cursor */}
      {yearTicks.map(({ year, pct }) => (
        <line
          key={year}
          x1={pct}
          x2={pct}
          y1={0}
          y2={40}
          stroke="var(--rule)"
          strokeWidth="1"
          opacity="0.45"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <line
        x1={nowPct}
        x2={nowPct}
        y1={0}
        y2={40}
        stroke="var(--current)"
        strokeWidth="1"
        strokeDasharray="1 1"
        opacity="0.3"
        vectorEffect="non-scaling-stroke"
      />

      {/* dormant waveform */}
      <path
        d={basePath}
        fill="none"
        stroke="var(--rule)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {/* dashed continuation for ongoing / scheduled signals */}
      {seg.dashEnd !== null && (
        <path
          d={`M ${seg.solidEnd} ${HIGH} H ${seg.dashEnd}`}
          fill="none"
          stroke={active ? "var(--current)" : "var(--ink-soft)"}
          strokeWidth="1"
          strokeDasharray="1 1.2"
          opacity="0.55"
          vectorEffect="non-scaling-stroke"
          style={{ transition: "stroke 0.4s" }}
        />
      )}

      {/* energized HIGH segment — current flows in as it scrolls into view */}
      {reduced ? (
        <path
          d={highPath}
          fill="none"
          stroke={active ? "var(--current-bright)" : "var(--current)"}
          strokeWidth="1.5"
          className="trace-glow"
          vectorEffect="non-scaling-stroke"
        />
      ) : (
        <motion.path
          d={highPath}
          fill="none"
          stroke={active ? "var(--current-bright)" : "var(--current)"}
          strokeWidth="1.5"
          className="trace-glow"
          vectorEffect="non-scaling-stroke"
          style={{ transition: "stroke 0.4s" }}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.1, ease: EASE, delay }}
        />
      )}
    </svg>
  );
}

export default function ExperienceLog() {
  const [open, setOpen] = useState<number | null>(null);
  const now = nowMonths();
  const nowPct = toPct(now);

  return (
    <section id="log" className="relative py-24 md:py-40">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 02 — EXPERIENCE LOG" />

        <Reveal>
          <p className="mb-10 max-w-[60ch] font-mono text-[11px] leading-relaxed tracking-[0.06em] text-ink-soft">
            SIX CHANNELS, CAPTURED JUL 2024 → JUL 2028. A CHANNEL READS HIGH
            WHILE THE ROLE IS HELD — SELECT ONE FOR ITS ENTRY.
          </p>

          {/* axis header */}
          <div className="grid grid-cols-[96px_minmax(0,1fr)] items-end gap-3 md:grid-cols-[150px_minmax(0,1fr)_170px] md:gap-6">
            <span aria-hidden="true" />
            <div className="relative h-6" aria-hidden="true">
              {yearTicks.map(({ year, pct }) => (
                <span
                  key={year}
                  className="absolute bottom-0 -translate-x-1/2 font-mono text-[10px] tracking-[0.12em] text-ink-soft"
                  style={{ left: `${pct}%` }}
                >
                  {year}
                </span>
              ))}
              {nowPct > 2 && nowPct < 98 && (
                <span
                  className="absolute -bottom-5 -translate-x-1/2 font-mono text-[9px] tracking-[0.14em] text-accent"
                  style={{ left: `${nowPct}%` }}
                >
                  NOW
                </span>
              )}
            </div>
            <span className="hidden md:block" aria-hidden="true" />
          </div>

          {/* the capture */}
          <ol className="mt-7 border-y border-rule">
            {logEntries.map((entry, i) => {
              const isOpen = open === i;
              const seg = segmentFor(entry, now);
              const panelId = `log-panel-${i}`;
              return (
                <li
                  key={entry.channel}
                  className={`transition-colors duration-500 ${
                    i > 0 ? "border-t border-rule" : ""
                  } ${isOpen ? "bg-accent/[0.04]" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[96px_minmax(0,1fr)] items-center gap-3 py-2 text-left transition-colors hover:bg-accent/[0.03] md:grid-cols-[150px_minmax(0,1fr)_170px] md:gap-6"
                  >
                    <span
                      className={`font-mono text-[13px] font-medium leading-tight tracking-[0.08em] transition-colors duration-300 md:text-sm ${
                        isOpen ? "text-accent" : "text-ink"
                      }`}
                    >
                      <span className="block text-[9px] font-normal tracking-[0.14em] text-ink-soft">
                        CH 0{i + 1}
                      </span>
                      {entry.channel}
                    </span>

                    <span className="block h-12 md:h-14">
                      <Waveform
                        seg={seg}
                        active={isOpen}
                        delay={i * 0.12}
                        nowPct={nowPct}
                      />
                    </span>

                    <span
                      className={`hidden text-right font-mono text-[10px] tracking-[0.1em] transition-colors duration-300 md:block ${
                        isOpen ? "text-accent" : "text-ink-soft"
                      }`}
                    >
                      {entry.dates}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pt-2 md:pl-[174px]">
                          <p className="font-mono text-[11px] tracking-[0.16em] text-accent md:hidden">
                            {entry.dates}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-semibold text-ink md:mt-0 md:text-3xl">
                            {entry.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs tracking-[0.12em] text-ink-soft">
                            {entry.org}
                          </p>
                          <p className="mt-3 max-w-[60ch] font-body text-base leading-[1.7] text-ink md:text-lg">
                            {entry.line}
                          </p>
                          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-ink-soft">
                            {entry.tags.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.12em] text-ink-soft">
            <span className="flex items-center gap-2">
              <svg viewBox="0 0 28 10" className="h-2.5 w-7" aria-hidden="true">
                <path
                  d="M 0 8 H 8 V 2 H 20 V 8 H 28"
                  fill="none"
                  stroke="var(--current)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              HIGH = ROLE HELD
            </span>
            <span className="flex items-center gap-2">
              <svg viewBox="0 0 28 10" className="h-2.5 w-7" aria-hidden="true">
                <path
                  d="M 0 5 H 28"
                  fill="none"
                  stroke="var(--ink-soft)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              DASHED = ONGOING
            </span>
          </div>
        </Reveal>

        <Marginalia top="8rem">est. 2024 →</Marginalia>
      </div>
    </section>
  );
}
