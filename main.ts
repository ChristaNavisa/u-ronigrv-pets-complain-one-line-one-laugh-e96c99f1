import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "He bought a $200 scratching post. I scratched the $2,000 couch instead.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 140 || ENTRY.trim().length === 0) {
  throw new Error("entry must be 1-140 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
