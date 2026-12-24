import { LOOK, TAU, body, curve, rnd } from 'game/creatures.js'; import { canvas, finish } from 'game/relief.js'; import { skyPic, groundPic, LAND } from 'game/scenery.js'; import { eye } from 'game/eye.js'; import { plantPic, brushPic } from 'game/props.js';
const HILL = [[150, 850], [168, 700], [230, 560], [340, 455], [490, 410], [640, 440], [750, 530], [825, 665], [850, 850], [640, 870], [350, 870]];
const look = { day: 'dawn', gloss: 0.5, eye: LOOK.snail.eye, lid: LOOK.snail.lid, blooms: ['#fff4e0', '#ffd9a8', '#ffe27a', '#ffd0dc'], parts: (line) => [{ fill: (g) => { g.beginPath(); line.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); }, R: 300, H: 230, soft: 10 }], skin(g) { g.fillStyle = '#f7bf87'; g.fillRect(0, 0, 1000, 1000); } };
const box = { x: 120, y: 380, w: 760, h: 520 }, px = 2.2; let pics; const hill = () => (pics ??= finish(body('hill', px, look, curve(HILL), box)));
const E = [472, 650, 92]; const out = (w, h, f) => { const c = canvas(Math.round(w), Math.round(h)), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; f(g); return c.toDataURL('image/png'); };
window.layers = {
  sky: (w, h) => out(w, h, (g) => g.drawImage(skyPic(0, w, h), 0, 0, w, h)),
  /* the hill, moss all over, with flowers and the dark hollow the eye sits in */
  hill: () => out(box.w * px, (box.h + 80) * px, (g) => { g.setTransform(px, 0, 0, px, -box.x * px, -(box.y - 80) * px); g.drawImage(hill().moss, box.x, box.y, box.w, box.h); const [x, y, r] = E, q = g.createRadialGradient(x, y, r * 0.9, x, y, r * 1.7); q.addColorStop(0, 'rgba(24,58,44,.62)'); q.addColorStop(1, 'rgba(24,58,44,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * 1.7, 0, TAU); g.fill(); for (const [k, a, b, s] of [['daisy', 292, 560, 120], ['clover', 410, 455, 86], ['daisy', 560, 445, 92], ['clover', 232, 700, 96], ['daisy', 345, 790, 90], ['daisy', 690, 640, 110], ['clover', 640, 520, 90], ['daisy', 720, 780, 100], ['clover', 590, 800, 84]]) g.drawImage(plantPic(k), a - s / 2, b - s * 0.95, s, s); }),
  dust: () => out(box.w * px, (box.h + 80) * px, (g) => { g.setTransform(px, 0, 0, px, -box.x * px, -(box.y - 80) * px); g.drawImage(hill().dust, box.x, box.y, box.w, box.h); }),
  /* frames of the eye from closed to wide open, next to each other */
  eyes: (n, s) => out(n * s, s, (g) => { for (let i = 0; i < n; i++) eye(g, { x: i * s + s / 2, y: s / 2, r: s * 0.4 }, look, { open: i / (n - 1), lookX: 0.25 - 0.5 * Math.max(0, i / (n - 1) - 0.5), lookY: -0.1, pupil: 0.65 - 0.25 * (i / (n - 1)), dust: 0 }); }),
  ground: () => { const l = groundPic(0); return out(2000, 700, (g) => g.drawImage(l, 0, 0, l.width, l.height * 0.7 / 1.5 * (LAND.w / 4000), 0, 60, 2000, 700)); },
  brush: () => out(600, 600, (g) => g.drawImage(brushPic(1, 2), 0, 0, 600, 600)),
};
