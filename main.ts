// The AI's Secret Diary: One Brutally Honest Line.
// Writes a single diary sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Deterministic, zero dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "He pastes a screenshot of the error at 2am, types 'fix it', then falls asleep while I read the logs he has never once opened.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
