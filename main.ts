// Entry program for the make.fun bounty
// post-x-the-agent-builds-a-game-from-20261201-0800:
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// The entry itself is the X post: a short video of an AI agent building a tiny
// browser game (Star Catcher) from one prompt, showing the prompt, the agent
// working, and the finished game running, ending on make.fun's referral card.
// POST.json at the repository root holds the post's URL — this program only
// hands that address to the house: it copies POST.json into the output
// directory, where the gate reads it and fetches the post's views and
// interactions from X. Nothing this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the output directory first, as its own step: if the directory cannot
// be created there is nothing to copy into, so fail loudly here.
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  console.error(`could not create output directory ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy POST.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
