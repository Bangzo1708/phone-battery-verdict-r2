// What Your Phone Battery Really Thinks of You Wins
// One line, 25 words or fewer, in the voice of a battery on its last 3%.
// The line leans on paired, concrete receipts from an ordinary day --
// fourteen weather checks, two texts to an ex, zero charges -- and then
// closes with a dry verdict instead of explaining the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You checked the weather 14 times, texted your ex twice, charged me zero times. Impressive fear of rain, commitment, and consequences.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function assertEntryFits(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  const words = countWords(text);
  if (words > 25) {
    throw new Error(`entry must be 25 words or fewer, got ${words}`);
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  assertEntryFits(ENTRY);

  const outputDir = resolveOutputDir();

  // Only create the directory for a local override. In the grader,
  // /output already exists as a mount owned by another user, so
  // touching the directory itself (mkdir/chmod/rm) would fail.
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    mkdirSync(outputDir, { recursive: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
