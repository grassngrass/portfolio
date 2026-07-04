import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import Marginalia from "./Marginalia";
import { projects } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Work({
  openIndex,
  setOpenIndex,
}: {
  openIndex: number | null;
  setOpenIndex: (i: number | null) => void;
}) {
  return (
    <section id="work" className="relative py-24 md:py-40">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 03 — SELECTED WORK" />

        <Reveal>
          <ol>
            {projects.map((project, i) => {
              const open = openIndex === i;
              const panelId = `work-panel-${project.index}`;
              return (
                <li
                  key={project.id}
                  id={`work-${project.index}`}
                  className={`border-b border-rule transition-colors duration-500 ${
                    open ? "bg-accent/[0.04]" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_4.5rem] items-baseline gap-x-4 py-6 text-left transition-colors hover:bg-accent/[0.03] md:grid-cols-[3rem_auto_minmax(0,1fr)_auto_5rem] md:gap-x-6"
                  >
                    <span
                      className={`font-mono text-sm transition-colors duration-300 ${
                        open ? "text-accent" : "text-ink-soft"
                      }`}
                    >
                      {project.index}
                    </span>

                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-display text-2xl font-semibold leading-tight text-ink md:text-3xl">
                          {project.name}
                        </span>
                        {project.badge && (
                          <span className="inline-block border border-accent px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-accent">
                            {project.badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-1.5 block font-mono text-[11px] text-ink-soft md:hidden">
                        {project.hook}
                      </span>
                    </span>

                    <span className="hidden min-w-0 truncate font-mono text-[11px] text-ink-soft md:block">
                      {project.hook}
                    </span>

                    <span className="hidden justify-self-end whitespace-nowrap font-mono text-[11px] tracking-[0.06em] text-ink-soft md:block">
                      {project.stack.slice(0, 2).join(" · ")}
                    </span>

                    <span
                      className={`justify-self-end font-mono text-xs transition-colors duration-300 ${
                        open ? "text-accent" : "text-ink-soft"
                      }`}
                    >
                      {open ? "[− close]" : "[+ more]"}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 md:pl-[4.5rem]">
                          <p className="max-w-[65ch] font-body text-base leading-[1.7] text-ink md:text-lg">
                            {project.narrative}
                          </p>
                          <p className="mt-6 font-mono text-[11px] tracking-[0.12em] text-ink-soft">
                            <span className="text-accent">SPECS</span> —{" "}
                            {project.specs}
                          </p>
                          <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink-soft">
                            <span className="text-accent">STACK</span> —{" "}
                            {project.stack.join(" · ")}
                          </p>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="border border-ink px-4 py-2 font-mono text-xs text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-paper"
                            >
                              [view on github →]
                            </a>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noreferrer"
                                className="border border-ink px-4 py-2 font-mono text-xs text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-paper"
                              >
                                [live ↗]
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <Marginalia top="8rem">see also: instruments, fig. 04</Marginalia>
      </div>
    </section>
  );
}
