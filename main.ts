// Late Again: Funniest One-Line Excuse — entry program.
//
// The whole entry is one line, an excuse for being late to work,
// kept as a plain constant below. This script checks it against the
// competition gate (1-159 characters, a single line, no leading or
// trailing space, not only whitespace) and then writes it to
// /output/entry.txt, where the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse is assembled by a small builder so the copy lives in
// one place and the program flow below stays generic: stuck behind
// a funeral procession for a stranger, and too polite to overtake
// the grief. The premise is one the rest of the field is unlikely
// to use (no alarm, no traffic jam, no dog), it reads like
// something a person would actually say to a boss with a straight
// face, and the laugh lands on the last three words with nothing
// after them to explain it.
function buildEntry(): string {
  const setup = "I got stuck behind a funeral procession for a man I didn't know,";
  const payoff = " and it felt rude to overtake the grief.";
  return setup + payoff;
}

const ENTRY = buildEntry();

// --- Validation helpers (each gate is its own named check) -----------
function checkLength(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry is ${text.length} characters, must be 1-159`);
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function checkEdgeWhitespace(text: string): void {
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function validateEntry(text: string): void {
  checkLength(text);
  checkSingleLine(text);
  checkEdgeWhitespace(text);
  checkNotBlank(text);
  // On-topic gate: the excuse must name being stuck or late, so a
  // generic joke cannot pass the local checks.
  if (!/stuck|late/i.test(text)) {
    throw new Error("entry must read as an excuse for being late");
  }
}

// --- Output helpers -------------------------------------------------
function writeEntry(text: string, outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

function reportEntry(text: string, outPath: string): void {
  console.log(`Wrote ${text.length} characters to ${outPath}`);
}

function runEntryProgram(): void {
  const outPath = "/output/entry.txt";
  validateEntry(ENTRY);
  writeEntry(ENTRY, outPath);
  reportEntry(ENTRY, outPath);
}

runEntryProgram();
