// Entry program for make.fun's "Quote-Tweet HanifF's Post: X Engagement Race" bounty.
// Node 22+, standard library only. It copies POST.json from the repository
// root into the output directory and exits 0. The post itself is the entry:
// one quote-tweet of https://x.com/HanifF_28/status/2128073829348266378 from
// one public X account, with its own picture attached and @HanifF_28 plus one
// of the entrant's play codes in the post's own text. Nothing this program
// writes is scored; the house reads POST.json from the repository and the
// post's counts from X.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
