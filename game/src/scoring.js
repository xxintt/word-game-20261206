// scoring.js — what a word is worth, and the Frenzy bonus.
// A word scores the sum of its letter values, times a length bonus, plus a
// flat bonus for long words. Golden tiles count double. A word of 7 letters
// or more triggers Frenzy: double points and a slow well for a while.

import { LETTER_VALUES } from './words.js';

export const FRENZY_SECONDS = 12;
export const FRENZY_MIN_LENGTH = 7;

export function lengthMultiplier(length) {
  if (length >= 8) return 4;
  if (length >= 7) return 3;
  if (length >= 6) return 3;
  if (length >= 5) return 2;
  if (length >= 4) return 2;
  return 1;
}

// Long words pay a flat bonus on top of the multiplier, so a 6-letter word
// always feels like a find even when its letters are cheap.
export function longWordBonus(length) {
  if (length >= 6) return 15;
  if (length >= 5) return 10;
  return 0;
}

/**
 * Score a submitted word. `tiles` are the picked tiles in word order.
 * Returns { points, base, multiplier, goldenBonus, frenzy }.
 */
export function scoreWord(word, tiles, frenzyActive) {
  let base = 0;
  let goldenBonus = 0;
  for (let i = 0; i < tiles.length; i++) {
    const value = LETTER_VALUES[word[i]] || 1;
    base += value;
    if (tiles[i].golden) goldenBonus += value; // golden tiles pay twice
  }
  const longBonus = longWordBonus(word.length);
  const multiplier = lengthMultiplier(word.length);
  let points = (base + goldenBonus + longBonus) * multiplier;
  const frenzy = word.length >= FRENZY_MIN_LENGTH;
  if (frenzyActive || frenzy) points *= 2;
  return { points, base, multiplier, goldenBonus, longBonus, frenzy };
}

/** Rise interval in ms: the well fills faster as the level climbs. */
export function riseIntervalMs(level, frenzyActive) {
  const base = Math.max(3200, 9000 - (level - 1) * 900);
  return frenzyActive ? base * 3 : base;
}
