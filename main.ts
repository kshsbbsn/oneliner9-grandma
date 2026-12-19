// Grandma's Funniest One-Liner — make.fun entry
// Writes a single grandma text (1-120 characters) to /output/entry.txt,
// falling back to ./entry.txt when /output is not available.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Refined for a sharper one-read punchline: the bridge ladies did not
// just agree, they held a vote — and Grandma still signs off with love.
const entry =
  "Oops, wrong chat dear — that photo of your ex was for my bridge ladies. They voted: downgrade. Love, Grandma xx";

function writeEntry(): string {
  const candidates = ["/output/entry.txt", "./entry.txt"];
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, entry, "utf8");
      return target;
    } catch {
      // Try the next candidate.
    }
  }
  throw new Error("Could not write entry.txt to /output or the current directory");
}

const writtenTo = writeEntry();
console.log(entry);
console.log(`Characters: ${[...entry].length}`);
console.log(`Written to: ${writtenTo}`);
