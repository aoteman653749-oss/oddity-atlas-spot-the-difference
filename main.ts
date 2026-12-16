// Oddity Atlas hand-in script.
// Stage the playable folder and its stills into the output area, then
// ask the vendored dossier builder to seal the bundle description.

import * as fs from "node:fs";
import * as path from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const projectRoot = path.dirname(new URL(import.meta.url).pathname);
const destination = process.env["MAKEFUN_OUTPUT_DIR"] || "out";
const stagingDir = path.isAbsolute(destination)
  ? destination
  : path.join(projectRoot, destination);

function stageFolder(name: string): void {
  const from = path.join(projectRoot, name);
  if (!fs.existsSync(from)) return;
  fs.cpSync(from, path.join(stagingDir, name), { recursive: true });
}

fs.mkdirSync(stagingDir, { recursive: true });
for (const folder of ["game", "screenshots"]) stageFolder(folder);

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

const sealed = buildDossier(stagingDir, limits);
fs.writeFileSync(path.join(stagingDir, "dossier.json"), sealed);
console.log(`dossier sealed into ${stagingDir}`);
