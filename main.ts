// Nusantara in Numbers — hand-in program (Node 22, standard library only).
// Copies app/ and screenshots/ from beside this file into the output directory
// and writes dossier.json there with the vendored make.fun library, unchanged.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, "app"), join(outputDir, "app"), { recursive: true });
console.log("copied app/");
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(rootDir, "screenshots"))) {
  cpSync(join(rootDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
  console.log("copied screenshots/");
}
const dossierOptions = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 };
writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, dossierOptions));
console.log("wrote dossier.json");
console.log("done: app, screenshots, dossier.json");
