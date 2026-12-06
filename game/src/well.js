// well.js — the well itself: columns of letter tiles that rise from below.
// The well is a grid, row 0 at the top and ROWS - 1 at the bottom. A new row
// of letters bubbles in at the bottom and pushes every tile one row up; if a
// tile is pushed out of the top, the well overflows and the game ends.
// Clearing tiles lets the tiles above them fall down to fill the gaps.

import { drawLetter } from './words.js';

export const COLS = 7;
export const ROWS = 8;

export function createWell(rng) {
  const grid = [];
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) row.push(null);
    grid.push(row);
  }
  // Start five rows full so the first word is there to be found, and the
  // well already looks alive — three rises from now, it overflows.
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) grid[r][c] = drawLetter(rng);
  }
  return { grid, rng };
}

/** Push a fresh row of letters in at the bottom. Returns true if it overflows.
 *  A tile sitting in the top row has nowhere to go, so the well bursts. */
export function riseRow(well) {
  const { grid, rng } = well;
  for (let c = 0; c < COLS; c++) {
    if (grid[0][c]) return true; // a tile would be pushed out of the top
  }
  for (let r = 0; r < ROWS - 1; r++) grid[r] = grid[r + 1];
  const bottom = [];
  for (let c = 0; c < COLS; c++) bottom.push(drawLetter(rng));
  grid[ROWS - 1] = bottom;
  return false;
}

/** Remove the tiles at the given positions, then let tiles above fall down. */
export function clearTiles(well, positions) {
  const { grid } = well;
  for (const { row, col } of positions) grid[row][col] = null;
  for (let c = 0; c < COLS; c++) {
    let write = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (grid[r][c]) {
        grid[write][c] = grid[r][c];
        if (write !== r) grid[r][c] = null;
        write--;
      }
    }
  }
}

/** The fullest column, as a fraction of the well: drives the depth meter. */
export function wellDepth(well) {
  let deepest = 0;
  for (let c = 0; c < COLS; c++) {
    let height = 0;
    for (let r = 0; r < ROWS; r++) if (well.grid[r][c]) height++;
    if (height > deepest) deepest = height;
  }
  return deepest / ROWS;
}

/** Count the golden tiles currently showing, for the HUD. */
export function countGolden(well) {
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (well.grid[r][c] && well.grid[r][c].golden) n++;
    }
  }
  return n;
}
