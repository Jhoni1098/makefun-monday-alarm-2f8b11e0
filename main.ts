import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: three alarms, zero survivors.
const line =
  "I set three alarms, slept through two, threw the third across the room, and it landed in my coffee. Monday leads 3-0.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
