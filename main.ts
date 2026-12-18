// One-line excuse for being late to work (quiet-lynx edition).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my alarm clock unionized overnight, demanded weekends off, and my snooze button has filed a formal grievance against me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
// The grievance hearing is scheduled for next Monday, allegedly.
