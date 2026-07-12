import { create } from "zustand";
import type { SceneStage, PerformanceTier } from "@/types/scene";
import { detectPerformanceTier } from "@/lib/performance-tier";

interface SceneStore {
  stage: SceneStage;
  setStage: (stage: SceneStage) => void;

  /** 0-1 progress within the current stage, driven by the anime.js timeline, read inside useFrame. */
  stageProgress: number;
  setStageProgress: (progress: number) => void;

  /** Normalized -1..1, updated via a raw ref-driven listener (see hooks/useMousePosition) — never causes re-renders. */
  mouse: { x: number; y: number };
  setMouse: (x: number, y: number) => void;

  scrollProgress: number;
  setScrollProgress: (progress: number) => void;

  /** Written every frame by CubeController, read every frame by TileField — plain object mutation avoided by replacing the reference, cheap at 1 write/frame. */
  cubePosition: { x: number; z: number };
  setCubePosition: (x: number, z: number) => void;

  performanceTier: PerformanceTier;

  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;

  heroContentVisible: boolean;
  setHeroContentVisible: (value: boolean) => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  stage: "loading",
  setStage: (stage) => set({ stage }),

  stageProgress: 0,
  setStageProgress: (stageProgress) => set({ stageProgress }),

  mouse: { x: 0, y: 0 },
  setMouse: (x, y) => set({ mouse: { x, y } }),

  scrollProgress: 0,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),

  cubePosition: { x: 0, z: 0 },
  setCubePosition: (x, z) => set({ cubePosition: { x, z } }),

  performanceTier: detectPerformanceTier(),

  reducedMotion: false,
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  heroContentVisible: false,
  setHeroContentVisible: (heroContentVisible) => set({ heroContentVisible }),
}));

/**
 * Non-reactive accessor for use inside useFrame loops — reading via useSceneStore()
 * inside a frame loop would subscribe the component to re-renders on every mouse move.
 * Use useSceneStore.getState() instead, which this re-exports for call-site clarity.
 */
export const getSceneState = useSceneStore.getState;
