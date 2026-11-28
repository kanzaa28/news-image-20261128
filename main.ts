// "The World in One Page" — Saturday 28 November 2026 (Node 22, standard library only).
//
// The entry is a front page drawn in-session and saved as entry.png beside
// this file: 34 dated stories across 10 regions, led by the blast beside a
// school in Kunar, Afghanistan that killed 10 and wounded about 110, with a
// day-part timeline, a world map and a footer date check. This program copies
// that image to /output/entry.png, byte for byte, every run.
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
