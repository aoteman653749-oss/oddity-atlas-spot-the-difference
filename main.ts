// Oddity Atlas — hand-in entry point.
//
// Copies the playable game and its screenshots into the output directory
// make.fun points us at, then writes the dossier the scorer will rebuild
// from exactly those files. Run it with:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out'));

// The two folders that make up an entry: the game itself and its renders.
const entryFolders = ['game', 'screenshots'];

mkdirSync(destination, { recursive: true });
for (const folder of entryFolders) {
  cpSync(join(here, folder), join(destination, folder), { recursive: true });
  console.log(`copied ${folder}/ -> ${join(destination, folder)}`);
}

// Caps from the bounty gate; only text_max_bytes shapes the dossier bytes,
// the rest make this fail in the same places the scorer would.
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

const dossierPath = join(destination, 'dossier.json');
writeFileSync(dossierPath, dossier);
console.log(`wrote ${dossierPath} (${dossier.length} bytes)`);
