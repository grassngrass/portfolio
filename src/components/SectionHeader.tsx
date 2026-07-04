import Reveal from "./Reveal";

/**
 * The journal entry header used by every section:
 * mono eyebrow → 12px gap → hairline rule → 40px gap (mb-10) → content.
 */
export default function SectionHeader({ eyebrow }: { eyebrow: string }) {
  return (
    <Reveal>
      <header className="mb-10">
        <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-soft">
          {eyebrow}
        </p>
        <div className="mt-3 h-px bg-rule" />
      </header>
    </Reveal>
  );
}
