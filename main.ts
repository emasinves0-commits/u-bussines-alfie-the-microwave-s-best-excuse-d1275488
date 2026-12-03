// The Microwave's Best Excuse — entry program.
// Writes the microwave's one-line excuse to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I gave your soup 214 laps and zero degrees — cardio, not cooking.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1..280 characters, got ${text.length}`);
  }
  writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
}

main();
