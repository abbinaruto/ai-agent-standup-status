// Standup Status: The AI Agent One-Liner entry for
// u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.
// The program writes one status line as plain text to /output/entry.txt:
// 1-160 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// An agent's standup: what it shipped, what it is working on, what is
// blocking it — with the blocker being its own 3 a.m. confidence.
const ENTRY =
  "Shipped: 1,204 lines nobody asked for. Working on: apologising to the tests I broke. Blocked by: my own confidence from 3 a.m.";

// Gate self-check (mirrors the sealed scorer): 1-160 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-160`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
