import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Marginalia from "./Marginalia";

const specRows = [
  { label: "LOCATION", value: "Chennai, IN" },
  { label: "DEGREE", value: "B.Tech ECM, VIT Chennai '28" },
  { label: "CGPA", value: "8.5 / 10" },
  { label: "FOCUS", value: "backend · AI/ML · systems" },
  { label: "STATUS", value: "open to internships", accent: true },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-40">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 01 — ABSTRACT" />

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
          {/* left: the abstract */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="max-w-[65ch] font-body text-lg leading-[1.7] text-ink">
                Most of what I build, you never see. I'm drawn to the{" "}
                <span className="kp">invisible parts of software</span> — the
                message queues, the retrieval pipelines, the services that stay
                calm while ten thousand things happen at once. When a page
                loads instantly and nobody wonders why, that's usually the part
                I made.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[65ch] font-body text-lg leading-[1.7] text-ink">
                But I don't only live in the terminal. I'm shipping{" "}
                <span className="kp">zero-to-one at Synqron Labs</span> as a
                founding team member — which at a startup means writing code in
                the morning and chasing partnerships by evening. At CrftHQ, I
                worked at the business side deliberately: growth and outreach across
                25+ campuses, a network of 500+ mentors, and helping founders
                pressure-test ideas and sketch their go-to-market. Somewhere in
                between, I run workshops and hackathons as{" "}
                <span className="kp">General Secretary of IEEE CS</span> at VIT
                Chennai. Turns out I like knowing why something should be built
                as much as how.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[65ch] font-body text-lg leading-[1.7] text-ink">
                My favourite problems are the ones where{" "}
                <span className="kp">
                  correctness and speed fight each other
                </span>{" "}
                and someone has to referee. Fan-out to thousands of listeners
                without dropping one. RAG pipelines that aren't allowed to
                imagine inventory. That kind of thing.
              </p>
            </Reveal>
          </div>

          {/* right: the spec sheet */}
          <div className="md:col-span-5">
            <Reveal delay={0.15}>
              <div className="border border-rule">
                <div className="border-b border-rule px-5 py-3">
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-soft">
                    SPECIMEN DATA
                  </p>
                </div>
                <dl>
                  {specRows.map((row, i) => (
                    <div
                      key={row.label}
                      className={`flex items-baseline justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-accent/5 ${
                        i > 0 ? "border-t border-rule" : ""
                      }`}
                    >
                      <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-right font-mono text-[13px] ${
                          row.accent ? "text-accent" : "text-ink"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="px-5 pb-4 pt-1">
                  <div className="dim-line" aria-hidden="true" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Marginalia top="9rem">github: grassngrass — yes, really</Marginalia>
      </div>
    </section>
  );
}
