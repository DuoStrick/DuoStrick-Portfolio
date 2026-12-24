/* Makes every logo file from components/brand/Logo.tsx: node tools/brand.mjs */
import fs from "node:fs"; import sharp from "sharp";
const src = fs.readFileSync("components/brand/Logo.tsx", "utf8"), get = (n) => src.match(new RegExp(`const ${n} = "([^"]+)"`))[1];
const eye = (x, y, r = 60) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * 0.24}" cy="${y + r * 0.1}" r="${r * 0.56}" fill="${get("INK")}"/>`;
const mark = `<path d="${get("STICK")}" fill="${get("CORAL")}"/><path d="${get("DOME")}" fill="${get("SUN")}"/>${eye(88, 245)}${eye(334, 245)}`, VIOLET = "#4326c9";
/** k: how much of the height the mark takes */
const icon = (size, k, radius, bg = VIOLET) => { const s = (size * k) / 700; return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius * size}" fill="${bg}"/><g transform="translate(${(size - 600 * s) / 2} ${(size - 700 * s) / 2}) scale(${s})">${mark}</g></svg>`); };
const word = (color, w) => `<g transform="scale(${w / 4482})">${mark}<path transform="translate(650 0)" d="${get("LETTERS")}" fill="${color}"/></g>`;
const png = (b, f) => sharp(b).png().toFile(f);
fs.mkdirSync("brand", { recursive: true });
await png(icon(192, 0.6, 0.22), "app/icon.png"); await png(icon(180, 0.6, 0), "app/apple-icon.png"); await png(icon(192, 0.58, 0), "public/duostrick-logo-192.png"); await png(icon(512, 0.58, 0), "public/duostrick-logo.png");
await png(icon(512, 0.58, 0), "brand/play-developer-icon-512.png"); await png(icon(1024, 0.58, 0), "brand/icon-1024.png");
fs.writeFileSync("brand/logo-dark-text.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -6 4482 718">${word("#1b1140", 4482)}</svg>`); fs.writeFileSync("brand/logo-white-text.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -6 4482 718">${word("#ffffff", 4482)}</svg>`); fs.writeFileSync("brand/mark.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">${mark}</svg>`);
const wide = (w, h, k, bg = VIOLET) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/><g transform="translate(${(w - w * k) / 2} ${(h - (w * k * 706) / 4482) / 2})">${word("#fff", w * k)}</g></svg>`);
await sharp(wide(1600, 1000, 0.72)).webp({ quality: 90 }).toFile("public/news/new-logo.webp"); await sharp(wide(4096, 2304, 0.6)).resize(4096, 2304).jpeg({ quality: 88 }).toFile("brand/play-developer-header-4096x2304.jpg");
console.log("logo files written");
