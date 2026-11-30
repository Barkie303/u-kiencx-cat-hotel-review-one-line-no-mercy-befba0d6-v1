// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// Writes a single merciless one-line hotel review, in the cat's voice,
// to /output/entry.txt (gate: 1-159 UTF-8 characters, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// The review: one star — rent paid in cuddles, service still this bad.
const review =
  "One star: I pay rent in cuddles, yet the bed is a laundry pile, dinner is brown pebbles, and the concierge opens doors only after a full scream.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
