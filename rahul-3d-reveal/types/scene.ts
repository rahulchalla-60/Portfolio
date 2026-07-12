export type SceneStage =
  | "loading"
  | "cube-intro"
  | "cube-traversal"
  | "assembly"
  | "settled"
  | "scroll-released";

export interface PerformanceTier {
  name: "low" | "mid" | "high";
  columns: number;
  rows: number;
  pixelRatio: number;
  shadowsEnabled: boolean;
  bloomEnabled: boolean;
  particlesEnabled: boolean;
  particleCount: number;
}
