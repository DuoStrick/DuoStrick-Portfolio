// Pictures and trailer of each browser game for its page and card: public/games/<id>/{wide,card}.webp, 1..4.webp, play.mp4
//   node tools/game-media.mjs [id ...]     Covers and films come from company/portal-uploads; run it again after a game changed its look.
import fs from 'node:fs'; import { execFileSync as run } from 'node:child_process'; import sharp from 'sharp';
const H = process.env.HOME, U = H + '/Agentic Game Business/company/portal-uploads/', W = H + '/personal/games/duostrick-web';
const cover = (g) => ['jpg', 'png'].map((e) => `${U}${g}/cover-1920x1080.${e}`).find((f) => fs.existsSync(f));
/* at: seconds in the film that show the title, an early move, a full board and the reward */
const film = { islemend: [2, 6, 11, 17], embersneeze: [2, 6, 11, 17], mailferry: [2, 6, 11, 17], toyblink: [2, 5, 9, 14], knotbreeze: [2, 5, 9, 14], purlpeak: [2, 6, 11, 17], slumbermoss: [1, 4, 8, 12] };
/* Slumbermoss stops before the reveal: what the hill is stays a surprise */
const old = { marginfox: ['', 'edge-844-film', 'edge-844-play', 'edge-844-book'], nonoglow: ['-nonogram', '6-desktop', 'edge-844-play', 'edge-844-town'], alibilane: ['-deduction', '3-hard-case-desktop', 'edge-844-house', 'edge-844-play'] };
const want = process.argv.slice(2);
for (const g of [...Object.keys(film), ...Object.keys(old)].filter((x) => !want.length || want.includes(x))) {
  const d = `public/games/${g}/`; fs.mkdirSync(d, { recursive: true }); const src = film[g] ? cover(g) : `${W}${old[g][0]}/public/og.jpg`;
  await sharp(src).resize(1600, 900, { fit: 'cover' }).webp({ quality: 80 }).toFile(d + 'wide.webp'); await sharp(src).resize(800, 450, { fit: 'cover' }).webp({ quality: 78 }).toFile(d + 'card.webp');
  if (film[g]) { const v = U + g + '/gameplay.mp4';
    for (const [i, t] of film[g].entries()) { const png = run('ffmpeg', ['-v', 'error', '-ss', String(t), '-i', v, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 1 << 26 }); await sharp(png).resize(1280).webp({ quality: 78 }).toFile(`${d}${i + 1}.webp`); }
    run('ffmpeg', ['-v', 'error', '-y', '-i', v, ...(g === 'slumbermoss' ? ['-t', '14'] : []), '-an', '-vf', 'scale=960:-2,fps=30', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', d + 'play.mp4']); }
  else for (const [i, s] of old[g].slice(1).entries()) await sharp(`${W}${old[g][0]}/shots/${s}.png`).resize(1280, 720, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${d}${i + 1}.webp`);
  console.log(g, fs.readdirSync(d).map((f) => f + ' ' + Math.round(fs.statSync(d + f).size / 1024)).join(', '));
}
