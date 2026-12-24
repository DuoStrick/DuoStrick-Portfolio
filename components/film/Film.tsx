"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { FilmScene } from "../../data/film";
import { Icon } from "../ui";
import { poseAt, type Stop } from "./duo";
import { HERO_MOVE, MOVE, WAYS, moveHero, type Env } from "./motion";
import SoundButton from "../sound/SoundButton";
import { tellSound } from "../sound/store";
import Pair from "./Pair";
import { HeroLayers, sceneLayers } from "./scenes";

/** Length of each scene, in screens of scrolling */
const HERO = 1.25, SCENE = 1.45;
export interface ScenePlay { id: string; name: string; url: string }

/**
 * The film: one pinned screen that the page scrolls through. All words and links are normal HTML that is there without
 * JavaScript; without it, or with "reduce motion", the scenes simply stand under each other, finished.
 * Only transform, opacity and visibility change while scrolling, and only for the scene that is on screen.
 */
export default function Film({ scenes, plays, tagline }: { scenes: FilmScene[]; plays: (ScenePlay | null)[]; tagline: string }) {
  const ref = useRef<HTMLElement>(null);
  const total = HERO + scenes.length * SCENE;

  useEffect(() => {
    const root = ref.current; if (!root) return;
    const boxes = [...root.querySelectorAll<HTMLElement>(".sc")];
    const load = (box?: HTMLElement) => { if (!box || box.dataset.loaded) return; box.dataset.loaded = "1";
      box.querySelectorAll<HTMLSourceElement>("[data-srcset]").forEach((e) => { e.srcset = e.dataset.srcset!; }); box.querySelectorAll<HTMLImageElement>("[data-src]").forEach((e) => { e.src = e.dataset.src!; }); box.querySelectorAll<HTMLElement>("[data-bg]").forEach((e) => { e.style.backgroundImage = `url(${e.dataset.bg})`; }); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) load(e.target as HTMLElement); }), { rootMargin: "100% 0px" }), hear = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = boxes.indexOf(e.target as HTMLElement); tellSound({ place: i ? scenes[i - 1].scene : "hero", t: 0.5 }); } }), { threshold: 0.6 }); boxes.forEach((b) => { io.observe(b); hear.observe(b); }); return () => { io.disconnect(); hear.disconnect(); tellSound({ place: "rest", t: 0 }); };
    }

    const els = boxes.map((b) => { const m: Record<string, HTMLElement> = {}; b.querySelectorAll<HTMLElement>("[data-d]").forEach((e) => { m[e.dataset.d!] = e; }); b.querySelectorAll<HTMLElement>("[data-tile]").forEach((e) => { m["tile" + e.dataset.tile] = e; }); return m; });
    const words = boxes.map((b) => b.querySelector<HTMLElement>(".copy")), veils = Object.fromEntries([...root.querySelectorAll<HTMLElement>("[data-veil]")].map((e) => [e.dataset.veil!, e]));
    const duo = root.querySelector<HTMLElement>(".duo")!, stick = duo.querySelector<HTMLElement>('[data-piece="stick"]')!, dome = duo.querySelector<HTMLElement>('[data-piece="dome"]')!, eyes = [stick, dome].map((e) => e.querySelector<HTMLElement>("[data-eye]")!);
    const begin = [0, ...scenes.map((_, i) => HERO + i * SCENE)], long = [HERO, ...scenes.map(() => SCENE)];
    let env: Env = { w: 1, h: 1, tall: false }, top = 0, slot = { x: 0, y: 0, s: 0 }, stops: Stop[] = [], now = -1, shown = -1, frame = 0, last = 0;

    const measure = () => {
      const stage = root.querySelector<HTMLElement>(".stage")!; env = { w: stage.clientWidth, h: stage.clientHeight, tall: stage.clientWidth / stage.clientHeight < 0.8 }; top = root.getBoundingClientRect().top + scrollY;
      const word = els[0].word; word.style.transform = ""; const d = word.querySelector("[data-d]")!.getBoundingClientRect(), st = stage.getBoundingClientRect(); slot = { x: (d.left - st.left + d.width / 2) / env.w, y: (d.top - st.top + d.height / 2) / env.h, s: d.height / env.h };
      const side = env.tall ? 1 : 0; stops = [{ p: 0, ...slot, form: "d" }, { p: 0.12, x: slot.x, y: slot.y + HERO_MOVE(0.12 / HERO, env) / env.h, s: slot.s, form: "d" }, { p: 0.4, x: env.tall ? 0.5 : 0.3, y: 0.34, s: slot.s * 0.95, form: "jump", hop: 0.1 }, { p: 0.72, x: 0.5, y: 0.5, s: Math.max(slot.s, 0.14), form: "umbrella" }, { p: 1.0, x: 0.52, y: 0.42, s: Math.max(slot.s, 0.14), form: "umbrella" }];
      scenes.forEach((s, i) => WAYS[s.scene][side].forEach(({ t, ...w }) => stops.push({ p: begin[i + 1] + t * SCENE, ...w }))); shown = -1;
    };

    const paint = (p: number) => {
      let i = begin.length - 1; while (i > 0 && p < begin[i]) i--; const t = (p - begin[i]) / long[i];
      if (i !== shown) { boxes.forEach((b, k) => b.classList.toggle("on", k === i)); load(boxes[i]); load(boxes[i + 1]); load(boxes[i + 2]); load(boxes[i - 1]); root.dataset.tone = i > 0 && scenes[i - 1].dark ? "dark" : "light"; shown = i; }
      if (i === 0) moveHero(els[0], t, env); else MOVE[scenes[i - 1].scene](els[i], t, env);
      const c = words[i]; if (c) { const end = i === scenes.length, a = i === 0 ? 1 - Math.max(0, (t - 0.1) / 0.2) : Math.min(1, Math.max(0, (t - 0.1) / 0.12), end ? 1 : Math.max(0, (0.9 - t) / 0.08)), v = Math.max(0, Math.min(1, a)); c.style.opacity = v.toFixed(3); c.style.transform = i === 0 ? `translate3d(0,${(HERO_MOVE(t, env) * 0.8).toFixed(1)}px,0)` : `translate3d(0,${((1 - v) * (t < 0.5 ? 26 : -18)).toFixed(1)}px,0)`; c.style.visibility = v < 0.02 ? "hidden" : ""; }
      /* the veil: from -1 (coming) over 0 (covers everything, the scenes change) to 1 (gone) */
      for (const v of Object.values(veils)) v.style.visibility = "hidden";
      for (let k = 1; k < begin.length; k++) {
        const kind = scenes[k - 1].veil, q = (p - begin[k]) / (kind === "clouds" ? 0.42 : 0.26); if (q <= -1 || q >= 1) continue; const v = veils[kind], a = Math.abs(q); v.style.visibility = "visible";
        if (kind === "clouds") v.style.transform = `translate3d(0,${(-q * env.h * 1.7).toFixed(1)}px,0)`;
        else if (kind === "blink") { const s = a < 0.16 ? 0 : (a - 0.16) / 0.84; (v.children[0] as HTMLElement).style.transform = `translate3d(0,${(-s * s * 108).toFixed(2)}%,0)`; (v.children[1] as HTMLElement).style.transform = `translate3d(0,${(s * s * 108).toFixed(2)}%,0)`; }
        else v.style.opacity = Math.min(1, (1 - a) * 1.35).toFixed(3);
      }
      tellSound(p > total + 0.1 ? { place: "rest", t: 0 } : { place: i === 0 ? "hero" : scenes[i - 1].scene, t, next: scenes[i]?.veil });
      const o = poseAt(stops, p), unit = o.s * env.h; duo.style.transform = `translate3d(${(o.x * env.w).toFixed(1)}px,${(o.y * env.h).toFixed(1)}px,0) scale(${(unit / 100).toFixed(4)})`;
      [o.stick, o.dome].forEach(([x, y, turn, size], n) => { (n ? dome : stick).style.transform = `translate3d(${(x * 100).toFixed(2)}px,${(y * 100).toFixed(2)}px,0) rotate(${turn.toFixed(2)}deg) scale(${size.toFixed(3)})`; eyes[n].style.transform = `rotate(${(-turn).toFixed(2)}deg)`; });
    };

    /* the picture follows the scroll with a little softness, and stops working when it has arrived or is off screen */
    const step = (time: number) => {
      const goal = Math.min(total + 0.2, Math.max(0, (scrollY - top) / env.h)), dt = Math.min(50, time - last || 16); last = time; now = now < 0 || Math.abs(goal - now) > 2.4 ? goal : now + (goal - now) * (1 - Math.exp(-dt / 85)); if (Math.abs(goal - now) < 0.0004) now = goal; paint(now); frame = now === goal ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!frame && scrollY < top + (total + 1.1) * env.h) { last = performance.now(); frame = requestAnimationFrame(step); } };
    const resize = () => { const w = env.w, h = env.h; measure(); if (w !== env.w || h !== env.h || now < 0) { now = -1; } wake(); };
    const look = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = duo.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, l = Math.hypot(dx, dy) || 1; duo.style.setProperty("--look-x", `${((dx / l) * 14).toFixed(1)}px`); duo.style.setProperty("--look-y", `${((dy / l) * 14).toFixed(1)}px`); };
    resize(); paint(Math.max(0, (scrollY - top) / env.h)); root.classList.add("live"); const idle = setTimeout(() => boxes.slice(0, 3).forEach(load), 1500);
    addEventListener("scroll", wake, { passive: true }); addEventListener("resize", resize); addEventListener("pointermove", look, { passive: true });
    return () => { tellSound({ place: "rest", t: 0 }); cancelAnimationFrame(frame); clearTimeout(idle); removeEventListener("scroll", wake); removeEventListener("resize", resize); removeEventListener("pointermove", look); };
  }, [scenes, total]);

  return (
    <section ref={ref} className="film" style={{ ["--len" as string]: total + 1 }} aria-label="A walk through our games">
      <div className="stage">
        <div className="sc sc-hero on">
          <HeroLayers />
          <div className="copy">
            <h1 className="sr-only">DuoStrick: small puzzle games with a story inside</h1>
            <p className="hero-line">{tagline}</p>
            <div className="acts">
              <a href="#games" className="btn btn-sun">See all the games</a>
              <SoundButton words />
              <span className="cue"><Icon name="arrow-down" size={18} /> or scroll and come along</span>
            </div>
          </div>
        </div>
        {scenes.map((s, i) => {
          const play = plays[i];
          return (
            <div key={s.scene + (s.game ?? "")} className={`sc sc-${s.scene} ${s.dark ? "is-dark" : ""}`}>
              {sceneLayers(s.scene, s.game ? `/games/${s.game}/wide.webp` : undefined)}
              <div className="copy">
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <div className="acts">
                  {play ? (
                    <>
                      <a href={play.url} className="btn btn-sun">Play {play.name}</a>
                      <Link href={`/games/${play.id}`} className="btn btn-plain">About the game</Link>
                    </>
                  ) : <Link href="/games#android" className="btn btn-sun">See the Android games</Link>}
                </div>
              </div>
            </div>
          );
        })}
        <div className="veils" aria-hidden="true">
          <div data-veil="clouds" className="veil-clouds"><span className="body" /><span className="under" />{[0, 1, 2, 3, 4, 5].map((n) => <span key={n} style={{ ["--n" as string]: n }} />)}</div>
          <div data-veil="dusk" className="veil-dusk" />
          <div data-veil="beam" className="veil-beam" />
          <div data-veil="blink" className="veil-blink"><span /><span /></div>
        </div>
        <div className="duo" aria-hidden="true"><Pair /></div>
      </div>
    </section>
  );
}
