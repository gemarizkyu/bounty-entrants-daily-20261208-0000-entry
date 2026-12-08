// Entry program for the make.fun most-entrants bounty
// (bounty-entrants-daily-20261208-0000, Node 22, standard library only).
//
// The entry itself is the bounties this repository names: BOUNTY.json lists
// every bounty of ours on make.fun that the house should count, and the house
// counts their distinct entrants in its own database. This program's only job
// is to carry BOUNTY.json from the repository root into /output, byte for
// byte, so the gate can read it. It makes no network calls, reads no clock,
// and writes the same bytes on every run, so the grader's two runs agree.
//
// Our first sponsored bounty, named in BOUNTY.json, is "Fifteen Minutes to
// Excuse Yourself": a $5, free-to-enter judged-text sprint for the funniest
// one-line excuse for being late to work, open 8 Dec 2026 08:15 WIB for 20
// hours, so it has a full day to gather entrants before the parent deadline.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const BOUNTY_FILE = "BOUNTY.json";

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, BOUNTY_FILE);
const target = join(OUTPUT_DIR, BOUNTY_FILE);

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy ${BOUNTY_FILE} from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
