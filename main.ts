// Your Wallet the Day After Payday: One Honest Line — make.fun entry.
// Node 22, standard library only, deterministic, no network.
// Writes exactly one line (1-200 characters) to /output/entry.txt;
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.
//
// The wallet speaks for itself, first person, the day after payday. One
// mechanism only: the payday collapse, pinned to one exact purchase — a
// Steam sale game the owner already owned — and one exact remainder,
// $4.06. No generic "I'm broke", no second joke stacked on top; the
// clean landing is telling rent the sale was worth it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Final line, 166 characters — the landing names the sale itself, so rent
// is being asked to respect a discount on a game already owned:
const LINE =
  "Yesterday I held your whole paycheck; today I'm $4.06 and a Steam receipt — you bought a game you already own because it was 70% off. Tell rent the sale was worth it.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
