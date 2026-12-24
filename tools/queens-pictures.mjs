// The pictures of the Queens pages for the blog and for sharing: a solved board, drawn from the engine.  node --experimental-strip-types --no-warnings tools/queens-pictures.mjs
import sharp from "sharp"; import { make } from "../lib/queens/engine.ts"; import { COLOURS } from "../lib/queens/words.ts";
const n = 8, p = make(n, 5), q = 66, W = 1200, H = 586, x0 = 110, y0 = (H - n * q) / 2; let fill = "", thin = "", thick = `M0 0H${n * q}V${n * q}H0Z`;
p.colours.forEach((g, x) => { const r = Math.floor(x / n), c = x % n; fill += `<rect x="${c * q}" y="${r * q}" width="${q + 0.5}" height="${q + 0.5}" fill="${COLOURS[g][1]}"/>`; const l = `M${c * q} ${r * q}`; if (c) p.colours[x - 1] === g ? (thin += l + `v${q}`) : (thick += l + `v${q}`); if (r) p.colours[x - n] === g ? (thin += l + `h${q}`) : (thick += l + `h${q}`); });
const svg = (w, h, x, y) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><g transform="translate(${x} ${y})">${fill}<path d="${thin}" stroke="#1b1140" stroke-opacity=".25" stroke-width="2"/><path d="${thick}" stroke="#1b1140" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"/></g></svg>`;
const head = await sharp("public/queens/happy.webp").resize(q - 12, q - 12, { fit: "contain", background: "#0000" }).png().toBuffer();
const at = (x, y) => p.answer.map((c, r) => ({ input: head, left: Math.round(x + c * q + 6), top: Math.round(y + r * q + 6) }));
const buddy = await sharp("public/queens/buddy.webp").resize(360, 500, { fit: "inside" }).png().toBuffer(), b = await sharp(buddy).metadata();
await sharp({ create: { width: W, height: H, channels: 3, background: "#11636f" } }).composite([{ input: Buffer.from(svg(W, H, x0, y0)) }, ...at(x0, y0), { input: buddy, left: 770, top: H - b.height - 36 }]).jpeg({ quality: 86, mozjpeg: true }).toFile("public/queens/board.jpg");
await sharp(Buffer.from(svg(n * q + 8, n * q + 8, 4, 4))).composite(at(4, 4)).webp({ quality: 86 }).toFile("public/queens/share.webp");
