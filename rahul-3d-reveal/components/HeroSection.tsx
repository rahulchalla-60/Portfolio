"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scene } from "./canvas/Scene";
import { useSceneStore } from "@/store/scene-store";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { playRevealTimeline } from "@/animations/timeline";

export function HeroSection() {
  const heroContentVisible = useSceneStore((s) => s.heroContentVisible);
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const hasStarted = useRef(false);

  useMousePosition();
  useReducedMotion();

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    // Reduced-motion flag is set synchronously by useReducedMotion's first effect run
    // in the same tick, so reading the store here (rather than the hook's return value)
    // avoids a race on first paint.
    const timer = setTimeout(() => {
      playRevealTimeline(useSceneStore.getState().reducedMotion);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-void">
      <div className="absolute inset-0">
        <Scene />
      </div>

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={heroContentVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: reducedMotion ? 0.3 : 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-paper/50">
          software engineer
        </p>
        <p className="mt-3 max-w-md px-6 text-sm leading-relaxed text-paper/40">
          building things that feel considered — from rendering pipelines to
          production systems.
        </p>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/30"
        initial={{ opacity: 0 }}
        animate={heroContentVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        scroll
      </motion.div>
    </section>
  );
}
