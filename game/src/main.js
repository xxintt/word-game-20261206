// main.js — Word Well: the game itself. It owns the state machine
// (title → playing → game over), the rise timer, picking and submitting
// words, levels and Frenzy, and the ?shot= states the screenshots use.
//
// How a round goes: letters bubble up from the bottom of the well. The
// player clicks or types letters to spell a word, then submits it. A real
// word clears its tiles and scores; the well keeps rising, faster each
// level; if a column tops out, the game ends.

import { isWord } from './words.js';
import { createWell, riseRow, clearTiles } from './well.js';
import { scoreWord, riseIntervalMs, FRENZY_SECONDS } from './scoring.js';
import { buildGrid, renderAll, renderHud, renderGrid, renderTray, renderMessage, renderFound, popPoints, showTitle, showGameOver, hideOverlay } from './render.js';
import { attachInput, findTileForLetter } from './input.js';

/** Small seeded RNG so ?shot= states render the same board every time. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '7');

const state = {
  screen: 'title',
  well: null,
  rng: Math.random,
  score: 0,
  level: 1,
  wordsFound: [],
  bestWord: '',
  bestScore: 0,
  wordsThisLevel: 0,
  selection: [],
  message: { text: 'Welcome to the Well — spell your first word!', kind: 'info' },
  frenzyUntil: 0,
  nextRiseAt: 0,
  riseTimer: 0,
  frozen: false,
};

function frenzyActive() {
  return state.frenzyUntil > Date.now();
}

function newGame(rng) {
  state.well = createWell(rng);
  state.rng = rng;
  state.score = 0;
  state.level = 1;
  state.wordsFound = [];
  state.bestWord = '';
  state.bestScore = 0;
  state.wordsThisLevel = 0;
  state.selection = [];
  state.frenzyUntil = 0;
  state.message = { text: 'Click letters — or just type — to spell a word!', kind: 'info' };
}

function scheduleRise() {
  window.clearTimeout(state.riseTimer);
  if (state.screen !== 'playing' || state.frozen) return;
  const ms = riseIntervalMs(state.level, frenzyActive());
  state.nextRiseAt = Date.now() + ms;
  state.riseTimer = window.setTimeout(() => {
    if (state.screen !== 'playing') return;
    if (riseRow(state.well)) return gameOver();
    // Every surviving tile moved one row up, so picked tiles move with it.
    state.selection = state.selection
      .map((s) => ({ ...s, row: s.row - 1 }))
      .filter((s) => s.row >= 0 && state.well.grid[s.row][s.col]);
    renderAll(state);
    scheduleRise();
  }, ms);
}

function pickTile(row, col) {
  if (state.screen !== 'playing') return;
  const tile = state.well.grid[row][col];
  if (!tile) return;
  const at = state.selection.findIndex((s) => s.row === row && s.col === col);
  if (at >= 0) {
    state.selection.splice(at, 1); // click a picked tile to take it back
  } else {
    state.selection.push({ row, col, letter: tile.letter, golden: tile.golden });
  }
  renderGrid(state.well, state.selection);
  renderTray(state);
}

function pickLetter(letter) {
  if (state.screen !== 'playing') return;
  const found = findTileForLetter(state.well, state.selection, letter);
  if (found) pickTile(found.row, found.col);
}

function submitWord() {
  if (state.screen !== 'playing') return;
  const word = state.selection.map((s) => s.letter).join('');
  if (word.length < 3) {
    state.message = { text: 'Too short — words need at least 3 letters.', kind: 'bad' };
    renderMessage(state);
    return;
  }
  if (!isWord(word)) {
    state.message = { text: `"${word}" is not in the Well's dictionary — try another!`, kind: 'bad' };
    renderMessage(state);
    return;
  }
  const result = scoreWord(word, state.selection, frenzyActive());
  state.score += result.points;
  state.wordsFound.push({ word, points: result.points });
  if (result.points > state.bestScore) {
    state.bestScore = result.points;
    state.bestWord = word;
  }
  if (result.frenzy) {
    state.frenzyUntil = Date.now() + FRENZY_SECONDS * 1000;
    state.message = { text: `★ FRENZY! "${word}" scores ${result.points} — double points, slow well!`, kind: 'frenzy' };
  } else {
    state.message = { text: `"${word}" scores ${result.points}!`, kind: 'good' };
  }
  popPoints(result.points, word);
  clearTiles(state.well, state.selection);
  state.selection = [];
  state.wordsThisLevel++;
  if (state.wordsThisLevel >= 5) {
    state.wordsThisLevel = 0;
    state.level++;
    state.message = { text: `Level ${state.level}! The well rises faster now.`, kind: 'good' };
  }
  renderAll(state);
  scheduleRise();
}

function startPlaying() {
  newGame(Math.random);
  state.screen = 'playing';
  hideOverlay();
  renderAll(state);
  scheduleRise();
}

function gameOver() {
  state.screen = 'over';
  window.clearTimeout(state.riseTimer);
  renderAll(state);
  showGameOver(state);
}

// ---- screenshot states: ?shot=start | play | end (frozen, deterministic) ----

function setupShot(name) {
  const rng = mulberry32(seed);
  state.frozen = true;
  newGame(rng);
  if (name === 'start') {
    state.screen = 'title';
    showTitle();
    renderAll(state);
    return;
  }
  if (name === 'play') {
    // A board mid-round: WATER spelled out along the bottom, one golden
    // letter in view, a word already banked, and the tray holding WATER.
    const bottom = state.well.grid[7];
    'WATER'.split('').forEach((letter, i) => {
      bottom[i] = { letter, golden: letter === 'A' };
    });
    state.well.grid[5][5] = { letter: 'Q', golden: true };
    state.score = 120;
    state.level = 2;
    state.wordsFound = [
      { word: 'CLOUD', points: 34 },
      { word: 'FISH', points: 22 },
    ];
    state.bestWord = 'CLOUD';
    state.bestScore = 34;
    state.selection = [0, 1, 2, 3, 4].map((c) => ({
      row: 7, col: c, letter: 'WATER'[c], golden: c === 1,
    }));
    state.message = { text: 'WATER is ready — press Enter or SUBMIT to bank it!', kind: 'good' };
    state.screen = 'playing';
    hideOverlay();
    renderAll(state);
    return;
  }
  if (name === 'end') {
    // A well about to burst, and the game-over screen on top of it.
    const junk = 'ZXQJKVM';
    for (let r = 1; r < 8; r++) {
      for (let c = 0; c < 7; c++) state.well.grid[r][c] = { letter: junk[(r + c) % 7], golden: false };
    }
    state.score = 480;
    state.level = 4;
    state.bestWord = 'STREAM';
    state.bestScore = 96;
    state.wordsFound = [
      { word: 'STREAM', points: 96 },
      { word: 'GOLDEN', points: 74 },
      { word: 'WATER', points: 56 },
      { word: 'CLOUD', points: 34 },
      { word: 'FISH', points: 22 },
      { word: 'SUN', points: 12 },
    ];
    state.screen = 'over';
    renderAll(state);
    showGameOver(state);
  }
}

// ---- boot ----

buildGrid((r, c) => pickTile(r, c));
attachInput({
  submitWord,
  clearSelection: () => {
    state.selection = [];
    renderGrid(state.well, state.selection);
    renderTray(state);
  },
  undoPick: () => {
    state.selection.pop();
    renderGrid(state.well, state.selection);
    renderTray(state);
  },
  pickLetter,
  overlayButton: () => {
    if (state.screen === 'title' || state.screen === 'over') startPlaying();
  },
  showHowTo: () => {
    if (state.screen === 'playing') return;
    state.screen = 'title';
    showTitle();
  },
});

if (shot) {
  setupShot(shot);
} else {
  newGame(Math.random);
  showTitle();
  renderAll(state);
}

// Keep the Frenzy countdown and the rise bar moving while playing.
window.setInterval(() => {
  if (state.screen === 'playing' && !state.frozen) renderHud(state);
}, 250);
