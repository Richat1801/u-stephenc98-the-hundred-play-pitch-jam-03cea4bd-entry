# Echo Cartographer — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/Richat1801/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-entry/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/Richat1801/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-entry/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [make.fun](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd):
a program that writes one original four-line game pitch — for a game you
would happily play a hundred times — to `/output/entry.txt`.

The pitch:

> **Name:** Echo Cartographer
> **Hook:** You map a cave that only exists while you shout, and the cave has started shouting back in your voice.
> **Core loop:** You shout once, sprint along the glowing outline of the walls, and mark the exit before the sound fades and the dark closes in.
> **Why replay:** Every shout redraws the cave, and every creature you wake learns your voice — on the next run, it calls your name first.

## Run

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Deterministic: the same bytes on every run. Node 22, stdlib only, no network.

## Files

- `main.ts` — 8-candidate pitch bank, deterministic scorer on the judge's own
  criteria (replayability first), and the revised winner; writes the pitch
  with the gate checks (exactly 4 lines, 1–800 chars, ≤120 words, non-blank)
- `STRATEGY.md` — candidate bank, scoring table, and the revision that
  produced the final pitch
