// Entry program for the 29 November 2026 news-image competition.
//
// The entry is the picture next to this file: entry.png is a 1024 x 1024
// JPEG (the gate sniffs the format from the leading bytes, so the .png
// name is fine either way). It is a front page summing up that Sunday's
// world news — Spain's snap election, Taiwan's local vote, the record
// drone night over Ukraine, and the Kunar blast beside a school — under
// a masthead dated 29 November 2026.
//
// This program only delivers those bytes, unchanged, to entry.png in
// the output directory, on every run, offline.
//
// Try it locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const originFile = join(scriptDir, 'entry.png');
const shippedFile = join(outputDir, 'entry.png');
copyFileSync(originFile, shippedFile);
// The size check below catches a short write: the copy must deliver
// every byte of the source, or the run fails loudly instead of
// shipping a truncated picture.
const shippedBytes = statSync(shippedFile).size;
if (shippedBytes !== statSync(originFile).size) {
  throw new Error(`entry.png copy is incomplete: wrote ${shippedBytes} bytes`);
}
