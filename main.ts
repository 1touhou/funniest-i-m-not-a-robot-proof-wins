import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Revised line: the scar draft was true but flat — it stated a fact
// without a laugh. This one makes the proof explicit ("No AI has ...,
// I have"), adds a turn nobody expects (blaming the spoon), and lands
// the punch with a repeated, very human mistake ("twice this week").
// A burned tongue, a blamed spoon, a repeated mistake: a body that
// learns nothing is the most human credential there is.
const LINE =
  "No AI has burned its tongue on soup, blamed the spoon, and then done it again the next day; I have, twice this week.";

// The gate allows 1-250 characters, one sentence, at most 25 words:
// refuse to write an entry that would be scored invalid instead of
// shipping it.
const words = LINE.trim().split(/\s+/).filter(Boolean);
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (
  LINE.length < 1 ||
  LINE.length > 250 ||
  LINE.trim().length === 0 ||
  words.length > 25 ||
  sentences.length !== 1
) {
  throw new Error(
    `entry fails the gate: ${LINE.length} chars, ${words.length} words, ${sentences.length} sentences`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read back and confirm the file holds exactly the reviewed line.
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the reviewed line");
}
