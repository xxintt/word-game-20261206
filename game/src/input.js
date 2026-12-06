// input.js — mouse and keyboard controls. It translates clicks and keys
// into game actions and hands them to main.js; it never changes game state
// itself.
//
// Mouse: click a tile to add its letter to the word, click it again to take
// it back off. Buttons: Submit, Clear, and the big overlay button.
// Keyboard: type a letter to pick a matching tile, Enter submits,
// Backspace takes the last letter back, Esc clears the whole word.

export function attachInput(actions) {
  document.getElementById('submit').addEventListener('click', actions.submitWord);
  document.getElementById('clear-picks').addEventListener('click', actions.clearSelection);
  document.getElementById('overlay-button').addEventListener('click', actions.overlayButton);
  document.getElementById('howto').addEventListener('click', actions.showHowTo);

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      actions.submitWord();
      // On the title or game-over screen there is no word to submit, so
      // Enter starts (or restarts) the game instead.
      actions.overlayButton();
    } else if (key === 'Backspace') {
      event.preventDefault();
      actions.undoPick();
    } else if (key === 'Escape') {
      actions.clearSelection();
    } else if (/^[a-zA-Z]$/.test(key)) {
      actions.pickLetter(key.toUpperCase());
    }
  });
}

/**
 * Find the best tile holding `letter` to pick next: the lowest unpicked tile
 * in the leftmost column that has one, so typing feels predictable.
 */
export function findTileForLetter(well, selection, letter) {
  for (let c = 0; c < well.grid[0].length; c++) {
    for (let r = well.grid.length - 1; r >= 0; r--) {
      const tile = well.grid[r][c];
      if (!tile || tile.letter !== letter) continue;
      if (selection.some((s) => s.row === r && s.col === c)) continue;
      return { row: r, col: c };
    }
  }
  return null;
}
