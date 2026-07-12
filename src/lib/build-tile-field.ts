import { Vector3 } from "three";
import type { TileState, GridConfig } from "@/types/tile";
import { sampleWordGridPositions, getWordGridWidth, getWordGridHeight } from "@/lib/pixel-font";
import { gridToWorld } from "@/utils/math";

/**
 * Builds the complete tile array once at scene setup. Letter tiles are chosen by
 * mapping the pixel-font bitmap onto the center of the grid; every other tile
 * stays home-only (ground field, no assigned target).
 */
export function buildTileField(config: GridConfig): TileState[] {
  const { columns, rows, spacing } = config;

  const letterCells = sampleWordGridPositions();
  const letterWidth = getWordGridWidth();
  const letterHeight = getWordGridHeight();

  const startCol = Math.floor((columns - letterWidth) / 2);
  const startRow = Math.floor((rows - letterHeight) / 2);

  const letterCellSet = new Map<number, boolean>();
  for (const cell of letterCells) {
    const gridCol = startCol + cell.col;
    const gridRow = startRow + cell.row;
    letterCellSet.set(gridRow * columns + gridCol, true);
  }

  const tiles: TileState[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const idx = row * columns + col;
      const { x, z } = gridToWorld(col, row, columns, rows, spacing);
      const isLetter = letterCellSet.has(idx);
      const distanceFromCenter = Math.sqrt(x * x + z * z);

      if (isLetter) {
        tiles.push({
          id: idx,
          current: new Vector3(x, 0, z),
          home: new Vector3(x, 0, z),
          target: new Vector3(x, 2.6, z),
          currentRotation: [0, 0, 0],
          targetRotation: [0, 0, 0],
          currentScale: 1,
          targetScale: 1,
          energy: 0,
          phase: "dormant",
          seed: Math.random() * Math.PI * 2,
          activationDelay: distanceFromCenter * 45 + Math.random() * 200,
          isLetter,
          gridIndex: { col, row },
        });
      }
    }
  }

  return tiles;
}
