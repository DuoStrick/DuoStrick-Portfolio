/** Is the sound on? Everything on the page asks here. The engine itself (engine.ts) is only loaded when somebody turns the sound on. */
export type Place = "hero" | "islemend" | "mailferry" | "nonoglow" | "slumbermoss" | "pocket" | "card" | "rest";
/** Where the film is: the scene, how far into it (0 to 1) and how the next one begins. */
export interface Spot { place: Place; t: number; next?: string }
interface Engine { play(what: "cross" | "piece" | "clash" | "won", k?: number): void; follow(s: Spot): void; turn(): void; wake(): void; sleep(): void }

let on = false, spot: Spot = { place: "rest", t: 0 }, context: AudioContext | undefined, engine: Engine | undefined, begun = false;
const ears = new Set<() => void>();
const set = (v: boolean) => { on = v; ears.forEach((f) => f()); };

/** The film calls this whenever it moves. */
export function tellSound(s: Spot) { spot = s; if (on) engine?.follow(s); }

/** Something happened on a puzzle board (its squares carry data-own, so they don't also tap). */
export function boardSound(what: "cross" | "piece" | "clash" | "won", k = 0) { if (on) engine?.play(what, k); }

/** Another page has come. */
export function turnSound() { if (on) engine?.turn(); }

/* The browser only lets a tap or a key start sound, so the context is made inside that tap, before anything is loaded. */
function play() {
  const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (!C) return;
  context ??= new C(); void context.resume();
  if (engine) { engine.follow(spot); engine.wake(); return; }
  if (begun) return; begun = true;
  import("./engine").then((m) => { engine = new m.SiteSound(context!, spot); if (!on) engine.sleep(); }, () => { begun = false; set(false); });
}

export function toggleSound() {
  set(!on); try { localStorage.setItem("sound", on ? "on" : "off"); } catch { /* private mode */ }
  if (on) play(); else engine?.sleep();
}

/** Somebody who had the sound on last time gets it back at their first tap or key. */
let remembered = false;
export function listenSound(f: () => void) {
  ears.add(f);
  if (!remembered) {
    remembered = true; let was = false; try { was = localStorage.getItem("sound") === "on"; } catch { /* private mode */ }
    if (was) { const go = (e: Event) => { removeEventListener("click", go, true); removeEventListener("keydown", go, true); if (on || (e.target as Element | null)?.closest?.("[data-sound]")) return; set(true); play(); }; addEventListener("click", go, true); addEventListener("keydown", go, true); }
  }
  return () => { ears.delete(f); };
}
export const soundOn = () => on;
