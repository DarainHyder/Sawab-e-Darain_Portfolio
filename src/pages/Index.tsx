import { useEffect } from "react";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/components/term/fx";
import { TransitionProvider } from "@/components/term/Transition";
import { TopBar } from "@/components/term/TopBar";
import { ResumeProvider } from "@/components/term/Resume";
import { Hero } from "@/components/term/Hero";
import { About, Awards, Certs, Projects, Research, Stack, Work } from "@/components/term/Sections";
import { Contact, Footer } from "@/components/term/Contact";

/** Faint grid that brightens around the cursor. */
function Backdrop() {
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
        document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="t-backdrop" aria-hidden>
      <div className="t-grid" />
      <div className="t-grid is-lit" />
      <div className="t-vignette" />
    </div>
  );
}

/** Reveal styles apply only once JS runs and motion is allowed, so prerendered content is never hidden. */
function useRevealFx() {
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx");
    return () => document.documentElement.classList.remove("fx");
  }, []);
}

const Index = () => {
  useRevealFx();
  return (
  <TransitionProvider>
    <ResumeProvider>
      <div className="t-root">
        <Backdrop />
        <TopBar />
        <main>
          <Hero />
          <About />
          <Stack />
          <Work />
          <Research />
          <Projects />
          <Awards />
          <Certs />
          <Contact />
        </main>
        <Footer />
      </div>
    </ResumeProvider>
  </TransitionProvider>
  );
};

export default Index;
