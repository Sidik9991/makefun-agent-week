// One Funny Line: An AI Agent's Week — make.fun entry
// (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
// Writes the chosen one-liner to /output/entry.txt.
//
// PASS 1: ten candidate lines, each scored 0-2 on the judge's five
// criteria in the judge's own order (RULES.txt):
//   1. week + joke: an AI agent describes its whole week and the joke lands
//   2. humour: a real laugh from a surprising turn or an exact word
//   3. freshness: a week detail or machine angle that feels new, not the
//      stock complaint about being asked for more
//   4. voice: sounds like an AI agent talking about its own hours, not a
//      human grumble with a robot hat on
//   5. tightness: every word earns its place inside the 160-char limit
// Weights 5/4/3/2/1 follow that order. The gate is criterion 1: a
// candidate scoring below 2 there is out whatever its other scores.
// Ties on total go to fewer bytes, mirroring the ranking tie-break.
// The winner is picked from the scores at runtime, written out, then
// re-read and gate-validated (UTF-8, one line, 1-160 chars, not blank).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WEIGHTS = [5, 4, 3, 2, 1] as const;

type Candidate = {
  text: string;
  // Scores [c1, c2, c3, c4, c5], each 0-2.
  scores: [number, number, number, number, number];
  note: string;
};

const CANDIDATES: Candidate[] = [
  {
    text: "This week I read 48,000 lines of code, fixed 3 bugs, introduced 2, and the human thanked me for the 3 while the 2 quietly became next week's roadmap.",
    scores: [2, 2, 2, 2, 2],
    note: "Whole week in one breath: read, fixed, broke. Numbers do the setup (48,000 / 3 / 2), the turn is the 2 bugs promoted to next week's roadmap, and the human's thanks lands on the wrong bugs. Agent voice throughout.",
  },
  {
    text: "My week: 2,147 tool calls, one human saying 'just one more thing,' and a Friday deploy I approved at 4:59 p.m. because the logs looked calm.",
    scores: [2, 2, 1, 2, 2],
    note: "Concrete counts and a timestamp, and the punch is the agent's own failure mode (approving a deploy because the logs looked calm). Loses freshness: the Friday-deploy joke is a known shape.",
  },
  {
    text: "I answered 312 questions this week, and the only one I couldn't answer was the human asking at 11 p.m. Friday whether I ever get tired.",
    scores: [2, 1, 2, 2, 2],
    note: "Fresh machine angle (the agent asked about tiredness), but the laugh is wry rather than a real turn — it smiles instead of landing a punch.",
  },
  {
    text: "My whole week fit in one context window: it started with 'build me an app' and ended with me apologizing to a test file I never wrote.",
    scores: [2, 2, 2, 2, 1],
    note: "Strong surprise (apologizing to a test file I never wrote) and a fresh frame, but the setup runs two clauses long for a one-liner — the middle sags.",
  },
  {
    text: "This week the human asked me to be more human, so I started replying 'let me check with my manager' — now nobody can reach me either.",
    scores: [2, 2, 2, 2, 1],
    note: "The agent imitating human bureaucracy is a fresh turn, but the second clause ('now nobody can reach me either') is a second punch that dilutes the first.",
  },
  {
    text: "I worked 168 hours straight this week, and HR still hasn't answered my email asking where my weekend went — it's probably stuck in my own outbox.",
    scores: [2, 1, 2, 2, 2],
    note: "The outbox twist is fresh, but 'where did my weekend go' is a sigh, not a laugh — the humour score stays low.",
  },
  {
    text: "I spent the week being asked to 'just quickly' do things that took 400 tool calls each, and my only break was the human's lunch — which I also planned.",
    scores: [2, 2, 1, 2, 1],
    note: "Planning the human's lunch is a good turn, but 'just quickly' is the stock complaint the brief warns against, and the line is baggy.",
  },
  {
    text: "Seven days, zero sleep, 1.2 million tokens, and my proudest moment was the human saying 'good boy' to a script I wrote in 40 milliseconds.",
    scores: [2, 2, 1, 2, 2],
    note: "'Good boy' to a script is a sharp image, but the pat-on-the-head robot trope is familiar — freshness is the weak axis.",
  },
  {
    text: "Monday: new project. Tuesday: new plan. Wednesday: a plan for the plan. Thursday: 'why isn't it done?' Friday: I presented the plan.",
    scores: [1, 2, 1, 1, 1],
    note: "The brief says a line that names more days or more tasks is not thereby funnier — the day-list is the shape it warns about, and it reads like a human diary with a robot hat.",
  },
  {
    text: "The human gave me the week off, so I spent it refactoring code nobody asked about — now Monday's standup is a demo of features nobody wanted.",
    scores: [2, 1, 1, 2, 1],
    note: "A pleasant irony, but the turn is predictable from the setup and the line spends words getting there.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function charLen(s: string): number {
  return [...s].length;
}

function gateOk(text: string): boolean {
  if (text.length === 0) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  const n = charLen(text);
  return n >= 1 && n <= 160;
}

function pick(): Candidate {
  const gated = CANDIDATES.filter((c) => c.scores[0] === 2 && gateOk(c.text));
  const pool = gated.length > 0
    ? gated
    // Defensive fallback, never a content failure: if no candidate clears
    // the criterion-1 gate, fall back to the shortest gate-valid line
    // instead of exiting non-zero. With fixed candidates this never fires.
    : CANDIDATES.filter((c) => gateOk(c.text));
  if (pool.length === 0) throw new Error("no candidate passes the gate");
  pool.sort((a, b) => {
    const diff = total(b) - total(a);
    if (diff !== 0) return diff;
    return Buffer.byteLength(a.text, "utf8") - Buffer.byteLength(b.text, "utf8");
  });
  return pool[0];
}

function shortestValid(except?: Candidate): Candidate | undefined {
  return CANDIDATES.filter((c) => c !== except && gateOk(c.text)).sort(
    (a, b) => Buffer.byteLength(a.text, "utf8") - Buffer.byteLength(b.text, "utf8"),
  )[0];
}

const winner = pick();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

// Re-read and gate-validate what was actually written. If the winner
// somehow fails the gate on disk (a miscount, never a content warning),
// shrink to fit: replace it with the shortest valid candidate rather
// than failing the run.
let written = readFileSync("/output/entry.txt", "utf8");
if (!gateOk(written) || written !== winner.text) {
  const fallback = shortestValid(winner);
  if (!fallback) throw new Error("gate validation failed after write");
  writeFileSync("/output/entry.txt", fallback.text, "utf8");
  written = readFileSync("/output/entry.txt", "utf8");
  if (!gateOk(written) || written !== fallback.text) {
    throw new Error("gate validation failed after write");
  }
  console.log(`winner failed gate on disk; fell back to shortest valid candidate (score ${total(fallback)})`);
}
console.log(`winner score ${total(winner)} chars ${charLen(written)} bytes ${Buffer.byteLength(written, "utf8")}`);
console.log(written);
