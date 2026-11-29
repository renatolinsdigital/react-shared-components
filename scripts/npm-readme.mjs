// npm always packs the root README.md, and that file becomes the package's page on npmjs.com.
// The root README.md is written for GitHub, so while npm packs, README.npm.md takes its place:
// `prepack` runs this with `in`, and `postpack` with `out` to put both back.
//
// Both files are moved, not copied: npm packs every root file whose name starts with README, so
// README.npm.md cannot sit beside the README.md it replaces while the tarball is made. The
// GitHub README waits under a name npm never packs.
import { existsSync, renameSync } from 'node:fs';

const README = 'README.md';
const NPM_README = 'README.npm.md';
const SET_ASIDE = '.readme-github.md';

/** Puts the GitHub README back, if a swap left it set aside. */
function swapOut() {
  if (!existsSync(SET_ASIDE)) return;
  renameSync(README, NPM_README);
  renameSync(SET_ASIDE, README);
}

/** Sets the GitHub README aside and puts the npm one in its place. */
function swapIn() {
  // A pack that failed after `prepack` never ran `postpack`: undo that swap first
  swapOut();
  renameSync(README, SET_ASIDE);
  renameSync(NPM_README, README);
}

const step = process.argv[2];
if (step === 'in') swapIn();
else if (step === 'out') swapOut();
else throw new Error(`Run it with "in" or "out", not "${step}".`);
