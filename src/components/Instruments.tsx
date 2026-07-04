import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import {
  filterCategories,
  skills,
  type Skill,
  type SkillCategory,
} from "../data/skills";

/* one abstract 1px-stroke glyph per category */
function Glyph({ cat }: { cat: SkillCategory }) {
  const common = {
    fill: "none",
    stroke: "var(--ink-soft)",
    strokeWidth: 1,
  } as const;
  return (
    <svg viewBox="0 0 24 24" className="glyph h-5 w-5" aria-hidden="true">
      {cat === "LANGUAGES" && (
        <>
          <path d="M9 6 L15 12 L9 18" {...common} />
          <path d="M17 16 L20 16" {...common} />
        </>
      )}
      {cat === "BACKEND" && (
        <>
          <circle cx="6" cy="12" r="3" {...common} />
          <circle cx="18" cy="12" r="3" {...common} />
          <path d="M9 12 L15 12" {...common} />
        </>
      )}
      {cat === "FRONTEND" && (
        <>
          <rect x="4" y="7" width="12" height="10" {...common} />
          <rect x="8" y="4" width="12" height="10" {...common} />
        </>
      )}
      {cat === "AI·ML" && (
        <path d="M3 16 L8 11 L11 14 L16 6 L21 10" {...common} />
      )}
      {cat === "DATA" && (
        <>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.5" {...common} />
          <path d="M5 6.5 V17.5 C5 18.9 8.1 20 12 20 C15.9 20 19 18.9 19 17.5 V6.5" {...common} />
        </>
      )}
      {cat === "TOOLS" && (
        <>
          <circle cx="12" cy="12" r="6" {...common} />
          <path d="M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21" {...common} />
        </>
      )}
    </svg>
  );
}

/* irregular column spans (lg): each row of four cells sums to 8 columns */
const spanPattern = [
  2, 1, 3, 2, 3, 2, 2, 1, 1, 2, 2, 3, 2, 3, 1, 2,
  2, 2, 3, 1, 3, 1, 2, 2, 1, 3, 2, 2, 2, 2, 1, 3,
];
const spanClass: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

function Cell({
  skill,
  span,
  dimmed,
  delay,
  onOpenProject,
}: {
  skill: Skill;
  span: number;
  dimmed: boolean;
  delay: number;
  onOpenProject: (projectIndex: string) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // magnetic hover: content leans 2–4px toward the cursor
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !contentRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    contentRef.current.style.transform = `translate(${dx * 6}px, ${dy * 5}px)`;
  };
  const onMouseLeave = () => {
    if (contentRef.current) contentRef.current.style.transform = "";
  };

  return (
    <div
      className={`instrument-cell group col-span-1 bg-paper transition-opacity duration-500 hover:bg-accent/[0.04] ${spanClass[span]} ${
        dimmed ? "pointer-events-none opacity-25" : "opacity-100"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={contentRef}
        className="flex h-full min-h-[108px] flex-col justify-between p-5 transition-transform duration-300 ease-out"
      >
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.16em] text-ink-soft">
            {skill.label}
          </span>
          <Glyph cat={skill.cat} />
        </div>
        <p className="mt-3 font-mono text-[13px] font-medium tracking-[0.06em] text-ink">
          {skill.name}
        </p>
        <p className="mt-2 h-4 font-mono text-[10px] tracking-[0.1em] text-ink-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {skill.usedIn.length > 0 && (
            <>
              USED IN:{" "}
              {skill.usedIn.map((idx, i) => (
                <span key={idx}>
                  {i > 0 && " · "}
                  <button
                    type="button"
                    onClick={() => onOpenProject(idx)}
                    className="text-accent underline decoration-dotted underline-offset-2 hover:decoration-solid"
                    aria-label={`Open project ${idx}`}
                  >
                    {idx}
                  </button>
                </span>
              ))}
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default function Instruments({
  onOpenProject,
}: {
  onOpenProject: (projectIndex: string) => void;
}) {
  const [filter, setFilter] = useState<"ALL" | SkillCategory>("ALL");

  return (
    <section id="instruments" className="relative py-24 md:py-40">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 04 — INSTRUMENTS" />

        {/* category filter */}
        <Reveal>
          <div
            className="mb-10 flex flex-wrap items-baseline gap-x-1 gap-y-2 font-mono text-xs"
            role="group"
            aria-label="Filter instruments by category"
          >
            {filterCategories.map((cat, i) => (
              <span key={cat} className="flex items-baseline">
                {i > 0 && (
                  <span className="mx-2 text-rule" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`tracking-[0.1em] transition-colors duration-300 ${
                    filter === cat
                      ? "text-accent"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              </span>
            ))}
          </div>
        </Reveal>

        {/* the specimen board */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-4 lg:grid-cols-8">
            {skills.map((skill, i) => {
              const dimmed = filter !== "ALL" && skill.cat !== filter;
              return (
                <Cell
                  key={skill.name}
                  skill={skill}
                  span={spanPattern[i % spanPattern.length]}
                  dimmed={dimmed}
                  delay={(i % 8) * 25}
                  onOpenProject={onOpenProject}
                />
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-4">
            <div className="dim-line flex-1" aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-soft">
              {skills.length} INSTRUMENTS — CALIBRATED
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
