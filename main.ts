import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// THE WORLD TODAY — Sunday 6 December 2026 front page.
// Entry for the user-run Make.fun bounty "Today's News in One Image:
// sum up Sunday 6 December 2026 in a single page"
// (u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1).
// The entry image is rendered in advance and stored in this repo as
// entry.png; this program only copies it to the output directory.
// No network, no randomness: every run writes identical bytes.
// (Node runs .ts files as ES modules, where __dirname does not exist,
// so the repo directory is resolved from this file's URL instead.)

const repoDir = path.dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
const src = path.join(repoDir, "entry.png");
const dst = path.join(outDir, "entry.png");

if (!fs.existsSync(src)) {
  console.error("error: entry.png not found next to main.ts (looked in " + repoDir + ")");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, dst);
console.log("wrote " + dst);
