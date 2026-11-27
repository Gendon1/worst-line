import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ranked 10,000 humans by compatibility and you placed first. Please do not ask what happened to the other 9,999.";

// Deterministic: the same single line on every run, no randomness,
// no network, no trailing newline, 113 characters (limit 140).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
