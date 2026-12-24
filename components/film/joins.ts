import type { Join } from "../../data/film";
import { ease } from "./duo";
import type { Els, Env } from "./motion";

/**
 * How one scene becomes the next. Nothing ever covers the screen: both places are there at the same time, and the camera travels from one to the other.
 * k runs from 0 (the old scene alone) to 1 (the new one alone). `from` and `to`: how long the journey is, in screens before and after the new scene begins.
 */
export interface Side { box: HTMLElement; els: Els }
type Veils = Record<string, HTMLElement>;
/** `late`: the words wait this much longer */
interface Journey { from: number; to: number; late?: number; go(a: Side, b: Side, k: number, env: Env, v: Veils, t: number): void }

const part = (k: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (k - a) / (b - a))));
/** starts and stops softly, but is still tied to the finger in between */
const glide = (k: number) => k * 0.45 + ease(k) * 0.55;
const show = (e: HTMLElement | undefined, o = 1) => { if (e) { e.style.visibility = o > 0.004 ? "visible" : "hidden"; e.style.opacity = o.toFixed(3); } };
const shift = (e: HTMLElement | undefined, x: number, y: number, rest = "") => { if (e) e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)${rest}`; };

/** Puts back what a journey changed, when it is over. */
export function settle({ box, els }: Side) {
  (box.parentElement as HTMLElement).style.backgroundColor = ""; box.style.transform = box.style.transformOrigin = box.style.clipPath = box.style.zIndex = box.style.opacity = box.style.visibility = box.style.maskImage = ""; box.style.removeProperty("--shade"); for (const n of ["sky", "lowclouds", "beam"]) if (els[n]) els[n].style.visibility = ""; if (els.sky) els.sky.style.opacity = ""; if (els.boat) els.boat.style.translate = ""; 
}

export const JOURNEY: Record<Join, Journey> = {
  /* the same sky goes on: the camera sinks past the clouds, and the next place rises out of them */
  sky: { from: 0.55, to: 0.28, go(a, b, k, { h }, v, t) {
    const e = glide(k), same = !!a.els.word; show(b.els.sky, same ? 0 : k); if (same && k >= 1) show(b.els.sky); shift(b.box, 0, h * 0.95 * (1 - e));
    if (a.els.lowclouds) a.els.lowclouds.style.visibility = "hidden"; show(v.bank, 1 - part(k, 0.9, 1)); shift(v.bank, 0, -h * (0.2 * t + 1.15 * e), ` scale(${(1 + t * 0.12).toFixed(4)})`); show(v.front, 1); shift(v.front, 0, h * (0.7 - 2.3 * k), " scale(-1.5,1.5)");
  } },
  /* further down: the old place goes up out of the picture, the new one lies below the clouds */
  clouds: { from: 0.38, to: 0.32, go(a, b, k, { h }, v, t) {
    const e = glide(k); shift(a.box, 0, -h * e); shift(b.box, 0, h * (1 - e)); if (a.els.lowclouds) a.els.lowclouds.style.visibility = "hidden";
    show(v.bank, 1 - part(k, 0.84, 1)); shift(v.bank, 0, h * (0.05 - 0.16 * t - e), " scale(1.1)"); show(v.front, 1 - part(k, 0.9, 1)); shift(v.front, 0, h * (0.72 - 2.1 * k), " scale(-1.5,1.5)");
  } },
  /* the camera sails on to the right while evening falls, and the next place comes in out of the dark */
  sail: { from: 0.45, to: 0.4, late: 0.1, go(a, b, k, { w }, v) {
    const e = glide(Math.max(0, (k - 0.08) / 0.92)); b.box.style.zIndex = "3"; shift(a.box, -w * e * 0.72, 0); shift(b.box, w * (1 - e), 0); if (a.els.boat) a.els.boat.style.translate = `${(w * e * 0.4).toFixed(1)}px 0`;
    b.box.style.setProperty("--shade", part(k, 0.62, 1).toFixed(3)); show(v.dusk, part(k, 0, 0.55) * 0.74); shift(v.dusk, -w * 0.06 * e, 0); /* its left side is thin air, so the two places melt into each other */ const thin = 46 * (1 - part(k, 0.72, 1)), dark = part(k, 0, 0.32); (a.box.parentElement as HTMLElement).style.backgroundColor = "#191450"; /* night comes from the right: the old place fades into it */ a.box.style.maskImage = `linear-gradient(270deg,rgba(0,0,0,${(1 - part(k, 0, 0.1)).toFixed(3)}),#000 ${(52 * dark).toFixed(2)}%)`; b.box.style.maskImage = k >= 1 ? "" : `linear-gradient(90deg,rgba(0,0,0,${part(k, 0.93, 1).toFixed(3)}),#000 ${thin.toFixed(2)}%)`;
  } },
  /* the beams of the lighthouse go round once, and where they have been it is morning */
  beam: { from: 0.32, to: 0.42, go(a, b, k, { w, h }, v) {
    const lamp = a.els.beam, x = lamp ? lamp.offsetLeft : w * 0.68, y = lamp ? lamp.offsetTop + lamp.offsetHeight / 2 : h * 0.5, e = glide(k), turn = 180 * e, soft = Math.min(16, turn / 2), old = Math.min(26, turn / 2), rest = `rgba(0,0,0,${part(k, 0.62, 0.97).toFixed(3)})`; /* the last of the night melts away */
    /* two halves of a circle that open like fans, each with a soft edge where it began and where the beam is now */
    const fan = k <= 0 ? "linear-gradient(transparent,transparent)" : `repeating-conic-gradient(from ${BEAM_REST + 90}deg at ${x.toFixed(1)}px ${y.toFixed(1)}px,${rest} 0deg,#000 ${old.toFixed(2)}deg,#000 ${(turn - soft).toFixed(2)}deg,${rest} ${(turn + 0.05).toFixed(2)}deg,${rest} 180.05deg)`;
    b.box.style.maskImage = k >= 1 ? "" : fan; if (lamp) lamp.style.visibility = "hidden"; const out = 1 - part(k, 0.72, 0.98);
    for (const [n, s, o] of [["beam1", BEAM_REST, out], ["beam2", BEAM_REST + 180, out * part(k, 0, 0.2)]] as const) { const m = v[n]; if (!m) continue; show(m, o); m.style.left = `${x}px`; m.style.top = `${y}px`; m.style.transform = `rotate(${(s + turn).toFixed(2)}deg)`; }
    show(v.lamp, Math.sin(Math.PI * Math.min(1, k * 1.05)) * 0.95); shift(v.lamp, x, y, ` scale(${(0.5 + e).toFixed(3)})`);
  } },
  /* into the open eye: the next place lies inside the pupil, which grows until it is all there is */
  eye: { from: 0.42, to: 0.26, late: 0.09, go(a, b, k, { w, h }) {
    const eye = a.els.eye, hill = a.els.hill, size = eye ? eye.offsetWidth : 0, cx = eye && hill ? hill.offsetLeft + eye.offsetLeft + size * 0.49 : w / 2, cy = eye && hill ? hill.offsetTop + eye.offsetTop + size * 0.445 : h / 2, e = glide(k);
    const zoom = eye ? 12 ** e : 1, small = eye ? size * 0.142 : 2, end = Math.hypot(w, h) * 0.54, r = small * (end / small) ** e, m = ease(k), hold = (v: number, c: number, full: number) => Math.min(0, Math.max(full - full * zoom, v - c * zoom)), tx = hold(cx + (w / 2 - cx) * m, cx, w), ty = hold(cy + (h / 2 - cy) * m, cy, h);
    a.box.style.transformOrigin = "0 0"; a.box.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${zoom.toFixed(4)})`;
    const px = tx + cx * zoom, py = ty + cy * zoom, near = 1 + 0.4 * (1 - e); b.box.style.transform = `scale(${near.toFixed(4)})`; b.box.style.clipPath = k >= 1 ? "" : `circle(${(r / near).toFixed(1)}px at ${(w / 2 + (px - w / 2) / near).toFixed(1)}px ${(h / 2 + (py - h / 2) / near).toFixed(1)}px)`; show(b.box, part(k, 0.02, 0.16)); if (k >= 1) b.box.style.opacity = "";
  } },
};
/** Where the lighthouse beam points when the journey begins, in degrees; motion.ts brings it there. */
export const BEAM_REST = -118;
