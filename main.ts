// The Funniest Excuse for Missing a Meeting — make.fun one-liner entry
// "No Spoilers, Fresh Dread".
// Motif scan of 2,000 field titles (field 5,993 at 06:11 VN 19/12/2026):
// the crowded clusters are attended-in-spirit / in-my-head / dream /
// rehearsal lines, wrong-meeting lines, calendar-reminder and snoozed-
// alarm lines, shower-and-shampoo rehearsals, future-me resigning, and
// apology donuts. So this entry changes the comedy mechanism entirely:
// no fake alibi at all. The employee admits forgetting outright, then
// treats the meeting like a TV episode they still plan to watch —
// asking for no spoilers and wanting to experience every decision with
// fresh dread. "Spoilers" reframes the boss's recap as entertainment,
// "experience every decision" borrows streaming language for office
// consequences, and "fresh dread" is the punchline: the fear is not
// avoided, just postponed and savoured. It is a line an employee could
// actually say to a boss, one sentence, comfortably under 20 words.
// Revision pass (19/12/2026): re-read against the crowded clusters and
// kept the line unchanged — "completely forgot" is the honest admission
// that separates it from the alibi lines, and the semicolon pivot into
// spoiler language is where the joke turns, so no word was cut.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I completely forgot, so no spoilers please; I want to experience every decision with fresh dread.";

// Gate: a single English sentence of at most 20 words (line is 16).
const LIMIT = 20;
const words = line.trim().split(/\s+/);
if (words.length < 1 || words.length > LIMIT) {
  throw new Error(`line is ${words.length} words, gate allows 1-${LIMIT}`);
}
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`line must be a single sentence, found ${sentences.length}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${words.length}/${LIMIT} words, 1 sentence -> ${out})`);
