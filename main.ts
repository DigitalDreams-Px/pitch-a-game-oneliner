import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line game pitch for the "Pitch a Game in One Line" bounty.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
const line =
  "DUNGEON LANDLORD: collect rent from goblins, dodge the dragon in 4B, survive the bond inspection — a property-management roguelike.";

// Gate guard: the entry must be 1 to 140 characters, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} characters; gate requires 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), line, "utf8");
console.log(line);
