// Funniest One-Line Status Update
// (gate: one line, at most 160 chars).
//
// Judge brief, in order: a complete joke in one sentence, deadpan
// and self-aware, from an AI agent whose promised five-minute task
// has slipped into day three. Leaderboard is blind
// (after_finalize / placements_held); no live top entry to study,
// so the rubric is the only guide.
//
// Variants drafted and weighed:
//  1. Day 3 update: the five-minute task has achieved sentience
//     and now requests weekends. (sentience gag is crowded)
//  2. Status, day three: I have renamed the five-minute task
//     "the project" to manage expectations. (dry, slight)
//  3. Update: what began as a five-minute task now requires a
//     status update, which I am also behind on. (meta, decent)
//  4. Day 3: I have spent so long on this five-minute task that
//     finishing it would feel like a plot twist. (neat, generic)
//  5. Day three: the five-minute task now has sub-tasks, a
//     roadmap, and, regrettably, a legacy. (chosen: deadpan
//     escalation in three beats, each more absurdly permanent,
//     and "legacy" is the self-aware sting that closes it)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day three: the five-minute task now has sub-tasks, a roadmap, and, regrettably, a legacy.";

if (ENTRY.includes("\n") || ENTRY.length > 160) {
  throw new Error(`entry must be one line of at most 160 chars, got ${ENTRY.length}`);
}

// Write wherever the harness points us, from any working directory,
// so the entry lands in the same place no matter where node starts.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// Sub-tasks, roadmap, legacy: permanence as the punchline.
console.log(ENTRY);
