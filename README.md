# word-well

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xxintt/word-game-20261206/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xxintt/word-game-20261206/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Well** — an original browser word game. Letters bubble up from the
bottom of a well in columns; spell words from them before the well overflows.

## The twist

Most word games give you a still rack of letters. Here the letters never
stop rising: every few seconds a new row bubbles in at the bottom and pushes
the whole well up. A word clears its letters and buys you room — but the
well rises faster every level, so long words are survival, not just points.

- **Golden letters** are worth double.
- **Frenzy:** a word of 7+ letters doubles all points and slows the well
  for 12 seconds.
- Longer and rarer words score more; the well's depth meter shows how close
  you are to overflowing.

## How to play

Serve `game/` with any static server and open `index.html` — no build step,
no network. Click letters (or type them) in any order to spell a word of
3+ letters, then SUBMIT (or Enter). Backspace undoes a letter, Esc clears
the word. If any column tops out, the well overflows and the game ends;
the game-over screen shows your final score, best word and level, and
PLAY AGAIN restarts.

For deterministic screenshots the page takes `?shot=start|play|end&seed=N`,
which freezes a seeded board in that state.

## Files

- `game/index.html` — the page shell (header, well, tray, panels, overlays)
- `game/src/main.js` — the game itself: state machine, rise timer, picking,
  submitting, levels, Frenzy, and the `?shot=` states
- `game/src/well.js` — the well: columns of tiles, rising rows, clearing,
  collapse, overflow, depth
- `game/src/words.js` — the built-in dictionary (1,654 common words),
  letter values, letter drawing
- `game/src/scoring.js` — what a word is worth, Frenzy rules, rise speed
- `game/src/render.js` — everything the player sees: grid, tray, HUD,
  feedback, overlays
- `game/src/input.js` — mouse and keyboard controls
- `game/src/style.css` — the look: deep water, bright tiles, big letters
- `screenshots/` — three real renders: title/how-to, a round in progress,
  game over
- `main.ts` — the make.fun hand-in program (copies `game/` + `screenshots/`,
  writes `dossier.json`)
- `LICENSE` — MIT
