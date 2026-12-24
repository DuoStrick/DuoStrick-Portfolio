/**
 * The sound of the site, made in the browser: no files. Everything is in D major, so notes that the scroll sets off always fit the music.
 *  music: a soft pad and one plucked instrument per scene, on a slow beat
 *  air:   wind, water, breath or leaves, per scene, and a whisper that follows the speed of the scroll
 *  fx:    what happens in the picture (CUES), and a small wooden tap for buttons
 */
import type { Place, Spot } from "./store";

type Voice = "kalimba" | "wood" | "glass" | "felt";
type Air = "wind" | "water" | "breath" | "leaves";
interface Scene { chords: number[][]; voice: Voice; step: number; bar: number; busy: number; air: Partial<Record<Air, number>> }
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

/* [times the note, loudness, seconds until it has faded] of every partial: what makes wood sound like wood */
const BODY: Record<Voice, [number, number, number][]> = {
  kalimba: [[1, 1, 0.5], [2, 0.12, 0.3], [2.99, 0.09, 0.12], [5.8, 0.045, 0.05]],
  wood: [[1, 1, 0.2], [3.93, 0.24, 0.06], [9.2, 0.05, 0.02]],
  glass: [[1, 1, 0.95], [2.003, 0.2, 0.6], [4.1, 0.11, 0.3], [6.9, 0.03, 0.12]],
  felt: [[1, 1, 0.8], [2, 0.38, 0.5], [3, 0.15, 0.32], [4, 0.06, 0.2], [5, 0.02, 0.12]],
};
const SCENES: Record<Place, Scene> = {
  hero: { chords: [[50, 57, 64, 66], [43, 50, 59, 66], [47, 54, 62, 69], [43, 50, 57, 64]], voice: "felt", step: 0.42, bar: 8, busy: 0.42, air: { wind: 0.7 } },
  islemend: { chords: [[50, 57, 62, 66], [45, 52, 61, 64], [47, 54, 62, 66], [43, 50, 59, 66]], voice: "kalimba", step: 0.36, bar: 8, busy: 0.6, air: { wind: 0.55, leaves: 0.25 } },
  mailferry: { chords: [[43, 50, 59, 62], [42, 50, 57, 62], [40, 52, 55, 62], [45, 50, 57, 64]], voice: "felt", step: 0.4, bar: 6, busy: 0.6, air: { water: 1, wind: 0.2 } },
  nonoglow: { chords: [[47, 54, 61, 66], [43, 50, 59, 66], [40, 52, 59, 67], [42, 54, 57, 64]], voice: "glass", step: 0.46, bar: 8, busy: 0.34, air: { water: 0.45, wind: 0.3 } },
  slumbermoss: { chords: [[40, 52, 59, 66], [43, 50, 59, 66], [45, 52, 59, 62], [43, 50, 57, 62]], voice: "kalimba", step: 0.5, bar: 8, busy: 0.3, air: { breath: 1, leaves: 0.2 } },
  pocket: { chords: [[50, 57, 62, 66], [43, 55, 59, 66], [45, 52, 62, 64], [50, 54, 57, 69]], voice: "wood", step: 0.32, bar: 8, busy: 0.62, air: { leaves: 1 } },
  card: { chords: [[50, 57, 62, 66], [43, 50, 59, 66]], voice: "kalimba", step: 0.4, bar: 8, busy: 0.5, air: { wind: 0.5 } },
  rest: { chords: [[50, 57, 64, 66], [43, 50, 59, 66], [47, 54, 62, 69], [45, 52, 59, 64]], voice: "felt", step: 0.5, bar: 8, busy: 0.26, air: {} },
};
/** The tune of DuoStrick: five notes of D major that fit every chord above. 0 is a rest. */
const TUNE = [74, 0, 0, 81, 0, 78, 0, 0, 76, 0, 0, 0, 74, 0, 71, 0, 69, 0, 0, 74, 0, 76, 0, 0, 78, 0, 0, 0, 0, 0, 0, 0];

export class SiteSound {
  private all: GainNode; private mu: GainNode; private fx: GainNode; private room: GainNode; private noise: AudioBuffer; private air: Record<Air, GainNode>; private rush: { g: GainNode; f: BiquadFilterNode };
  private spot: Spot; private now: Scene; private n = 0; private bar = 0; private next = 0; private fresh = true; private last = 0; private moved = 0; private pad: GainNode | null = null; private asleep = false; private going = 0; private timer = 0;

  constructor(private c: AudioContext, spot: Spot) {
    this.spot = spot; this.now = SCENES[spot.place];
    const gain = (v: number, to: AudioNode) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.all = gain(0, c.destination);
    /* a limiter for rare peaks, and a soft ceiling behind it for the first instant that a limiter lets through */
    const top = c.createWaveShaper(); top.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = i / 1024 - 1, a = Math.abs(x); return a <= 0.6 ? x : Math.sign(x) * (0.6 + 0.2 * Math.tanh((a - 0.6) / 0.2)); }); top.connect(this.all);
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2; lim.connect(top);
    const sum = gain(1, lim); this.mu = gain(1, sum); this.fx = gain(1, sum); const nature = gain(1, sum);
    /* the room: three seconds that get darker as they fade, different left and right */
    const len = Math.floor(c.sampleRate * 3), ir = c.createBuffer(2, len, c.sampleRate);
    for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k), pre = Math.floor(c.sampleRate * (0.012 + k * 0.004)); let y = 0; for (let i = pre; i < len; i++) { const x = (i - pre) / c.sampleRate; y += (Math.random() * 2 - 1 - y) * (0.08 + 0.62 * Math.exp(-x * 2.4)); d[i] = y * Math.exp(-x * 2.1) * Math.min(1, x * 90); } d.fill(0, 0, pre); }
    const hall = c.createConvolver(); hall.buffer = ir; hall.connect(gain(0.75, sum)); this.room = gain(1, hall);
    /* pink noise whose end runs into its beginning */
    const size = c.sampleRate * 5, over = Math.floor(c.sampleRate / 2); this.noise = c.createBuffer(2, size, c.sampleRate);
    for (let k = 0; k < 2; k++) { const raw = new Float32Array(size + over), d = this.noise.getChannelData(k); let a = 0, b = 0, e = 0; for (let i = 0; i < raw.length; i++) { const w = Math.random() * 2 - 1; a = 0.99765 * a + w * 0.099; b = 0.963 * b + w * 0.2965; e = 0.57 * e + w * 1.0527; raw[i] = (a + b + e + w * 0.1848) * 0.12; } for (let i = 0; i < size; i++) { const u = i < over ? i / over : 1; d[i] = raw[i] * Math.sqrt(u) + (i < over ? raw[size + i] * Math.sqrt(1 - u) : 0); } }

    const bed = (type: BiquadFilterType, f: number, q: number, level: number, waves: [number, number][], sway: [number, number]) => {
      const s = c.createBufferSource(), fl = c.createBiquadFilter(), v = gain(level, nature), out = gain(0, v); s.buffer = this.noise; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; const swell = gain(1 - waves.reduce((x, w) => x + w[1], 0), out); s.connect(fl).connect(swell); s.start(0, Math.random() * 4);
      const slow = (rate: number, depth: number, to: AudioParam) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = rate; g.gain.value = depth; o.connect(g).connect(to); o.start(); }; waves.forEach(([r, d]) => slow(r, d, swell.gain)); slow(sway[0], sway[1], fl.frequency); return out;
    };
    this.air = { wind: bed("bandpass", 420, 0.9, 0.34, [[0.07, 0.24], [0.19, 0.14]], [0.11, 160]), water: bed("lowpass", 620, 0.4, 0.2, [[0.31, 0.26], [0.47, 0.2]], [0.23, 220]), breath: bed("bandpass", 330, 0.7, 0.42, [[0.17, 0.46]], [0.17, 110]), leaves: bed("bandpass", 3100, 0.5, 0.13, [[0.09, 0.28], [0.27, 0.18]], [0.13, 700]) };
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = gain(0, nature); s.buffer = this.noise; s.loop = true; f.type = "bandpass"; f.Q.value = 0.8; f.frequency.value = 500; s.connect(f).connect(g); s.start(); this.rush = { g, f };

    this.scene(); this.wake(); this.logo(c.currentTime + 0.08);
    /* leaving the page or the tab fades out; coming back fades in where it was */
    document.addEventListener("visibilitychange", () => this.hidden(document.hidden)); addEventListener("pagehide", () => this.hidden(true)); addEventListener("pageshow", () => this.hidden(false));
    document.addEventListener("click", (e) => { if (this.asleep) return; const b = (e.target as Element).closest?.("button, .btn, nav a, .game-card a"); if (!b || b.hasAttribute("data-sound") || b.closest("[data-own]")) return; const t = c.currentTime; if (b.classList.contains("shapes")) { this.hit("wood", 62, t, 0.16); this.hit("kalimba", [74, 78, 81, 76, 83][this.toy++ % 5], t + 0.09, 0.15); } else this.tap(t, b.getAttribute("aria-expanded") === "true"); });
  }
  private toy = 0;

  wake() { this.asleep = false; clearTimeout(this.going); const { c } = this; if (document.hidden) return; void c.resume(); const g = this.all.gain; g.cancelScheduledValues(c.currentTime); g.setTargetAtTime(1, c.currentTime, 0.12); if (!this.timer) { this.next = c.currentTime + 0.5; this.fresh = true; this.timer = window.setInterval(() => this.music(), 90); } }
  sleep() { this.asleep = true; this.fade(); }
  private fade() { const { c } = this, g = this.all.gain; g.cancelScheduledValues(c.currentTime); g.setTargetAtTime(0, c.currentTime, 0.07); clearInterval(this.timer); this.timer = 0; clearTimeout(this.going); this.going = window.setTimeout(() => void c.suspend(), 420); }
  private hidden(gone: boolean) { if (this.asleep) return; if (gone) this.fade(); else this.wake(); }

  /** One plucked note. */
  private hit(voice: Voice, note: number, at: number, v: number, { pan = 0, to = this.fx, wet = 0.4 }: { pan?: number; to?: AudioNode; wet?: number } = {}) {
    const { c } = this, f = hz(note) * (1 + (Math.random() - 0.5) * 0.003), out = c.createStereoPanner(), long = Math.min(1.5, Math.max(0.6, 440 / f + 0.45)); v *= 0.88 + Math.random() * 0.24; out.pan.value = pan; out.connect(to); const send = c.createGain(); send.gain.value = wet; out.connect(send).connect(this.room); let left = BODY[voice].length;
    for (const [x, level, fall] of BODY[voice]) { if (f * x > 9000) { left--; continue; } const o = c.createOscillator(), g = c.createGain(), end = fall * long; o.frequency.value = f * x; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * level, at + (voice === "felt" ? 0.012 : 0.003)); g.gain.setTargetAtTime(0, at + 0.012, end * 0.42); o.connect(g).connect(out); o.start(at); o.stop(at + end * 3.4 + 0.05); o.onended = () => { g.disconnect(); if (!--left) { out.disconnect(); send.disconnect(); } }; }
    if (voice !== "glass") this.puff(voice === "felt" ? 900 : 1900, at, 0.022, v * (voice === "felt" ? 0.16 : 0.34), { to, pan });
  }
  /** A short breath of noise: contact, paper, brush, wind. */
  private puff(f: number, at: number, len: number, v: number, { end = f, q = 0.9, pan = 0, to = this.fx as AudioNode, soft = 0.15, wet = 0 } = {}) {
    const { c } = this, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = this.noise; s.loop = true; fl.type = "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, at); fl.frequency.exponentialRampToValueAtTime(end, at + len); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + len * soft); g.gain.setTargetAtTime(0, at + len * soft, (len * (1 - soft)) / 3.2); p.pan.value = pan; s.connect(fl).connect(g).connect(p).connect(to); if (wet) { const w = c.createGain(); w.gain.value = wet; p.connect(w).connect(this.room); s.onended = () => { p.disconnect(); w.disconnect(); }; } else s.onended = () => p.disconnect(); s.start(at, Math.random() * 4); s.stop(at + len * 1.7 + 0.05);
  }
  /** A long, soft chord that swells and goes: the lighthouse, the waking eye. */
  private swell(notes: number[], at: number, len: number, v: number, dark: number) {
    const { c } = this, f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.setValueAtTime(dark * 0.5, at); f.frequency.linearRampToValueAtTime(dark, at + len * 0.4); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + len * 0.35); g.gain.setTargetAtTime(0, at + len * 0.5, len * 0.16); f.connect(g).connect(this.fx); const w = c.createGain(); w.gain.value = 0.7; g.connect(w).connect(this.room);
    notes.forEach((n, i) => [-5, 5].forEach((d) => { const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz(n); o.detune.value = d + i; const u = c.createGain(); u.gain.value = 0.5 / notes.length; o.connect(u).connect(f); o.start(at); o.stop(at + len * 1.6); })); window.setTimeout(() => { g.disconnect(); w.disconnect(); }, len * 1700 + 900);
  }
  /** What happens on a puzzle board. `k` counts the pieces, so each one sounds a little higher. */
  play(what: "cross" | "piece" | "clash" | "won", k = 0) {
    if (this.asleep) return; const at = this.c.currentTime, up = [62, 66, 69, 71, 74, 76, 78, 81, 83, 86];
    if (what === "cross") this.hit("wood", 71, at, 0.07, { wet: 0.1 }); if (what === "piece") { this.hit("kalimba", up[Math.min(k, 9)], at, 0.2); this.puff(700, at, 0.05, 0.05); }
    if (what === "clash") { this.hit("felt", 57, at, 0.13); this.hit("felt", 56, at + 0.09, 0.1); } if (what === "won") [62, 66, 69, 74, 78, 81, 86].forEach((n, i) => this.hit(i > 4 ? "glass" : "kalimba", n, at + 0.12 + i * 0.09, i > 4 ? 0.08 : 0.19, { pan: i / 6 - 0.5, wet: 0.7 }));
  }
  private tap(at: number, up = false) { this.hit("wood", up ? 78 : 74, at, 0.1, { wet: 0.15 }); if (up) this.hit("wood", 81, at + 0.07, 0.07, { wet: 0.2 }); }
  /** The signature: the stick knocks, the half circle answers, and they are one. */
  private logo(at: number) { this.hit("wood", 62, at, 0.24, { pan: -0.2 }); this.hit("kalimba", 74, at + 0.15, 0.2, { pan: 0.2 }); this.hit("kalimba", 81, at + 0.32, 0.18); this.hit("glass", 86, at + 0.5, 0.06, { wet: 0.9 }); this.hit("felt", 50, at + 0.5, 0.14); }

  /* ── the music ── */
  private music() {
    const { c } = this; if (c.state !== "running") return; if (this.next < c.currentTime - 0.5) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.3) {
      const at = this.next, s = this.now; if (this.fresh) { this.n = 0; this.fresh = false; } const k = this.n % s.bar, chord = s.chords[this.bar % s.chords.length];
      if (k === 0) { this.chord(chord, at, s.bar * s.step); this.hit("felt", chord[0], at, 0.07, { to: this.mu, wet: 0.3 }); }
      /* two rounds of loose notes, then the tune once, so it doesn't tire */
      const round = Math.floor(this.bar / 4) % 3, tune = round === 1 ? TUNE[((this.bar % 4) * 8 + k) % 32] : 0, pan = Math.sin(this.bar * 1.7 + k) * 0.35;
      if (tune) this.hit(s.voice, tune, at + Math.random() * 0.012, 0.085, { to: this.mu, pan: pan * 0.4, wet: 0.6 }); else if (k && round !== 1 && Math.random() < s.busy * (k % 2 ? 0.55 : 1)) this.hit(s.voice, chord[1 + Math.floor(Math.random() * 3)] + (Math.random() < 0.6 ? 12 : 24), at + Math.random() * 0.018, 0.045, { to: this.mu, pan, wet: 0.7 });
      if (this.spot.place === "mailferry" && this.spot.t < 0.68) this.puff(k % 2 ? 210 : 260, at, 0.13, 0.2, { q: 1.6, pan: -0.25 + this.spot.t * 0.5, soft: 0.08 }); // the boat's engine keeps the beat
      if (this.spot.place === "pocket" && Math.random() < 0.13) this.hit("wood", [69, 74, 76, 78, 81][Math.floor(Math.random() * 5)], at + Math.random() * 0.2, 0.04, { pan: Math.random() * 1.4 - 0.7, wet: 0.8 }); // bamboo in the wind
      this.n++; if (this.n % s.bar === 0) this.bar++; this.next += s.step;
    }
  }
  private chord(notes: number[], at: number, len: number) {
    const { c } = this, g = c.createGain(), f = c.createBiquadFilter(); if (this.pad) { this.pad.gain.cancelScheduledValues(at); this.pad.gain.setTargetAtTime(0, at, 0.55); } this.pad = g; f.type = "lowpass"; f.frequency.value = 780; f.Q.value = 0.3; g.gain.setValueAtTime(0, at); g.gain.setTargetAtTime(0.105, at, 0.6); f.connect(g).connect(this.mu); const w = c.createGain(); w.gain.value = 0.6; g.connect(w).connect(this.room);
    notes.forEach((n, i) => [-1, 1].forEach((side) => { const o = c.createOscillator(), p = c.createStereoPanner(), u = c.createGain(); o.type = i ? "sawtooth" : "triangle"; o.frequency.value = hz(n + (i ? 0 : 12)); o.detune.value = side * (4 + i); p.pan.value = side * (0.2 + i * 0.12); u.gain.value = i ? 0.16 : 0.24; o.connect(u).connect(p).connect(f); o.start(at); o.stop(at + len + 3); })); window.setTimeout(() => { g.disconnect(); w.disconnect(); }, (len + 4) * 1000 + 600);
  }

  /* ── the film ── */
  private scene() { const s = this.now, t = this.c.currentTime; for (const k of Object.keys(this.air) as Air[]) this.air[k].gain.setTargetAtTime(s.air[k] ?? 0, t, 0.7); }
  follow(s: Spot) {
    const was = this.spot, { c } = this, t = c.currentTime; this.spot = s; if (this.asleep || c.state !== "running") { if (s.place !== was.place) { this.now = SCENES[s.place]; this.scene(); } return; }
    const order = Object.keys(SCENES), same = s.place === was.place, back = same ? s.t < was.t : s.place !== "rest" && was.t < 0.5 && order.indexOf(s.place) < order.indexOf(was.place);
    if (!same) { this.now = SCENES[s.place]; this.scene(); this.fresh = true; }
    /* the whisper of the scroll */
    const dt = Math.max(0.008, Math.min(0.2, t - this.moved)), speed = same ? Math.min(1, (Math.abs(s.t - was.t) / dt) * 0.8) : 0.5; this.moved = t; this.rush.g.gain.cancelScheduledValues(t); this.rush.g.gain.setTargetAtTime(speed * 0.2, t, 0.08); this.rush.g.gain.setTargetAtTime(0, t + 0.12, 0.22); this.rush.f.frequency.setTargetAtTime(420 + speed * 900, t, 0.1);
    /* what was passed on the way */
    const from = same ? was.t : back ? 1.01 : -0.01; for (const [when, sound, once] of CUES[s.place] ?? []) if (back ? s.t < when && from >= when && !once : s.t >= when && from < when) this.cue((at) => sound(this.kit, at, back ? 0.6 : 1));
    const start = s.place === "hero" ? 0.56 : 0.74; if (!back && s.next && s.t >= start && from < start) this.cue((at) => VEILS[s.next!]?.(this.kit, at, 1));
  }
  /** A sheet of paper slides in and lands. */
  turn() { if (this.asleep || this.c.state !== "running") return; this.cue((at) => { this.puff(900, at, 0.42, 0.34, { end: 2100, soft: 0.45, q: 0.6, wet: 0.25 }); this.hit("wood", 69, at + 0.4, 0.09); this.hit("wood", 74, at + 0.48, 0.07); }); }
  /** Sounds that a fast scroll sets off together line up instead of falling on one heap, and the rest is left out. */
  private cue(f: (at: number) => void) { const t = this.c.currentTime, at = Math.max(t + 0.005, this.last + 0.085); if (at - t > 0.4) return; this.last = at; f(at); }
  private kit = { hit: this.hit.bind(this), puff: this.puff.bind(this), swell: this.swell.bind(this), logo: this.logo.bind(this) };
}

type Kit = { hit: SiteSound["hit"]; puff: SiteSound["puff"]; swell: SiteSound["swell"]; logo: SiteSound["logo"] };
/** One sound: the tools, when, and how loud (softer when the film runs backwards). */
type Cue = (k: Kit, at: number, v: number) => void;

const LAND = [62, 66, 69, 71, 74, 76, 78, 81, 86], LAMPS = [66, 69, 71, 74, 76, 78, 81];
/** [how far into the scene, the sound, true = only on the way down]. The times are those of motion.ts. */
const CUES: Partial<Record<Place, [number, Cue, boolean?][]>> = {
  hero: [[0.22, (k, at, v) => { k.hit("wood", 69, at, 0.13 * v); k.hit("wood", 74, at + 0.1, 0.12 * v); }], [0.52, (k, at, v) => { k.puff(500, at, 0.22, 0.4 * v, { end: 1300, wet: 0.4 }); k.hit("kalimba", 78, at + 0.1, 0.12 * v); }]],
  islemend: [...LAND.map((n, i): [number, Cue] => [0.3 + i * 0.042, (k, at, v) => { k.hit("wood", n - 12, at, 0.17 * v, { pan: ((i * 5) % 9) / 10 - 0.1 }); k.hit("kalimba", n, at + 0.02, 0.15 * v, { pan: 0.25, wet: 0.5 }); }]), [0.72, (k, at) => [74, 78, 81, 86].forEach((n, i) => k.hit("glass", n, at + i * 0.07, 0.07, { wet: 0.9, pan: i * 0.2 - 0.3 })), true]],
  mailferry: [[0.52, (k, at, v) => [0, 0.42].forEach((d) => { k.hit("glass", 78, at + d, 0.12 * v, { pan: 0.45, wet: 0.8 }); k.hit("glass", 85, at + d, 0.045 * v, { pan: 0.45, wet: 0.8 }); }), true], [0.59, (k, at, v) => { for (let i = 0; i < 6; i++) k.puff(1700 + (i % 2) * 700, at + i * 0.065, 0.06, 0.3 * v, { pan: -0.1 + i * 0.09 }); [69, 74, 76, 81].forEach((n, i) => k.hit("felt", n, at + i * 0.1, 0.09 * v, { pan: i * 0.1 })); }], [0.73, (k, at, v) => k.hit("wood", 74, at, 0.13 * v, { pan: 0.4 })]],
  nonoglow: [...LAMPS.map((n, i): [number, Cue] => [0.24 + i * 0.05, (k, at, v) => { k.hit("glass", n, at, 0.095 * v, { pan: i * 0.2 - 0.6, wet: 0.6 }); k.hit("glass", n + 12, at + 0.045, 0.035 * v, { pan: 0.6 - i * 0.2, wet: 1 }); }]), [0.6, (k, at, v) => k.swell([50, 57, 62], at, 2.6, 0.22 * v, 620), true]],
  slumbermoss: [...Array.from({ length: 9 }, (_, i): [number, Cue] => [0.2 + i * 0.033, (k, at, v) => k.puff(i % 2 ? 2100 : 1500, at, 0.2, 0.36 * v, { end: i % 2 ? 1300 : 2400, soft: 0.4, pan: i * 0.14 - 0.4, q: 0.7 })]), [0.53, (k, at) => { k.swell([43, 50, 59, 66], at, 3, 0.36, 760); [71, 74, 78].forEach((n, i) => k.hit("kalimba", n, at + 0.5 + i * 0.2, 0.12, { wet: 0.8 })); }, true], [0.7, (k, at, v) => { k.hit("wood", 71, at, 0.09 * v); k.hit("wood", 74, at + 0.12, 0.09 * v); }]],
  pocket: [...[62, 69, 74].map((n, i): [number, Cue] => [[0.12, 0.22, 0.28][i], (k, at, v) => { k.puff(420, at, 0.09, 0.4 * v, { end: 900, pan: i * 0.3 - 0.3 }); k.hit("wood", n, at + 0.03, 0.2 * v, { pan: i * 0.3 - 0.3 }); k.hit("kalimba", n + 12, at + 0.05, 0.12 * v, { pan: i * 0.3 - 0.3 }); }]), [0.34, (k, at) => k.logo(at + 0.05), true]],
};
/** How the camera gets to the next scene (joins.ts): down through clouds, out into the evening, round with the lighthouse, into the eye. */
const VEILS: Record<string, Cue> = {
  sky: (k, at) => { k.puff(280, at, 1.9, 0.55, { end: 900, soft: 0.5, q: 0.6, wet: 0.35 }); },
  clouds: (k, at) => { k.puff(300, at, 1.6, 0.55, { end: 1100, soft: 0.45, q: 0.6, wet: 0.35 }); },
  sail: (k, at) => [78, 74, 71, 66].forEach((n, i) => k.hit("felt", n, at + i * 0.17, 0.1, { pan: i * 0.2 - 0.3, wet: 0.9 })),
  beam: (k, at) => { k.puff(700, at, 1.3, 0.3, { end: 2600, soft: 0.5, wet: 0.5 }); [74, 78, 81, 86].forEach((n, i) => k.hit("glass", n, at + 0.2 + i * 0.12, 0.06, { wet: 1, pan: i * 0.3 - 0.4 })); },
  eye: (k, at) => { k.puff(900, at, 1.3, 0.45, { end: 220, soft: 0.6, q: 0.8, wet: 0.6 }); k.hit("wood", 57, at, 0.14); k.hit("wood", 62, at + 0.2, 0.14); k.hit("kalimba", 78, at + 0.75, 0.1, { wet: 0.9 }); },
};
