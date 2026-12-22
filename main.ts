import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text from the empty mug at 3pm: it has been stuck on the desk so
// long since lunch that the dust has a name, Gerald, and Gerald is
// getting ideas above his station. Coffee now, or he wants parking.
const text =
  "hi, it's your mug. 3pm, empty since lunch, and the dust has a name now: Gerald. coffee refill, please, before he gets promoted and asks for a parking spot.";

const MAX_CHARS = 160;
// The gate is one short text, not a paragraph: reject any line break
// hiding inside the message before anything is written.
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single text with no line breaks inside it.");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be empty or only whitespace.");
}
// The judge reads the text exactly as written, so stray padding at
// either end would only waste characters and dull the voice.
if (text !== text.trim()) {
  throw new Error("Entry must not start or end with whitespace.");
}
const output = text + "\n";
// Count Unicode code points, newline included, so the guard matches
// the 1-to-160-character gate exactly.
const charCount = [...output].length;
if (charCount > MAX_CHARS) {
  throw new Error(
    `Entry is ${charCount} characters including newline; limit is ${MAX_CHARS}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
