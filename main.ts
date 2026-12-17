// Works on My Machine — make.fun entry.
// Writes one funny line (within 280 characters) to /output/entry.txt.
// Angle: straight-faced confession about what the machine has seen.
// Three Node versions, an ancient .env, emotional support.
// Revised once for rhythm before submitting.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "It works on my machine because my machine has seen things — three Node versions, a .env from 2023, and sheer emotional support.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
