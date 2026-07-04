/**
 * Margin annotation: a small upright mono note that sits in the page margin
 * on wide screens and collapses inline on smaller ones.
 */
export default function Marginalia({
  children,
  top = "0.5rem",
}: {
  children: string;
  top?: string;
}) {
  return (
    <>
      {/* in the margin on very wide screens */}
      <span
        aria-hidden="true"
        className="absolute -right-44 hidden w-40 font-mono text-[11px] leading-relaxed text-ink-soft 2xl:block"
        style={{ top }}
      >
        {children}
      </span>
      {/* inline on everything else */}
      <span className="mt-6 block font-mono text-[11px] text-ink-soft 2xl:hidden">
        {children}
      </span>
    </>
  );
}
