import type { SceneId } from "../../data/film";
import { ease, type Stop } from "./duo";
import { BEAM_REST } from "./joins";

/** What moves in each scene. t runs from 0 (the scene begins) to 1 (the next one begins); w, h: the screen; tall: an upright phone. */
export interface Env { w: number; h: number; tall: boolean }
export type Els = Record<string, HTMLElement>;
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
/** 0 before a, 1 after b, soft in between */
const span = (t: number, a: number, b: number) => ease(clamp((t - a) / (b - a)));
const put = (e: HTMLElement | undefined, x: number, y: number, rest = "") => { if (e) e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)${rest}`; };

/* where every tile of the farm lies before it is mended: right, down (in tiles), turned */
const LOOSE = [[-0.5, -0.45, -14], [0.12, -0.7, 9], [0.62, -0.35, 17], [-0.75, 0.05, 11], [0.1, -0.16, -8], [0.7, 0.12, -13], [-0.5, 0.55, -10], [-0.05, 0.75, 13], [0.55, 0.5, 8]];
const ORDER = [4, 1, 5, 7, 3, 0, 8, 2, 6];

export const HERO_MOVE = (t: number, { h }: Env) => -h * 0.62 * t * t - h * 0.1 * t;
export function moveHero(e: Els, t: number, env: Env) {
  const { h, w } = env;
  const u = Math.min(1, t); put(e.sky, 0, -h * 0.05 * u, ` scale(${1.04 + u * 0.05})`);
  put(e.castle, -w * 0.02 * t, -h * 0.5 * t); put(e.japan, w * 0.02 * t, -h * 0.42 * t);
  put(e.word, 0, HERO_MOVE(t, env)); put(e.fair, w * 0.09 * t, -h * 1.02 * t, ` scale(${1 + t * 0.16})`); put(e.candy, -w * 0.09 * t, -h * 1.2 * t, ` scale(${1 + t * 0.2})`);
  put(e.lowclouds, 0, -h * 0.2 * t, ` scale(${1 + t * 0.12})`);
}

export const MOVE: Record<SceneId, (e: Els, t: number, env: Env) => void> = {
  islemend(e, t, { w, h }) {
    put(e.sky, 0, -h * (0.05 + 0.03 * Math.max(0, t - 0.2)), " scale(1.09)"); /* begins where the sky of the first picture ends */ put(e["far-a"], 0, h * (0.1 - 0.22 * t)); put(e["far-b"], 0, h * (0.1 - 0.2 * t)); put(e.nim, w * (0.02 + 0.05 * t), h * (0.24 - 0.42 * t));
    put(e.lowclouds, 0, h * (0.05 - 0.16 * t), " scale(1.1)"); put(e.farm, 0, h * (0.05 - 0.09 * t));
    if (e.whole) e.whole.style.opacity = t >= 0.66 ? "1" : "0"; /* all tiles lie: the whole island behind them hides the seams */
    ORDER.forEach((i, n) => {
      const el = e["tile" + i]; if (!el) return; const k = span(t, 0.14 + n * 0.042, 0.32 + n * 0.042), [x, y, r] = LOOSE[i], u = 1 - k;
      el.style.transform = `translate3d(${(x * u * 100).toFixed(1)}%,${(y * u * 100).toFixed(1)}%,0) rotate(${(r * u).toFixed(2)}deg)`; el.style.setProperty("--loose", String(1 - span(t, 0.28 + n * 0.042, 0.38 + n * 0.042)));
    });
  },
  mailferry(e, t, { w, h, tall }) {
    put(e.lake, w * 0.02 * (0.5 - t), 0, " scale(1.06)"); const from = tall ? -0.62 : -0.5, to = tall ? 0.02 : 0.14, k = span(t, -0.06, 0.7); put(e.boat, w * (from + (to - from) * k), 0); put(e.pier, w * 0.3 * (1 - span(t, 0.24, 0.54)), 0);
    const f = clamp((t - 0.58) / 0.15), bx = e.boat ? w * to + e.boat.offsetLeft + e.boat.offsetWidth * 0.9 : 0, by = e.boat ? e.boat.offsetTop + e.boat.offsetHeight * 0.2 : 0, px = e.pier ? e.pier.offsetLeft + e.pier.offsetWidth * 0.24 : 0, py = e.pier ? e.pier.offsetTop + e.pier.offsetHeight * 0.2 : 0;
    put(e.letter, bx + (px - bx) * f, by + (py - by) * f - Math.sin(Math.PI * f) * h * 0.2, ` rotate(${(f * 372 - 12).toFixed(1)}deg) scale(${(0.5 + Math.sin(Math.PI * f) * 0.9).toFixed(3)})`); if (e.letter) e.letter.style.opacity = f > 0 && f < 1 ? "1" : "0";
  },
  nonoglow(e, t) {
    for (let i = 0; i < 7; i++) if (e["lit" + i]) e["lit" + i].style.opacity = String(span(t, 0.2 + i * 0.05, 0.31 + i * 0.05));
    if (e.lit7) e.lit7.style.opacity = String(span(t, 0.55, 0.62));
    if (e.beam) { e.beam.style.opacity = String(span(t, 0.58, 0.65)); e.beam.style.transform = `rotate(${(-168 + span(t, 0.58, 0.84) * (BEAM_REST + 168)).toFixed(2)}deg)`; }
  },
  slumbermoss(e, t) {
    put(e.hill, 0, 0); const k = span(t, 0.2, 0.5); if (e.dust) { e.dust.style.setProperty("--gone", `${(k * 128 - 24).toFixed(1)}%`); e.dust.style.visibility = k >= 1 ? "hidden" : ""; }
    if (e.brush) { const s = Math.sin(t * 60); e.brush.style.transform = `translate3d(${(k * 640 - 60).toFixed(1)}%,${(-Math.sin(Math.PI * k) * 150 + s * 22).toFixed(1)}%,0) rotate(${(-8 + s * 9).toFixed(1)}deg)`; e.brush.style.opacity = String(span(t, 0.14, 0.2) * (1 - span(t, 0.46, 0.52))); }
    if (e.eye) { const f = t < 0.53 ? 0 : Math.min(7, Math.floor(((t - 0.53) / 0.14) * 8)), shut = f; e.eye.style.backgroundPosition = `${(shut / 7) * 100}% 0`; }
  },
  pocket(e, t, { h }) {
    put(e.garden, 0, -h * 0.02 * t, " scale(1.05)"); const up = (n: string, a: number, turn: number, drift: number) => { const k = span(t, a, a + 0.3); put(e[n], 0, h * (0.95 * (1 - k) - drift * t), ` rotate(${(turn * k).toFixed(2)}deg)`); };
    up("bunny", -0.04, 0, 0.05); up("arrowello", 0.08, -7, 0.02); up("bambloo", 0.14, 7, 0.03);
  },
  card(e, t) { put(e.card, 0, 0, ` scale(${(1.14 - t * 0.12).toFixed(4)})`); },
};

/** The way of the two shapes through each scene, with t instead of screens. [wide, tall] */
type Way = (Omit<Stop, "p"> & { t: number })[];
export const WAYS: Record<SceneId, [Way, Way]> = {
  islemend: [
    [{ t: 0.16, x: 0.47, y: 0.3, s: 0.15, form: "umbrella" }, { t: 0.42, x: 0.52, y: 0.27, s: 0.15, form: "umbrella" }, { t: 0.62, x: 0.655, y: 0.4, s: 0.13, form: "umbrella" }, { t: 0.76, x: 0.655, y: 0.39, s: 0.13, form: "umbrella" }],
    [{ t: 0.12, x: 0.8, y: 0.56, s: 0.08, form: "umbrella" }, { t: 0.4, x: 0.62, y: 0.53, s: 0.08, form: "umbrella" }, { t: 0.62, x: 0.36, y: 0.53, s: 0.08, form: "umbrella" }, { t: 0.76, x: 0.36, y: 0.52, s: 0.08, form: "umbrella" }],
  ],
  mailferry: [
    [{ t: -0.02, x: 0.6, y: 0.46, s: 0.14, form: "umbrella" }, { t: 0.22, x: 0.62, y: 0.86, s: 0.12, form: "boat", hop: 0.05 }, { t: 0.66, x: 0.8, y: 0.88, s: 0.13, form: "boat" }],
    [{ t: -0.02, x: 0.6, y: 0.5, s: 0.09, form: "umbrella" }, { t: 0.22, x: 0.84, y: 0.9, s: 0.085, form: "boat", hop: 0.04 }, { t: 0.72, x: 0.76, y: 0.9, s: 0.085, form: "boat" }],
  ],
  nonoglow: [
    [{ t: -0.08, x: 0.66, y: 0.87, s: 0.14, form: "boat" }, { t: 0.2, x: 0.2, y: 0.81, s: 0.15, form: "sunset", hop: 0.04 }, { t: 0.8, x: 0.16, y: 0.79, s: 0.15, form: "sunset" }],
    [{ t: -0.06, x: 0.6, y: 0.9, s: 0.085, form: "boat" }, { t: 0.2, x: 0.24, y: 0.88, s: 0.08, form: "sunset", hop: 0.03 }, { t: 0.8, x: 0.2, y: 0.88, s: 0.08, form: "sunset" }],
  ],
  slumbermoss: [
    [{ t: 0.16, x: 0.38, y: 0.79, s: 0.16, form: "mushroom", hop: 0.06 }, { t: 0.55, x: 0.38, y: 0.79, s: 0.16, form: "mushroom" }, { t: 0.63, x: 0.35, y: 0.71, s: 0.17, form: "jump", hop: 0.08 }, { t: 0.72, x: 0.36, y: 0.79, s: 0.16, form: "mushroom" }],
    [{ t: 0.16, x: 0.2, y: 0.86, s: 0.09, form: "mushroom", hop: 0.04 }, { t: 0.55, x: 0.2, y: 0.86, s: 0.09, form: "mushroom" }, { t: 0.63, x: 0.24, y: 0.8, s: 0.09, form: "jump", hop: 0.06 }, { t: 0.72, x: 0.2, y: 0.87, s: 0.09, form: "mushroom" }],
  ],
  pocket: [
    [{ t: -0.08, x: 0.52, y: 0.46, s: 0.07, form: "jump", hop: 0.12 }, { t: 0.06, x: 0.5, y: 0.5, s: 0.09, form: "jump" }, { t: 0.34, x: 0.44, y: 0.84, s: 0.17, form: "d", hop: 0.1 }, { t: 1.4, x: 0.44, y: 0.84, s: 0.17, form: "d" }],
    [{ t: -0.08, x: 0.5, y: 0.5, s: 0.04, form: "jump", hop: 0.1 }, { t: 0.06, x: 0.46, y: 0.52, s: 0.05, form: "jump" }, { t: 0.34, x: 0.13, y: 0.9, s: 0.09, form: "d", hop: 0.06 }, { t: 1.4, x: 0.13, y: 0.9, s: 0.09, form: "d" }],
  ],
  card: [
    [{ t: 0.1, x: 0.84, y: 0.78, s: 0.17, form: "d" }, { t: 0.95, x: 0.84, y: 0.78, s: 0.17, form: "d" }],
    [{ t: 0.1, x: 0.84, y: 0.9, s: 0.09, form: "d" }, { t: 0.95, x: 0.84, y: 0.9, s: 0.09, form: "d" }],
  ],
};
