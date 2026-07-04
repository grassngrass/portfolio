import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion, useInView, useScroll } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Marginalia from "./Marginalia";
import { logEntries, type LogEntry } from "../data/experience";

function LogItem({
  entry,
  registerNode,
  index,
}: {
  entry: LogEntry;
  registerNode: (index: number, el: HTMLSpanElement | null) => void;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // "active zone": the band around the viewport center
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });

  return (
    <li ref={ref} className="group relative">
      {/* node: circle + square pad, sitting on the trace */}
      <span
        ref={(el) => registerNode(index, el)}
        className="absolute -left-[46px] top-1 block h-5 w-5 md:-left-[78px]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 20 20"
          className="h-5 w-5 overflow-visible transition-[filter] duration-500 group-hover:drop-shadow-[0_0_5px_rgba(76,154,95,0.75)]"
        >
          <rect
            x="2.5"
            y="2.5"
            width="15"
            height="15"
            fill="var(--paper)"
            stroke={active ? "var(--current-bright)" : "var(--rule)"}
            strokeWidth="1"
            style={{ transition: "stroke 0.5s" }}
          />
          <circle
            cx="10"
            cy="10"
            r="4"
            fill={active ? "var(--current-bright)" : "var(--paper)"}
            stroke={active ? "var(--current)" : "var(--rule)"}
            strokeWidth="1"
            style={{ transition: "fill 0.5s, stroke 0.5s" }}
          />
        </svg>
        {active && (
          <span className="node-ring absolute inset-0 rounded-full border border-accent-bright" />
        )}
      </span>

      <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
        <p
          className={`font-mono text-[11px] tracking-[0.16em] transition-colors duration-500 ${
            active ? "text-accent" : "text-ink-soft"
          }`}
        >
          {entry.dates}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">
          {entry.title}
        </h3>
        <p className="mt-1 font-mono text-xs tracking-[0.12em] text-ink-soft">
          {entry.org}
        </p>
        <p className="mt-3 max-w-[60ch] font-body text-base leading-[1.7] text-ink md:text-lg">
          {entry.line}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-ink-soft">
          {entry.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
      </div>
    </li>
  );
}

export default function ExperienceLog() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<Array<HTMLSpanElement | null>>([]);
  const [d, setD] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const pts = nodeEls.current
      .filter((el): el is HTMLSpanElement => el !== null)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - rect.left + r.width / 2,
          y: r.top - rect.top + r.height / 2,
        };
      });
    if (pts.length === 0) return;

    // on mobile the trace simplifies to a straight energized line
    const straight = window.innerWidth < 768;
    let path = `M ${pts[0].x} 0`;
    let prevX = pts[0].x;
    pts.forEach((p, i) => {
      if (!straight && i > 0) {
        // a right-angle jog between consecutive nodes, PCB style
        const jogX = p.x + (i % 2 === 1 ? 22 : -14);
        const midY = (pts[i - 1].y + p.y) / 2;
        path += ` L ${prevX} ${midY - 18} L ${jogX} ${midY - 18} L ${jogX} ${midY + 18} L ${p.x} ${midY + 18}`;
      }
      path += ` L ${p.x} ${p.y}`;
      prevX = p.x;
    });
    path += ` L ${prevX} ${rect.height}`;
    setD(path);
    setSize({ w: rect.width, h: rect.height });
  }, []);

  const registerNode = useCallback(
    (index: number, el: HTMLSpanElement | null) => {
      nodeEls.current[index] = el;
    },
    [],
  );

  useEffect(() => {
    measure();
    const wrap = wrapRef.current;
    const ro = new ResizeObserver(measure);
    if (wrap) ro.observe(wrap);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // current flows down the circuit as the log scrolls past the viewport center
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 0.7", "end 0.5"],
  });

  return (
    <section id="log" className="relative py-24 md:py-40">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 02 — EXPERIENCE LOG" />

        <div ref={wrapRef} className="relative">
          {d && (
            <svg
              className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible"
              viewBox={`0 0 ${size.w} ${size.h}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* dormant trace */}
              <path
                d={d}
                fill="none"
                stroke="var(--rule)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              {/* energized trace, drawn progressively by scroll */}
              <motion.path
                d={d}
                fill="none"
                stroke="var(--current-bright)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                className="trace-glow"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          )}

          <ol className="space-y-16 pl-[56px] md:pl-[112px]">
            {logEntries.map((entry, i) => (
              <LogItem
                key={entry.title}
                entry={entry}
                index={i}
                registerNode={registerNode}
              />
            ))}
          </ol>
        </div>

        <Marginalia top="8rem">est. 2024 →</Marginalia>
      </div>
    </section>
  );
}
