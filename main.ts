// "The World in One Page" — Saturday 28 November 2026.
// A Node 22 entrypoint (standard library only) for the make.fun
// news-image-20261128 bounty: one front page, 34 dated stories from
// 10 regions, led by the blast beside a school in Kunar, Afghanistan
// (10 killed, about 110 wounded). The page also carries a day-part
// timeline, a world map and a footer date check. This program copies
// the finished page (entry.png, beside this file) to the output
// directory byte for byte, so every run writes identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), out);

// The gate refuses any image over 1 MiB: fail loudly instead of shipping one.
if (statSync(out).size > 1048576) {
  throw new Error(`entry.png is ${statSync(out).size} bytes, over the 1 MiB gate`);
}

// Determinism: the program only copies fixed bytes, so both grader runs
// write the same file. The shipped image is 1024x1024, inside the gate.
if (statSync(out).size === 0) {
  throw new Error('entry.png copied as an empty file');
}
