// The 2 AM Fridge Excuse
// Writes a single smart-fridge excuse line to entry.txt.
// The output directory comes from the make.fun environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE = "I tried locking the door. Turns out I'm a fridge, not a bouncer.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 100) {
    throw new Error("Line must be between 1 and 100 characters.");
  }

  const words = line.split(" ").filter((word) => word.length > 0);
  if (words.length >= 15) {
    throw new Error("Line must be under 15 words.");
  }

  for (const char of line) {
    const code = char.codePointAt(0) as number;
    if (code === 10 || code === 13) {
      throw new Error("Line must be a single line.");
    }
    if (code < 32 || code === 127) {
      throw new Error("Line must not contain control characters.");
    }
  }
}

function resolveOutputDir(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
  if (isAbsolute(outputDir)) {
    return outputDir;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  return join(botDir, outputDir);
}

function main(): void {
  validateLine(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + String.fromCharCode(10), "utf8");
}

main();
