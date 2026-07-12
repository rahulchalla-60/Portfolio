import type { PerformanceTier } from "@/types/scene";

const LOW: PerformanceTier = {
  name: "low",
  columns: 36,
  rows: 36,
  pixelRatio: 1,
  shadowsEnabled: false,
  bloomEnabled: false,
  particlesEnabled: false,
  particleCount: 0,
};

const MID: PerformanceTier = {
  name: "mid",
  columns: 70,
  rows: 70,
  pixelRatio: 1.5,
  shadowsEnabled: true,
  bloomEnabled: true,
  particlesEnabled: true,
  particleCount: 300,
};

const HIGH: PerformanceTier = {
  name: "high",
  columns: 110,
  rows: 110,
  pixelRatio: 2,
  shadowsEnabled: true,
  bloomEnabled: true,
  particlesEnabled: true,
  particleCount: 800,
};

/**
 * Cheap, synchronous heuristic — runs once on mount. Deliberately conservative:
 * mobile and low-core-count devices fall back rather than risk a stuttering hero.
 */
export function detectPerformanceTier(): PerformanceTier {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return MID;
  }

  const isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const isSmallViewport = window.innerWidth < 768;

  if (isCoarsePointer && isSmallViewport) {
    return LOW;
  }

  if (cores <= 4 || memory <= 4) {
    return isSmallViewport ? LOW : MID;
  }

  if (cores >= 8 && memory >= 8 && !isSmallViewport) {
    return HIGH;
  }

  return MID;
}
