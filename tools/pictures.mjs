// After the build: makes every picture size the pages ask for (/i/<width>/<name>.webp, see lib/picture.ts) and checks that nothing is missing.
import fs from "node:fs"; import path from "node:path"; import sharp from "sharp";
const OUT = "out", KEEP = ".next/cache/pictures", asked = new Set();
for (const f of fs.readdirSync(OUT, { recursive: true })) if (/\.(html|txt)$/.test(f)) for (const m of fs.readFileSync(path.join(OUT, f), "utf8").matchAll(/\/i\/(\d+)(\/[\w./-]+?)\.webp/g)) asked.add(m[1] + m[2]);
let made = 0; const lost = [];
await Promise.all([...asked].map(async (a) => {
  const [, w, name] = a.match(/^(\d+)(.+)$/), src = ["webp", "png", "jpg", "jpeg"].map((e) => `public${name}.${e}`).filter((f) => fs.existsSync(f)); if (src.length !== 1) return lost.push(`${name}: ${src.length} originals`);
  const s = fs.statSync(src[0]), kept = path.join(KEEP, `${a.replaceAll("/", "_")}.${s.size}.${Math.round(s.mtimeMs)}.webp`), to = path.join(OUT, "i", `${a}.webp`);
  if (!fs.existsSync(kept)) { fs.mkdirSync(KEEP, { recursive: true }); await sharp(src[0]).resize({ width: +w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(kept); made++; }
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(kept, to);
}));
if (lost.length || !asked.size) { console.error("pictures without exactly one original:\n" + (lost.join("\n") || "no picture address found at all")); process.exit(1); }
console.log(`${asked.size} picture sizes ready (${made} new)`);
