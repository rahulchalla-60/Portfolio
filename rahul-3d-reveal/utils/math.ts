export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Organic ease-out, used for tiles settling into place — overshoots then relaxes. */
export function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function easeOutElastic(t: number): number {
  const c4 = (2 * Math.PI) / 3;
  if (t === 0) return 0;
  if (t === 1) return 1;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Converts a (col, row) grid cell to centered world-space (x, z), given grid dimensions and spacing. */
export function gridToWorld(
  col: number,
  row: number,
  columns: number,
  rows: number,
  spacing: number
): { x: number; z: number } {
  return {
    x: (col - columns / 2) * spacing,
    z: (row - rows / 2) * spacing,
  };
}
