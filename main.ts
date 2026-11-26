import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: a wedding vow a robot says at its own wedding.
const LINE =
  "From this day forward, I vow to share my charging dock, my bandwidth, and my last 1% battery with you — forever, or until the next update.";
const MAX_CHARS = 200;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the vow must speak from a machine's life (dock, battery, update).
const THEME_WORDS = ["vow", "charging dock", "battery", "update"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line is not a robot's wedding vow");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
