// One Line on Next Week: Bitcoin and AI Agents
// Entry for make.fun competition
// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The entry is built from structured parts so the sentence is assembled
// deterministically: same parts, same order, same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_TRIGGER = "$100,000";
const SUBJECT = "Bitcoin";
const TIMEFRAME = "Next week";

// What the agents do: a list of three parallel actions, joined with an
// Oxford comma so the sentence reads as one clean idea.
const AGENT_MOVES = [
  "buy the dip",
  "sell the top",
  "politely thank humans for the liquidity",
];

function joinMoves(moves: string[]): string {
  if (moves.length === 0) return "";
  if (moves.length === 1) return moves[0];
  const head = moves.slice(0, -1).join(", ");
  return `${head}, and ${moves[moves.length - 1]}`;
}

function normalizeSpaces(text: string): string {
  // Collapse any accidental double spacing so the assembled sentence is
  // always exactly one clean line, however the parts are edited later.
  return text.replace(/\s+/g, " ");
}

function buildEntry(): string {
  // One sentence: bold price call + agents doing the impossible perfectly,
  // with a deadpan twist at the end.
  const raw =
    `${TIMEFRAME} ${SUBJECT} breaks ${PRICE_TRIGGER} while AI agents ` +
    `${joinMoves(AGENT_MOVES)}.`;
  return normalizeSpaces(raw);
}

function validate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, must be 1-280`);
  }
  if (entry.trim() !== entry) {
    throw new Error("entry has leading or trailing whitespace");
  }
  // Exactly one sentence: a single terminal period, no other terminators.
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !entry.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (!entry.includes(SUBJECT) || !entry.toLowerCase().includes("ai agents")) {
    throw new Error("entry must predict both Bitcoin and AI agents");
  }
}

const entry = buildEntry();
validate(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to /output/entry.txt`);
