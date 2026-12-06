import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const entry = "$41,850 at 00:00 UTC on 8 December 2026, because the week's 25% capitulation from $59,944 left fear at 8 and only the $40,940 support floor holding, so forced sellers keep dragging spot toward it faster than dip buyers reload.";
function writeEntry(text: string, outputDir: string): void {
  const characterCount = Array.from(text).length;
  assert(text.trim().length > 0, "Entry must not be empty or whitespace-only");
  assert(characterCount <= 280, "Entry must be at most 280 characters");
  assert(!/[\r\n]/u.test(text), "Entry must be a single line without a trailing newline");

  mkdirSync(outputDir, { recursive: true });
  // Write the literal text directly: no formatting or appended newline.
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

writeEntry(entry, process.env.MAKEFUN_OUTPUT_DIR || "/output");
