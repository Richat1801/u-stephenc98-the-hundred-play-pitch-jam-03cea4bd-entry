// The Hundred-Play Pitch Jam — entry program.
//
// Writes one original four-line game pitch to /output/entry.txt:
//   Name / Hook (one sentence) / Core loop (first 30 seconds) / Why replay.
// The pitch is chosen deterministically: 8 candidates drafted in-session are
// scored on the judge's own criteria, in the judge's own order of importance
// (replayability first), and the winner is written out. No network, no clock,
// no randomness — the same bytes every run.
//
// Scoring weights follow the published judge brief:
//   completeness (all four lines, one original game) x1
//   replayability (what changes per run + what draws the player back) x3
//   originality (own idea, concrete twist, no famous game's rules) x2
//   clarity (one-sentence hook, vivid first 30 seconds) x2
//   buildability (small scope, first playable version feasible) x1
// Max 45. Tie-break: higher replayability, then higher originality, then
// shorter text (the rules' own tie-break favours the smaller text).

import * as fs from "node:fs";
import * as path from "node:path";

interface Candidate {
  name: string;
  hook: string;
  loop: string;
  replay: string;
  // Scores 0-5: [completeness, replayability, originality, clarity, buildability]
  scores: [number, number, number, number, number];
}

const WEIGHTS: [number, number, number, number, number] = [1, 3, 2, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    name: "Tidewrack",
    hook: "Every wreck holds one relic that remembers its crew, and the sea takes the wreck back in nine minutes.",
    loop: "You dive, pry open three hatches, and choose what to carry before your air gauge turns red.",
    replay: "Each tide raises a different wreck with a new layout, new hazards, and one relic you missed last time.",
    scores: [5, 4, 3, 5, 5],
  },
  {
    name: "The Understudy's Curse",
    hook: "You are the understudy in a play where the lead actor forgets a different scene every night, and the show must go on.",
    loop: "The curtain rises, the lead freezes, and you have thirty seconds to improvise the scene from the props on stage.",
    replay: "Every night a different scene collapses, a different audience reacts, and the lines you improvise become tomorrow's script.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    name: "Graveyard Florist",
    hook: "Each ghost hands you one photograph and one word, and your bouquet has to say the rest.",
    loop: "You read the photograph, pick three stems for what they meant in the life that ended, and tie the bouquet before the ghost fades.",
    replay: "Every ghost brings a new life and a new flower language, and the regulars return to judge whether your arrangements keep getting better.",
    scores: [5, 4, 5, 4, 5],
  },
  {
    name: "Salt & Static",
    hook: "Callers phone in requests from a town you cannot see, and the storm rewrites their songs mid-broadcast.",
    loop: "You tune the dial, take one call, and rebuild their song from the fragments the static leaves behind.",
    replay: "Each storm brings new callers and new requests, and the signal degrades differently every night, so no two broadcasts sound alike.",
    scores: [5, 4, 4, 3, 3],
  },
  {
    name: "Mothlight",
    hook: "Moths carry messages on their wings, and yours is the only light they can follow home.",
    loop: "You angle the lamp, catch one moth, and read the message stitched into its wings before it burns out.",
    replay: "Every night a different migration arrives with new messages and new wing patterns, and one moth carries a message addressed to you.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    name: "The Quiet Auction",
    hook: "Every lot is lying about what it is, and your gavel decides what it becomes.",
    loop: "You inspect one object, spot the one true detail among the fakes, and set the opening bid before the room turns.",
    replay: "Each auction brings a new catalogue of liars, and the objects you misjudged return in later lots holding grudges.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    name: "Second-Hand Time",
    hook: "A violin costs three years, a wedding ring costs ten, and every customer is lying about what they can afford to lose.",
    loop: "You weigh one object, hear its owner's story, and set its price in years before they change their mind.",
    replay: "Every customer brings a new object and a new story, and the years you collect slowly buy back pieces of your own past.",
    scores: [5, 3, 5, 4, 3],
  },
  {
    name: "Echo Cartographer",
    hook: "You map a cave that only exists while you shout, and something in the dark has learned to shout back.",
    loop: "You shout once, sprint along the glowing outline of the walls, and mark the exit before the sound fades and the dark closes in.",
    replay: "Every shout redraws the cave, and the things you wake remember your voice and hunt louder on the next run.",
    scores: [5, 5, 4, 4, 4],
  },
];

function total(c: Candidate): number {
  let s = 0;
  for (let i = 0; i < 5; i++) s += c.scores[i] * WEIGHTS[i];
  return s;
}

function render(c: Candidate): string {
  return [
    `Name: ${c.name}`,
    `Hook: ${c.hook}`,
    `Core loop: ${c.loop}`,
    `Why replay: ${c.replay}`,
  ].join("\n");
}

// Deterministic pick: highest total; ties break by replayability, then
// originality, then shorter text (matching the competition's own tie-break).
function pickWinner(): Candidate {
  let best = CANDIDATES[0];
  for (const c of CANDIDATES.slice(1)) {
    const a = total(c);
    const b = total(best);
    if (
      a > b ||
      (a === b && c.scores[1] > best.scores[1]) ||
      (a === b && c.scores[1] === best.scores[1] && c.scores[2] > best.scores[2]) ||
      (a === b &&
        c.scores[1] === best.scores[1] &&
        c.scores[2] === best.scores[2] &&
        render(c).length < render(best).length)
    ) {
      best = c;
    }
  }
  return best;
}

// --- Revision 1 (applied after scoring v1, see STRATEGY.md) -----------------
// v1's winner scored 40/45, tied with Graveyard Florist and won on its
// replayability edge (5 vs 4). Two weaknesses were worth one revision:
//  - the hook's "something in the dark has learned to shout back" is vague
//    and leans on pure echolocation, a mechanic an existing small game uses;
//    the cave itself mimicking the player's own voice is a concrete twist
//    no existing game owns.
//  - the replay line's "hunt louder" is a generic escalation; the creature
//    calling the player by name is a specific, personal draw back.
// The revision keeps every scored strength and sharpens the two weak lines.
const REVISED_WINNER: Candidate = {
  name: "Echo Cartographer",
  hook: "You map a cave that only exists while you shout, and the cave has started shouting back in your voice.",
  loop: "You shout once, sprint along the glowing outline of the walls, and mark the exit before the sound fades and the dark closes in.",
  replay: "Every shout redraws the cave, and every creature you wake learns your voice — on the next run, it calls your name first.",
  scores: [5, 5, 5, 4, 4],
};

function main(): void {
  const winner = pickWinner();
  // The revision applies to the scored winner only; it must still be the
  // winner's game (same name, same loop), or the program fails loudly.
  if (winner.name !== REVISED_WINNER.name) {
    throw new Error(`revision target mismatch: winner is ${winner.name}`);
  }
  const text = render(REVISED_WINNER);
  const chars = [...text].length;
  const words = text.split(/\s+/).filter(Boolean).length;
  const lines = text.split("\n").length;
  if (lines !== 4) throw new Error(`expected exactly 4 lines, got ${lines}`);
  if (chars < 1 || chars > 800) throw new Error(`gate: ${chars} chars, limit 800`);
  if (words > 120) throw new Error(`gate: ${words} words, limit 120`);
  if (text.trim().length === 0) throw new Error("gate: blank entry");

  // The grader provides /output; MAKEFUN_OUTPUT_DIR lets a local run point
  // the same program at a scratch directory instead (the shared /output on
  // this VM is written by concurrent builders, so a local run must not
  // trust it). The file's bytes are identical either way.
  let outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    fs.mkdirSync(outDir, { recursive: true });
    fs.accessSync(outDir, fs.constants.W_OK);
  } catch {
    outDir = path.join(process.cwd(), "output");
    fs.mkdirSync(outDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

main();
