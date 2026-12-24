// Builds the site, puts it on duostrick.com and proves that every page there is the one from here. Commit first.  node tools/publish.mjs   ("check" behind it only compares, in seconds)
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";
const SITE = "https://duostrick.com", OUT = "out", sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const stop = (why) => { console.error("STOPPED: " + why); process.exit(1); };
const run = (...a) => { const r = spawnSync(a[0], a.slice(1), { encoding: "utf8", timeout: 280000 }); if (r.status) stop(a.join(" ") + "\n" + (r.stdout + r.stderr).slice(-1500)); return r.stdout + r.stderr; };
if (process.argv[2] !== "check") {
  if (run("git", "status", "--short").trim()) stop("commit first");
  run("npm", "run", "build"); console.log("built"); run("npx", "wrangler", "deploy"); console.log("uploaded");
}
const files = fs.readdirSync(OUT, { recursive: true }).filter((f) => /\.(html|txt|xml|json|png)$/.test(f) && !/^(404|_|google)|\/__next|^i\//.test(f) && fs.statSync(path.join(OUT, f)).isFile());
const same = async (f) => { try { const r = await fetch(`${SITE}/${f.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "")}`, { signal: AbortSignal.timeout(20000) }); return r.ok && Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(path.join(OUT, f))); } catch { return false; } };
let left = files; for (let t = 0; t < 6 && left.length; t++) { if (t) await sleep(4000); const todo = [...left]; left = []; await Promise.all(Array.from({ length: 16 }, async () => { for (let f; (f = todo.pop());) if (!(await same(f))) left.push(f); })); }
if (left.length) stop(`${left.length} of ${files.length} live files differ from here: ${left.slice(0, 8).join(" ")}`);
console.log(`${SITE} is live, all ${files.length} files the same as here. New or changed pages: node tools/indexnow.mjs /page …`);
