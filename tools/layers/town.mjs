// Nonoglow's town as film layers: the same view once dark and once with every window lit.
//   node tools/layers/town.mjs      Writes art-src/town-{wide,tall}-{dark,lit}.png. Needs the game folder with a finished build.
import fs from 'node:fs'; import path from 'node:path';
const GAME = path.join(process.env.HOME, 'personal/games/duostrick-web-nonogram'), OUT = path.resolve('art-src'); fs.mkdirSync(OUT, { recursive: true });
const { open } = await import(path.join(GAME, 'tools/browser.mjs')); const { sets } = await import(path.join(GAME, 'content/pictures.js')); const { streets, decor, load } = await import(path.join(GAME, 'src/engine/progress.js'));
const save = load(null); save.film = 9; save.first = '2026-12-23'; save.open = streets.map((s) => s.id); for (const s of streets) for (const p of sets[s.id]) save.done[p.id] = { h: 0, d: '2026-12-23' };
save.decor = decor.map((d) => d.id).filter((x) => !['fireworks', 'aurora', 'balloon'].includes(x)); for (let i = 0; i < 9; i++) save.seen['pre' + i] = 1; save.seen.end = 1;
const b = await open({ root: path.join(GAME, 'dist'), port: 4391, dbg: 9391 });
try {
  for (const [name, w, h, cam] of [['wide', 1920, 1080, { x: -960, y: -690, w: 1500, h: 860 }], ['tall', 1080, 1920, { x: -215, y: -860, w: 610, h: 1010 }]]) {
    await b.size(w, h, false); await b.go('/robots.txt'); await b.js(`localStorage.setItem('nonoglow', ${JSON.stringify(JSON.stringify(save))});1`); await b.go('/#/town'); await b.wait(1800);
    await b.js(`(()=>{for(const e of document.querySelectorAll('.panel,.top'))e.style.display='none';document.documentElement.style.overflow='hidden';const d=nonoglow.d;d.free({x:0,y:0,w:${w},h:${h}});d.cam(${JSON.stringify(cam)},0.01);d.s.beam=0;d.s.skyl=0;d.s.boats=false;window.dispatchEvent(new Event('resize'));return 1})()`); await b.wait(900);
    console.log(name, await b.js(`JSON.stringify(Object.fromEntries(Object.entries(nonoglow.d.s).filter(([k,v])=>typeof v!=='object')))`));
    await b.shot(path.join(OUT, `town-${name}-lit.png`));
    await b.js(`(()=>{const s=nonoglow.d.s;s.all=0;s.mid=0;s.lh=0;s.lamps=0;s.beam=0;s.tree=0;s.strings=0;s.big=0;s.street=null;s.grid=null;return 1})()`); await b.wait(900); await b.shot(path.join(OUT, `town-${name}-dark.png`));
  }
  if (b.errors.length) console.log(b.errors);
} finally { await b.close(); }
