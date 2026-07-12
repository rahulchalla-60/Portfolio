import { useEffect } from "react";
import { useSceneStore } from "@/store/scene-store";

/** Tracks scroll through the hero's viewport height as a 0-1 progress value. */
export function useScrollProgress(heroHeightPx: number): void {
  useEffect(() => {
    const setScrollProgress = useSceneStore.getState().setScrollProgress;
    const setStage = useSceneStore.getState().setStage;

    let ticking = false;

    function handleScroll() {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const progress = Math.min(1, Math.max(0, window.scrollY / heroHeightPx));
        setScrollProgress(progress);
        if (progress > 0.05 && useSceneStore.getState().stage === "settled") {
          setStage("scroll-released");
        }
        ticking = false;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroHeightPx]);
}
