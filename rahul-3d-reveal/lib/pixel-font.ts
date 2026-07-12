/**
 * 5x7 dot-matrix bitmap definitions for RAHUL.
 * 1 = filled cell (becomes a tile target), 0 = empty.
 * This is the single source of truth for the assembled name's shape.
 */
export type Glyph = readonly (readonly (0 | 1)[])[];

const R: Glyph = [
  [1, 1, 1, 1, 0],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 1, 1, 1, 0],
  [1, 0, 1, 0, 0],
  [1, 0, 0, 1, 0],
  [1, 0, 0, 0, 1],
];

const A: Glyph = [
  [0, 1, 1, 1, 0],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
];

const H: Glyph = [
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
];

const U: Glyph = [
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [1, 0, 0, 0, 1],
  [0, 1, 1, 1, 0],
];

const L: Glyph = [
  [1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 1, 1, 1, 1],
];

export const WORD_GLYPHS: readonly Glyph[] = [R, A, H, U, L];

export const GLYPH_WIDTH = 5;
export const GLYPH_HEIGHT = 7;
export const GLYPH_GAP = 2;

export interface GridCell {
  col: number;
  row: number;
}

/** Flattens WORD_GLYPHS into grid coordinates, one per filled cell, offset for letter spacing. */
export function sampleWordGridPositions(): GridCell[] {
  const positions: GridCell[] = [];
  let colOffset = 0;

  for (const glyph of WORD_GLYPHS) {
    for (let row = 0; row < glyph.length; row++) {
      const glyphRow = glyph[row];
      if (!glyphRow) continue;
      for (let col = 0; col < glyphRow.length; col++) {
        if (glyphRow[col] === 1) {
          positions.push({ col: colOffset + col, row });
        }
      }
    }
    colOffset += GLYPH_WIDTH + GLYPH_GAP;
  }

  return positions;
}

export function getWordGridWidth(): number {
  return WORD_GLYPHS.length * GLYPH_WIDTH + (WORD_GLYPHS.length - 1) * GLYPH_GAP;
}

export function getWordGridHeight(): number {
  return GLYPH_HEIGHT;
}
