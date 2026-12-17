// FIRST RECORD KEEPS THE SEAT — hand-in program (Node 22, stdlib only).
// The judged entry text is the complete Node program below: it reads a
// JSON array of objects from stdin, keeps the first record for each id,
// sorts survivors by ascending numeric id, and writes the JSON array to
// stdout with every field preserved. This program writes that text to
// /output/entry.txt exactly as judged (under the 1000-character gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// FIRST RECORD KEEPS THE SEAT — first record per id wins.
// One Map pass indexes survivors; later duplicates, whatever
// other fields they carry, are turned away at the door.
// Work is O(n) to dedupe plus O(m log m) to sort m survivors:
// no record is ever rescanned, however large the input grows.
import { readFileSync } from "node:fs";

// Stdin holds one valid JSON array (possibly empty).
const records = JSON.parse(readFileSync(0, "utf8"));

const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids by value, never as strings: negatives and large
// safe integers order numerically. Records pass through whole,
// so every field (nested, unicode, null) survives untouched.
const survivors = [...firstById.values()];
survivors.sort((a, b) => (a.id > b.id) - (a.id < b.id));
process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

if (entry.length > 1000) throw new Error(`entry is ${entry.length} chars, gate wants at most 1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`FIRST RECORD KEEPS THE SEAT: wrote ${entry.length}-char entry.txt to ${outDir}`);
