# Mothlight — The Keeper's Last Lamp

[![make.fun bounty](https://img.shields.io/badge/make.fun-best--point--and--click--game-8a5cf6)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Playable](https://img.shields.io/badge/plays-offline%20in%20Chrome-brightgreen)](game/index.html)

A complete, original point and click game that plays offline in a desktop browser from its own static files — no build step, no network request.

## The story

Dusk is falling on the lighthouse rock, the great lamp is dark, and the supply ship *Gullwing* is due before dawn. You are **Wren**, the keeper's apprentice. Tonight the light is yours to bring back.

## How to play

- **Click a glowing spot** to inspect it: the Great Lamp, Maren's Sea-Chest, or Old Maren herself.
- **Click an inventory item, then a spot, to use it.** The satchel holds a Brass Key and an Oil Can.
- The puzzle is story-led: unlock the lamp housing, feed the lamp oil, strike the spark. Maren remembers what you have already done and her advice changes with it.
- Keyboard: `1` / `2` / `3` pick a spot, `Enter` uses it, `Tab` picks an item, `R` restarts.

## The game

- `game/index.html` — the page shell (1280×720 canvas)
- `game/src/scene.js` — the painted lamp room: dusk sea, the great lamp, the chest, Maren
- `game/src/game.js` — the state machine: unlock, oil, light, win
- `game/src/dialogue.js` — every spoken line, and Maren's memory
- `game/src/hotspots.js` — the three usable spots and their labels
- `game/src/inventory.js` — the satchel strip: Brass Key and Oil Can
- `game/src/audio.js` — synthesized sound effects (WebAudio, no audio files)
- `game/src/main.js` — input, render loop, and the `?shot=` presets used for screenshots

Open `game/index.html` in desktop Chrome (or serve `game/` with any static server) and play. `main.ts` hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Entry

Built for the [make.fun best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000) ($100, blind-judged, 4 rounds). All art, story, names and code are original.
