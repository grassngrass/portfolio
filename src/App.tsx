import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import ExperienceLog from "./components/ExperienceLog";
import Work from "./components/Work";
import Instruments from "./components/Instruments";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import { initLenis, scrollToId } from "./lib/lenis";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => initLenis(), []);

  // ⌘K / Ctrl+K opens the index
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  // clicking a USED IN index on the instrument panel opens that project row
  const openProjectFromInstruments = useCallback((projectIndex: string) => {
    const i = Number(projectIndex) - 1;
    setOpenProject(i);
    scrollToId(`work-${projectIndex}`);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <About />
        <ExperienceLog />
        <Work openIndex={openProject} setOpenIndex={setOpenProject} />
        <Instruments onOpenProject={openProjectFromInstruments} />
        <Contact showToast={showToast} />
      </main>
      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        showToast={showToast}
      />

      {/* mono toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-8 left-1/2 z-[70] -translate-x-1/2 border border-accent bg-paper px-4 py-2 font-mono text-xs text-accent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: EASE }}
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
