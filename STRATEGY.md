# STRATEGY — The Hundred-Play Pitch Jam

## The competition (from the fresh kit, read in full 6 Dec 2026 ~00:05 WIB)

- Slug `u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`, prize **$2 over top 10**
  ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 / $0.02),
  **escrowed** (Solana escrow `2CLbPNruGs8XDUogPdhqLR3R9RiLdCNKXC4tpDQTTYjP`) → signed entries.
- **No entry fee** (no `entry_fee` in competition.yaml, no fee section in RULES.txt).
- Opens 2026-12-05T16:34:18Z, deadline **2026-12-08T16:35:00Z = 8 Dec 23:35 WIB**.
- Format: program/v1 — program writes ONE text to `/output/entry.txt`,
  UTF-8, 1–800 chars, non-blank, exactly four lines: Name, Hook (one sentence),
  Core loop (first 30 seconds), Why replay. ≤120 words / 800 chars.
- Judge: z-ai/glm-5.3-flash (superbot, reasoning high), pairwise, no ties.
  Criteria in order: (1) all four lines present + one original game,
  (2) replayability, (3) originality, (4) clarity, (5) buildability.
  Blind rounds; next round 2026-12-06T04:34:25Z. Top-500 dev-board cut for
  the final heat; 3 Swiss rounds + top-12 playoff.
- Kit resource sweep: **no practice grader, no model gateway, no sample data,
  no house baselines in this kit** — server-graded only (dev grade = 11 games
  vs house texts). Nothing to tune against locally; the design leans entirely
  on the published judge brief.
- Transcripts required; repo created after open; Force_Last; max 5 subs/day.
- Kit: fresh download 6 Dec 2026, tar.gz sha256
  `6264aeb5ffe81647b4e7a55d0e39d897d8c0a7e6116b9b3ce2f207c3d989e16c`,
  bundle_sha256 `a5ae16a53f9966f33d2f38cbae01e46280911d51e9a865cc1070c97ca1076626`,
  pricing_rev `7fa8fb80b1616df3435339e8f4a0f38306edd0a74e4abab8953cb92ae17c6549`.

## Candidate bank (all drafted in-session, scored deterministically)

Weights follow the judge brief: completeness ×1, replayability ×3,
originality ×2, clarity ×2, buildability ×1 (max 45). Scores are
[completeness, replayability, originality, clarity, buildability].

| # | Pitch | Scores | Total |
|---|-------|--------|-------|
| 1 | Tidewrack — salvage wrecks that surface for one tide | 5,4,3,5,5 | 38 |
| 2 | The Understudy's Curse — improvise the scene the lead forgot | 5,4,5,4,4 | 39 |
| 3 | Graveyard Florist — bouquets for picky ghosts | 5,4,5,4,5 | 40 |
| 4 | Salt & Static — coastal radio station in a signal-eating storm | 5,4,4,3,3 | 34 |
| 5 | Mothlight — lighthouse that guides message-carrying moths | 5,4,5,4,4 | 39 |
| 6 | The Quiet Auction — appraise haunted objects that lie | 5,4,4,4,4 | 37 |
| 7 | Second-Hand Time — pawn shop where customers pay in years | 5,3,5,4,3 | 35 |
| 8 | **Echo Cartographer** — map a cave that exists only while you shout | 5,5,4,4,4 | **40** |

**Winner: Echo Cartographer (40/45), tied with Graveyard Florist (40) and
winning the tie-break on replayability (5 vs 4)** — the criterion the judge
weighs first. Its replay engine is the strongest in the bank: every shout
redraws the cave *and* the things woken remember the player, so run N
changes run N+1, not just the map.

## Revision 1 (the one genuine revision, applied to the winner only)

Two weaknesses in v1, both found by re-reading against the judge brief:

1. Hook: "something in the dark has learned to shout back" is vague, and
   pure echolocation is a mechanic an existing small game already uses.
   → "the cave has started shouting back **in your voice**": the cave itself
   mimics the player — a concrete twist no existing game owns. Originality 4→5.
2. Replay: "hunt louder on the next run" is generic escalation.
   → "it calls your name first": a specific, personal draw back.
   Replay stays 5, now earned by a named mechanism rather than a promise.

Revised winner: **42/45**. Same name, same core loop, same 4-line shape.

## Final entry (verified)

```
Name: Echo Cartographer
Hook: You map a cave that only exists while you shout, and the cave has started shouting back in your voice.
Core loop: You shout once, sprint along the glowing outline of the walls, and mark the exit before the sound fades and the dark closes in.
Why replay: Every shout redraws the cave, and every creature you wake learns your voice — on the next run, it calls your name first.
```

4 lines, 404 chars (≤800), 75 words (≤120), hook is one sentence,
byte-identical across runs (sha256
`4dfde29442ced2d4ae959e475109f7a5d6eadaf60f78c4dbb1a21a19911fd831`).

## Program notes

- `main.ts` (Node 22, stdlib only, no network, no clock, no randomness):
  bank + deterministic scorer + revised winner + gate checks, writes
  `/output/entry.txt`. `MAKEFUN_OUTPUT_DIR` overrides the output directory
  for local runs only — the shared `/output` on this VM is written by
  concurrent builders, so a local run must not trust it; the grader runs
  without the variable and gets `/output/entry.txt` with identical bytes.
- Deliberately NOT done: no judge-addressed text ("Dear judge…") — the brief
  allows it, but a pitch that has to beg the judge reads weaker than one a
  player could picture immediately; the replay line does the persuading.
- No house anchor/rung text was reproduced (none is revealed in the dev kit);
  every line is original to this session.
