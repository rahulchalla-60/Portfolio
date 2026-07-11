import type { Vector3 } from "three";

/** Discrete phase of the whole reveal sequence — drives which behavior each tile follows this frame. */
export type RevealPhase =
  | "dormant"
  | "awakened"
  | "migrating"
  | "settled"
  | "dissolving";

export interface TileState {
  id: number;
  current: Vector3;
  home: Vector3;
  target: Vector3 | null;
  currentRotation: [number, number, number];
  targetRotation: [number, number, number];
  currentScale: number;
  targetScale: number;
  energy: number;
  phase: RevealPhase;
  seed: number;
  activationDelay: number;
  isLetter: boolean;
  gridIndex: { col: number; row: number };
}

export interface GridConfig {
  columns: number;
  rows: number;
  spacing: number;
  tileSize: number;
}
