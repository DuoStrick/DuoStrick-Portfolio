// Slumbermoss's hill, dust and eye as film layers, painted by the game's own brushes.  node tools/layers/moss.mjs  -> art-src/moss-*.png
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const GAME = path.join(process.env.HOME, 'personal/games/duostrick-web-slumbermoss'), OUT = path.resolve('art-src'); fs.mkdirSync(OUT, { recursive: true });
const esbuild = createRequire(GAME + '/package.json')('esbuild'); const { open } = await import(path.join(GAME, 'tools/browser.mjs'));
const code = (await esbuild.build({ entryPoints: ['tools/layers/moss-draw.js'], bundle: true, write: false, format: 'iife', define: { __PORTAL__: 'false' }, alias: { game: path.join(GAME, 'src/game') } })).outputFiles[0].text;
const b = await open({ root: path.join(GAME, 'dist'), port: 4392, dbg: 9392 });
try { await b.go('/robots.txt'); await b.js(code + ';1'); for (const [n, e] of [['sky-wide', 'sky(1920,1080)'], ['sky-tall', 'sky(900,1700)'], ['hill', 'hill()'], ['dust', 'dust()'], ['eyes', 'eyes(8,420)'], ['ground', 'ground()'], ['brush', 'brush()']]) { fs.writeFileSync(path.join(OUT, `moss-${n}.png`), Buffer.from((await b.js('layers.' + e)).split(',')[1], 'base64')); console.log(n); } if (b.errors.length) console.log(b.errors); } finally { await b.close(); }
