// render.js — everything the player sees: the well grid, the word tray, the
// HUD, the feedback line, and the title / game-over overlays. It owns no game
// logic; main.js hands it a state object and it paints that state.

import { COLS, ROWS, wellDepth, countGolden } from './well.js';
import { riseIntervalMs } from './scoring.js';

const $ = (id) => document.getElementById(id);

export function buildGrid(onTileClick) {
  const grid = $('grid');
  grid.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tile = document.createElement('button');
      tile.className = 'tile';
      tile.type = 'button';
      tile.dataset.row = String(r);
      tile.dataset.col = String(c);
      tile.addEventListener('click', () => onTileClick(r, c));
      grid.appendChild(tile);
    }
  }
}

function tileKey(selection, r, c) {
  return selection.findIndex((s) => s.row === r && s.col === c);
}

export function renderGrid(well, selection) {
  const tiles = $('grid').children;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const el = tiles[r * COLS + c];
      const tile = well.grid[r][c];
      const picked = tileKey(selection, r, c);
      if (!tile) {
        el.textContent = '';
        el.className = 'tile empty';
        el.disabled = true;
      } else {
        el.textContent = tile.letter;
        el.className = 'tile' + (tile.golden ? ' golden' : '') + (picked >= 0 ? ' picked' : '');
        el.disabled = false;
      }
    }
  }
}

export function renderHud(state) {
  $('score').textContent = String(state.score);
  $('level').textContent = String(state.level);
  $('best').textContent = state.bestWord ? `${state.bestWord} · ${state.bestScore}` : '—';
  $('golden-count').textContent = String(countGolden(state.well));
  const depth = wellDepth(state.well);
  const meter = $('depth-fill');
  meter.style.width = `${Math.round(depth * 100)}%`;
  meter.className = 'depth-fill' + (depth >= 0.75 ? ' danger' : depth >= 0.5 ? ' warn' : '');
  $('depth-label').textContent =
    depth >= 0.75 ? 'WELL NEARLY FULL!' : depth >= 0.5 ? 'Well half full' : 'Well depth';
  const frenzy = state.frenzyUntil > Date.now();
  $('frenzy').classList.toggle('on', frenzy);
  if (frenzy) {
    const left = Math.ceil((state.frenzyUntil - Date.now()) / 1000);
    $('frenzy').textContent = `★ FRENZY ×2 POINTS · WELL SLOWED · ${left}s ★`;
  }
  // The rise bar fills as the next row of letters approaches.
  const riseFill = $('rise-fill');
  if (state.screen === 'playing' && state.nextRiseAt > Date.now()) {
    const span = riseIntervalMs(state.level, frenzy);
    const left = state.nextRiseAt - Date.now();
    riseFill.style.width = `${Math.round(100 * (1 - left / span))}%`;
  } else {
    riseFill.style.width = '0%';
  }
}

export function renderTray(state) {
  const tray = $('tray');
  tray.innerHTML = '';
  if (state.selection.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'tray-hint';
    hint.textContent = 'Click letters to spell a word…';
    tray.appendChild(hint);
  }
  for (const pick of state.selection) {
    const chip = document.createElement('span');
    chip.className = 'tray-letter' + (pick.golden ? ' golden' : '');
    chip.textContent = pick.letter;
    tray.appendChild(chip);
  }
  $('submit').disabled = state.selection.length < 3;
  $('clear-picks').disabled = state.selection.length === 0;
}

export function renderMessage(state) {
  const el = $('message');
  el.textContent = state.message.text;
  el.className = 'message ' + state.message.kind;
}

export function renderFound(state) {
  const list = $('found-list');
  list.innerHTML = '';
  const recent = state.wordsFound.slice(-6).reverse();
  if (recent.length === 0) {
    const li = document.createElement('li');
    li.className = 'found-empty';
    li.textContent = 'No words yet — find your first!';
    list.appendChild(li);
    return;
  }
  for (const entry of recent) {
    const li = document.createElement('li');
    li.innerHTML = `<b>${entry.word}</b><span>+${entry.points}</span>`;
    list.appendChild(li);
  }
}

export function renderAll(state) {
  renderGrid(state.well, state.selection);
  renderHud(state);
  renderTray(state);
  renderMessage(state);
  renderFound(state);
}

/** A floating "+48" that rises and fades above the tray. */
export function popPoints(points, word) {
  const tray = $('tray');
  const pop = document.createElement('div');
  pop.className = 'pop';
  pop.textContent = `+${points}  ${word}`;
  tray.appendChild(pop);
  window.setTimeout(() => pop.remove(), 1400);
}

export function showTitle() {
  $('overlay').classList.remove('hidden');
  $('overlay-title').textContent = 'WORD WELL';
  $('overlay-body').innerHTML = `
    <p class="tagline">Letters bubble up from the deep. Spell words before the well overflows!</p>
    <div class="rules">
      <p><b>1 · SPELL</b> — Click letters in any order, or type them. 3+ letters.</p>
      <p><b>2 · SCORE</b> — Longer words pay more. Rare letters pay more.</p>
      <p><b>3 · GOLD</b> — <span class="gold-text">Golden letters</span> are worth double.</p>
      <p><b>4 · FRENZY</b> — A 7+ letter word doubles all points and slows the well for 12s.</p>
      <p><b>5 · SURVIVE</b> — New letters rise from below. If a column tops out, the well overflows.</p>
    </div>
    <p class="controls-line"><b>Controls:</b> click letters · type letters · <b>Enter</b> submit · <b>Backspace</b> undo · <b>Esc</b> clear</p>`;
  $('overlay-button').textContent = '▶  DIVE IN';
}

export function showGameOver(state) {
  $('overlay').classList.remove('hidden');
  $('overlay-title').textContent = 'THE WELL OVERFLOWED';
  $('overlay-body').innerHTML = `
    <p class="tagline">The letters rose too high. A fine dive, though.</p>
    <div class="final-score"><span>FINAL SCORE</span><strong>${state.score}</strong></div>
    <div class="final-stats">
      <p>Words found: <b>${state.wordsFound.length}</b></p>
      <p>Best word: <b>${state.bestWord || '—'}</b> (${state.bestScore} pts)</p>
      <p>Level reached: <b>${state.level}</b></p>
    </div>`;
  $('overlay-button').textContent = '↻  PLAY AGAIN';
}

export function hideOverlay() {
  $('overlay').classList.add('hidden');
}
