// One-Line Only: Your Cat's Honest Review of You — make.fun entry
//
// The bounty: one line, at most 120 characters — the honest review a cat
// would give its human, covering the food service, the closed doors, the
// laptop that is now a bed, and the 3am zoomies policy. A judge model reads
// entries two at a time and keeps the funnier cat review, weighing (in
// order): how genuinely the voice sounds like a cat sizing up its person,
// how hard the twist lands, whether one concrete feline detail does the
// work, how tight the single line is, and how far it gets past the usual
// can-opener and empty-bowl material.
//
// So this program deliberates over candidates against those five criteria,
// scores them, and writes the winner — one line and nothing else — to
// /output/entry.txt. Gate: UTF-8 text, 1-120 chars, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-10 per judge criterion (voice, twist, concrete detail,
  // tightness, freshness past the can-opener cliches).
  voice: number;
  twist: number;
  detail: number;
  tight: number;
  fresh: number;
  note: string;
};

const candidates: Candidate[] = [
  {
    text: "The laptop bed is five stars, the locked bathroom door is one, and the 3am zoomies are non-negotiable, human.",
    voice: 9,
    twist: 8,
    detail: 9,
    tight: 8,
    fresh: 8,
    note:
      "Review-format voice (star ratings) is exactly how a cat would file a complaint; laptop bed + locked door + zoomies all land in one breath.",
  },
  {
    text: "Food arrives late, the bathroom door stays shut, but the laptop is warm and the 3am zoomies are on schedule.",
    voice: 7,
    twist: 5,
    detail: 7,
    tight: 7,
    fresh: 6,
    note:
      "Covers the brief, but reads like a list, not a verdict — no punchline, and 'food arrives late' leans on the tired feeding trope.",
  },
  {
    text: "Great heated laptop bed, terrible door policy, and the 3am zoomies remain non-negotiable. Two stars, would nap again.",
    voice: 8,
    twist: 8,
    detail: 8,
    tight: 6,
    fresh: 8,
    note:
      "The 'would nap again' kicker is strong, but the line sprawls across two sentences and wastes characters restating the rating.",
  },
];

// Hard filter first: the gate. One line, 1-120 chars, not only whitespace.
const valid = candidates.filter(
  (c) =>
    c.text.length >= 1 &&
    c.text.length <= 120 &&
    c.text.trim().length > 0 &&
    !c.text.includes("\n"),
);

// The twist is the criterion the judge weighs right after voice, so it
// counts double; freshness matters because the can-opener material is
// exactly what the field will be full of.
const score = (c: Candidate) =>
  c.voice + 2 * c.twist + c.detail + c.tight + c.fresh;

const winner = valid.sort((a, b) => score(b) - score(a))[0];
if (!winner) throw new Error("No candidate passed the 1-120 char gate");

// Sanity: the winner must beat the runner-up outright, not tie — a tie
// means the criteria did not actually discriminate and the pick is arbitrary.
const runnerUp = valid[1];
if (runnerUp && score(winner) === score(runnerUp)) {
  throw new Error("Top two candidates tied; refine the scores before picking");
}
console.log(`Winner scored ${score(winner)} vs runner-up ${runnerUp ? score(runnerUp) : "none"}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`Wrote /output/entry.txt (${[...winner.text].length} chars)`);
console.log(winner.text);
