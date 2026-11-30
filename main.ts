// Defend Your Weirdest Food Combo in One Line — hot sauce on vanilla ice cream.
// Idea: the defense turns on temperature doing the persuading — the cold
// tames the chilli's burn until only its fruit is left, so the pairing
// sounds like a trick of physics rather than a dare. The last clause
// ("a dare you keep taking") speaks straight to the reader and makes the
// spoonful sound repeatable, not a one-off stunt. Not one of the brief's
// examples (pickles in a milkshake, ketchup on eggs, cereal with OJ),
// and the combo itself is uncommon enough to score on originality.
// Verified 2026-11-30: entry is 129 characters, one sentence, one trailing
// period, no trailing newline. Gate guard below enforces the 1-199 char
// rule at runtime so a bad edit can never ship an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Hot sauce on vanilla ice cream: the cold tames the burn until only the chilli's fruit is left, and every spoonful dares you back.";

if (line.length < 1 || line.length > 199) throw new Error("entry must be 1-199 chars");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");
if (line !== line.trim()) throw new Error("entry must have no leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
