import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Tomorrow's BTC call for Tuesday, December 9, 2026.
// Grounded in the market as of Monday, December 8, 2026: BTC trading near
// $48,000 after rebounding from a $40,900 low on December 5, with the
// Federal Reserve's rate decision due December 9 at 2:00 p.m. ET — a
// 25-basis-point hike to 4.00%-4.25% is fully expected by the market —
// followed by Chair Kevin Warsh's press conference at 2:30 p.m. ET and
// the updated dot plot. The call commits to one direction and one price
// path, names the single key catalyst, and gives an exact invalidation
// level. Fully deterministic: no network, no clock, no randomness.
const CALL =
  "Tomorrow BTC extends its rebound from the $40,900 low toward $50,000 as the Fed delivers the fully priced-in 25-basis-point hike and Chair Warsh's press conference clears the week's biggest uncertainty. The call is dead if BTC falls back below $45,000.";

mkdirSync("/output", { recursive: true });

// Strict validation before writing: the call must be 1-400 chars and
// one or two sentences, or the program fails instead of shipping a bad entry.
if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`entry call must be 1-400 chars, got ${CALL.length}`);
}
const sentences = CALL.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry call must be 1-2 sentences, got ${sentences.length}`);
}

writeFileSync("/output/entry.txt", CALL, "utf8");

// Read-back byte-identity verify: what landed on disk must equal CALL
// exactly, or the program fails instead of claiming success.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== CALL) {
  throw new Error(
    "read-back verify failed: /output/entry.txt differs from the call",
  );
}
