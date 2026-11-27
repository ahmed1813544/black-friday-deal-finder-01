// DealHunt entry for black-friday-deal-finder-01 (Node 22, standard library
// only). The site lives in app/ beside this file as plain static files —
// index.html, styles.css, deals.js and finder.js — with no build step and no
// network loads. This program hands it in: it copies app/ and screenshots/
// to the output directory and writes dossier.json there with the vendored
// make.fun library, exactly as the kit asks. vendor/makefun-frontend.ts is
// the kit's copy, unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than handing in an empty site.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing; nothing to hand in");
}
if (!existsSync(join(here, "screenshots"))) {
  throw new Error("screenshots/ is missing; the entry needs 3 or 4 screenshots");
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`DealHunt handed in to ${out}: app/, screenshots/, dossier.json`);
