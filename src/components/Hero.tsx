import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { scrollToId } from "../lib/lenis";
import { SITE } from "../data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

function useChennaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Thin horizontal schematic trace with right-angle bends, node pads and a
 *  resistor zigzag. A green pulse of current travels along it every few
 *  seconds while the nodes idle with a slow breathing glow. */
function SchematicTrace() {
  const reduced = useReducedMotion();
  const d =
    "M 0 48 L 160 48 L 160 24 L 372 24 l 10 -14 l 20 28 l 20 -28 l 20 28 l 20 -28 l 10 14 L 700 24 L 700 56 L 940 56 L 940 40 L 1200 40";
  return (
    <svg
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      className="h-16 w-full overflow-visible md:h-20"
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke="var(--rule)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {!reduced && (
        <motion.path
          d={d}
          fill="none"
          stroke="var(--current-bright)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          /* gap (109) ≥ path length (100) + dash (9), so exactly one pulse
             exists per period and it never wraps back mid-travel */
          strokeDasharray="9 109"
          className="trace-glow"
          initial={{ strokeDashoffset: 9 }}
          animate={{ strokeDashoffset: -109 }}
          transition={{
            duration: 2.4,
            ease: "easeInOut",
            delay: 1.1,
            repeat: Infinity,
            repeatDelay: 4,
          }}
        />
      )}
      <motion.g
        fill="var(--paper)"
        stroke="var(--current)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="80" cy="48" r="4" />
        <circle cx="600" cy="24" r="4" />
        <circle cx="820" cy="56" r="4" />
        <rect x="1074" y="34" width="12" height="12" />
        <circle cx="1080" cy="40" r="2" fill="var(--current)" stroke="none" />
      </motion.g>
    </svg>
  );
}

export default function Hero() {
  const time = useChennaiTime();

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-between pb-8 pt-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <motion.div
          className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em] text-ink-soft md:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span>FIELD JOURNAL — VOL. III</span>
          <span>
            CHENNAI, IN{" "}
            <span className="ml-2 tabular-nums text-ink" aria-live="off">
              {time || "00:00:00"} IST
            </span>
          </span>
        </motion.div>
      </div>

      {/* name block, vertically centered in the free space */}
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <h1 className="font-display font-semibold leading-[0.98] tracking-tight text-ink">
          {["BHAKTI", "KULKARNI"].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block text-[clamp(2.5rem,11vw,6rem)]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.14 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 font-mono text-xs tracking-[0.14em] text-ink-soft md:text-sm"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
        >
          backend systems · ai/ml — Go · Python · TypeScript
        </motion.p>

        <motion.p
          className="mt-8 max-w-[52ch] font-body text-lg leading-[1.65] text-ink md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
        >
          Field notes from a systems engineer in the making. I like the parts of software nobody sees — backends that stay calm when everything's on fire, and models that quietly learn to read and answer. Third-year ECM at VIT Chennai, shipping zero-to-one at startups.
        </motion.p>
      </div>

      {/* signature motif + bottom corners */}
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <SchematicTrace />
        </motion.div>

        <motion.div
          className="mt-8 flex items-baseline justify-between font-mono text-[11px] text-ink-soft md:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <button
            onClick={() => scrollToId("about")}
            className="link-draw transition-colors hover:text-accent"
          >
            scroll to read ↓
          </button>
          <span className="flex gap-4">
            <a
              className="link-draw transition-colors hover:text-accent"
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
            >
              [github]
            </a>
            <a
              className="link-draw transition-colors hover:text-accent"
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              [linkedin]
            </a>
            <a
              className="link-draw transition-colors hover:text-accent"
              href={`mailto:${SITE.email}`}
            >
              [mail]
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
