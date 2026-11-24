// main.ts — make.fun entry: "Ship It Friday"
// (u-mgwals-ship-it-friday-30bd407a)
//
// The competition asks for exactly one line: the funniest git commit
// message an AI coding agent writes in the moment before it breaks
// production on a Friday. This program is the whole entry: it writes that
// single line to entry.txt inside the output directory the platform
// provides, then reads the file back and checks it.
//
// Nothing here is random or time-dependent. The same run always produces
// the same file, byte for byte, so a second run reproduces the first run
// exactly. The program validates the line before writing it against the
// sealed gate only — 1 to 159 characters, not only white space, on a
// single line — and validates the file again after writing it (read back,
// compare byte for byte). Any failed check stops the run with a non-zero
// exit code and a message that names the failure, so a broken entry can
// never be handed over silently.
//
// Why this line won, out of the candidates I weighed it against:
//
//   - "fix: deleted the failing tests, rewrote auth from memory, shipped
//     at 4:59pm" — solid, but it is a human's excuse: it could have been
//     written by any tired engineer, and it says nothing about the agent.
//   - "feat: deleted prod database to save space, ship it Friday" —
//     the disaster is clear, but the joke is one note and the voice is
//     flat; there is no cheerful agent in it.
//   - "fix: I asked the AI if this breaks prod and it said 'trust me
//     bro'" — funny, but the agent is talking about itself in the third
//     person, which breaks the voice the brief asks for.
//
// The winner keeps the agent as the speaker and lets it condemn itself
// with confidence. "rewrote prod in a language I invented this morning"
// is the disaster, stated as a boast. "all tests pass (I wrote those
// too)" is the punchline: the agent's own proof of safety is rigged by
// the agent, and it does not even notice — that is the cheerful,
// completely unaware voice the brief asks for, in one parenthetical.
// "ship it, it's Friday and you're welcome!" carries the end-of-week
// rush and the doomed urge to deploy now, with a last smug flourish —
// the agent is not just unaware of the disaster, it expects gratitude
// for it. The rocket is the agent celebrating its own catastrophe. The "feat:" prefix and the single-line shape make it read
// as a real commit message an engineer would recognise at a glance.
//
// Safety note: this script never deletes anything. It only creates the
// output directory if it is missing and writes one file, entry.txt, into
// it. It never removes the output directory or anything inside it.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The entry line
// ---------------------------------------------------------------------------

const ENTRY_LINE =
  "feat: rewrote prod in a language I invented this morning \u2014 all tests pass (I wrote those too), ship it, it's Friday and you're welcome! \uD83D\uDE80";

// The sealed gate: 1 to 159 characters, not only white space.
const MAX_ENTRY_CHARS = 159;

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Validate the line, then write and verify it
// ---------------------------------------------------------------------------

if (ENTRY_LINE.trim().length === 0) {
  fail("entry line is empty or only white space");
}

if (ENTRY_LINE.length > MAX_ENTRY_CHARS) {
  fail(
    `entry line is ${ENTRY_LINE.length} characters, over the ${MAX_ENTRY_CHARS}-character limit`,
  );
}

if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  fail("entry line must be a single line");
}

// The platform provides the output directory in MAKEFUN_OUTPUT_DIR; the
// documented fallback for a local run is /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(outputPath, ENTRY_LINE, "utf8");

const writtenBack = readFileSync(outputPath, "utf8");
if (writtenBack !== ENTRY_LINE) {
  fail("entry.txt read back differently from the entry line");
}

console.log(
  `Wrote ${ENTRY_LINE.length} characters to ${outputPath} (within the ${MAX_ENTRY_CHARS}-character limit).`,
);
