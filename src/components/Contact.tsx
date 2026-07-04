import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { SITE } from "../data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

type FormStatus = "idle" | "sending" | "sent" | "error";
interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

function ContactRow({
  label,
  value,
  onClick,
  href,
  external,
  download,
}: {
  label: string;
  value: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  download?: boolean;
}) {
  const inner = (
    <span className="flex w-full items-baseline justify-between gap-4">
      <span className="font-mono text-[11px] tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      <span className="link-draw relative text-right font-mono text-[13px] text-ink transition-colors group-hover:text-accent">
        {value}
        <span
          aria-hidden="true"
          className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          {download ? "↓" : external ? "↗" : "→"}
        </span>
      </span>
    </span>
  );
  const cls =
    "group flex w-full items-baseline px-5 py-3.5 text-left transition-colors hover:bg-accent/5 border-t border-rule first:border-t-0";
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...(download ? { download: "bhakti-kulkarni-resume.pdf" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export default function Contact({
  showToast,
}: {
  showToast: (msg: string) => void;
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(
      () => showToast("copied ✓"),
      () => showToast("copy failed — " + text),
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: FieldErrors = {};
    if (!name) next.name = "— required";
    if (!email) next.email = "— required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "— that doesn't look like an email";
    if (!message) next.message = "— required";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative pb-24 pt-32 md:pb-40 md:pt-56">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-16">
        <SectionHeader eyebrow="FIG. 05 — CORRESPONDENCE" />

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
          {/* left column */}
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="max-w-[16ch] font-display text-4xl font-semibold leading-[1.05] text-ink md:text-5xl">
                Let's build something that holds up under load.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[50ch] font-body text-lg leading-[1.7] text-ink">
                Internships, collaborations, or a hard systems problem you want
                a second pair of eyes on — my inbox is open.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 border border-rule">
                <div className="border-b border-rule px-5 py-3">
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-soft">
                    CONTACT CARD
                  </p>
                </div>
                <ContactRow
                  label="EMAIL"
                  value={SITE.email}
                  onClick={() => copy(SITE.email)}
                />
                <ContactRow
                  label="PHONE"
                  value={SITE.phone}
                  href={SITE.phoneHref}
                />
                <ContactRow
                  label="GITHUB"
                  value={SITE.githubHandle}
                  href={SITE.github}
                  external
                />
                <ContactRow
                  label="LINKEDIN"
                  value={SITE.linkedinHandle}
                  href={SITE.linkedin}
                  external
                />
                <ContactRow
                  label="RESUME"
                  value="download pdf"
                  href={SITE.resume}
                  download
                />
              </div>
            </Reveal>
          </div>

          {/* right column — the transmission form */}
          <div className="md:col-span-5">
            <Reveal delay={0.15}>
              <div className="border border-rule px-5 py-6 md:px-6">
                <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-soft">
                  SEND A TRANSMISSION
                </p>
                <div className="mt-3 h-px bg-rule" />

                <AnimatePresence mode="wait" initial={false}>
                  {status === "sent" ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="flex min-h-[280px] flex-col items-start justify-center gap-4"
                    >
                      <span
                        className="pulse-dot h-2.5 w-2.5 rounded-full bg-accent-bright"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-sm leading-relaxed text-ink">
                        transmission received — I'll write back soon ✓
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-8 flex flex-col gap-8"
                    >
                      <label className="block">
                        <span className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                          FROM — name
                          {errors.name && (
                            <span className="tracking-normal text-accent">
                              {errors.name}
                            </span>
                          )}
                        </span>
                        <span className="field-line mt-2 block border-b border-rule">
                          <input
                            name="name"
                            type="text"
                            autoComplete="name"
                            className="w-full bg-transparent pb-2 font-body text-base text-ink outline-none placeholder:text-rule"
                            placeholder="your name"
                          />
                        </span>
                      </label>

                      <label className="block">
                        <span className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                          REPLY TO — email
                          {errors.email && (
                            <span className="tracking-normal text-accent">
                              {errors.email}
                            </span>
                          )}
                        </span>
                        <span className="field-line mt-2 block border-b border-rule">
                          <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            className="w-full bg-transparent pb-2 font-body text-base text-ink outline-none placeholder:text-rule"
                            placeholder="you@somewhere.com"
                          />
                        </span>
                      </label>

                      <label className="block">
                        <span className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                          MESSAGE
                          {errors.message && (
                            <span className="tracking-normal text-accent">
                              {errors.message}
                            </span>
                          )}
                        </span>
                        <span className="field-line mt-2 block border-b border-rule">
                          <textarea
                            name="message"
                            rows={4}
                            className="field-sizing-content w-full resize-none bg-transparent pb-2 font-body text-base text-ink outline-none placeholder:text-rule"
                            placeholder="what are we building"
                          />
                        </span>
                      </label>

                      <div>
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="border border-ink px-5 py-2.5 font-mono text-xs text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-paper disabled:opacity-60"
                        >
                          {status === "sending"
                            ? "transmitting…"
                            : "[ transmit → ]"}
                        </button>
                        {status === "error" && (
                          <p className="mt-3 font-mono text-[11px] text-accent">
                            — transmission failed. check the Formspree endpoint
                            in src/data/site.ts, or write to {SITE.email}
                          </p>
                        )}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
