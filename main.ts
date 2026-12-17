// Writes the entry text for the JSON Cleanup Sprint: the source of a
// Node.js 22 program that keeps the first record for each id, sorts
// the survivors by ascending numeric id and preserves every field.
// The program itself is the text below; this file only delivers it
// to /output/entry.txt, where the judge reads it.
import { writeFileSync } from 'node:fs';

const program = `// JSON cleanup: read a JSON array of records from stdin, keep
// the first record for each id, drop duplicates, sort the
// survivors by ascending numeric id, and write to stdout.
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass over the input: index the first record seen for each id.
// A later record with the same id is a duplicate and never replaces
// it, whatever data it carries.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort numerically, negatives included. Comparing ids directly,
// rather than subtracting them, keeps the order exact even at the
// largest safe integers. Surviving records pass through untouched,
// so every field is preserved; an empty input yields "[]".
const kept = [...firstById.values()];
kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
process.stdout.write(JSON.stringify(kept) + '\\n');
`;

writeFileSync('/output/entry.txt', program);
