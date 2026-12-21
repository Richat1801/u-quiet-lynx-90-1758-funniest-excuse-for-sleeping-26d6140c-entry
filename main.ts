// Funniest excuse for sleeping through your alarm.
// One line, 1-140 characters, written to /output/entry.txt.
//
// Drafts considered:
//  - "I told my alarm 'five more minutes' and apparently I was extremely
//    convincing." Short, but no concrete detail to picture.
//  - "My cat sat on my face at 6:58, so legally I was being held hostage."
//    Pet excuses feel stock, and it blames someone else entirely.
//  - The dream-rerun line below won: showering and making coffee are the
//    believable half-asleep details, and "rerun" is the fast payoff for
//    why the real alarm got snoozed without a second thought.

import { mkdirSync, writeFileSync } from "node:fs";

// "already" does the logic work: in the dream the morning was done, so
// the real alarm sounded like a repeat broadcast, not a wake-up call.
const excuse =
  "Sorry, in my dream I'd already showered and made coffee, so I snoozed the real alarm like a rerun.";

// Self-check against the gate before writing: one line, 1-140 characters.
if (excuse.includes("\n") || excuse.trim().length === 0 || excuse.length > 140) {
  throw new Error(`excuse fails the gate: ${excuse.length} chars`);
}

// Deterministic: same bytes on every run, no clock, no randomness, no network.
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse + "\n", "utf8");
