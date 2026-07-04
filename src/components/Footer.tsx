import { scrollToTop } from "../lib/lenis";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1200px] px-6 pb-10 md:px-16">
      <div className="h-px bg-rule" />
      <div className="flex flex-col gap-3 pt-6 font-mono text-[11px] tracking-[0.1em] text-ink-soft md:flex-row md:items-baseline md:justify-between">
        <span>© 2026 BHAKTI KULKARNI</span>
        <span>VOL. III — PRINTED ON THE WEB</span>
        <button
          onClick={scrollToTop}
          className="link-draw self-start text-left transition-colors hover:text-accent md:self-auto"
        >
          designed &amp; built by b.k. — back to top ↑
        </button>
      </div>
    </footer>
  );
}
