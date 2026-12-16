# Oddity Atlas — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/aoteman653749-oss/oddity-atlas-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/aoteman653749-oss/oddity-atlas-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

An atlas of six curious plates, each printed twice — with ten quiet changes
in the twin. **Oddity Atlas** is a complete spot-the-difference game drawn
entirely in code on a canvas: no image files, no audio files, no libraries,
no network requests. It plays offline in a desktop browser.

| Plate | Scene | Differences |
| --- | --- | --- |
| I | The Clockmaker's Workshop | 10 |
| II | The Night Bakery | 10 |
| III | The Rainy Bookshop | 10 |
| IV | The Abyss Lounge | 10 |
| V | The Balloon Festival | 10 |
| VI | The Dragon's Library | 10 |

60 differences in all: a sign that promises an oven instead of opening, a
turtle that swims off, stripes that become spots, an owl that falls asleep…

## How to play

- **Mouse:** a brass magnifying lens follows your cursor and enlarges the
  picture beneath it. Click a difference on *either* picture; found
  differences are ringed in green on both, numbered in the order found.
- **Keyboard:** arrow keys move a crosshair (Shift = fine move, Tab hops to
  the twin), **Enter** marks, **H** hint, **P** pause, **R** restart,
  **L** lens on/off, **1–6** jump to a plate, **M** mute, **N** next plate.
- The big counter in the header shows how many differences remain; the timer
  bar drains and pulses red under 20 seconds.
- Scoring rewards speed and streaks: each find pays 100 + combo bonus, and
  finishing early banks 5 points per second left. Wrong clicks cost 5
  seconds and 40 points; a hint makes one hiding difference glimmer for 60
  points (3 per plate). Finish cleanly for 3 stars — best stars and scores
  are remembered per plate.

Sound is synthesized with WebAudio — a music-box loop, chimes that climb a
pentatonic ladder as your combo grows, and a fanfare per plate.

## Run it

```sh
node serve.ts          # http://localhost:8080
```

Any static file server pointed at `game/` works too; the game is plain
HTML/CSS/ES modules with no build step and plays fully offline.

## Layout

- `game/index.html` — the page shell
- `game/src/main.js` — state, rendering, lens, input, screenshot presets
- `game/src/paint.js` — shared canvas primitives (seeded, so twins match)
- `game/src/scenes-a.js` — Plates I–II (workshop, bakery)
- `game/src/scenes-b.js` — Plates III–IV (bookshop, abyss lounge)
- `game/src/scenes-c.js` — Plates V–VI (balloon festival, dragon's library)
- `game/src/audio.js` — WebAudio synthesis
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes the dossier)
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged
- `screenshots/` — four real renders of the game mid-hunt (first is the cover)

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
