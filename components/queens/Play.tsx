"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { amount, DAILY_SIZE, dayNumber, daily, make, nextStep, reach, start, type Puzzle, type Step } from "../../lib/queens/engine";
import { clash, colourName, why } from "../../lib/queens/words";
import { boardSound } from "../sound/store";
import Grid, { type Look } from "./Grid";

const SIZES = [5, 6, 7, 8, 9, 10], EMPTY = 0, CROSS = 1, BUNNY = 2;
interface Saved { size: number; auto: boolean; solved: number; run: number; runDay: number; boards: Record<string, number[]> }
const FRESH: Saved = { size: 7, auto: true, solved: 0, run: 0, runDay: 0, boards: {} };
const read = (): Saved => { try { return { ...FRESH, ...JSON.parse(localStorage.getItem("queens") ?? "{}") }; } catch { return FRESH; } };
const any = (n: number) => 1 + Math.floor(Math.random() * amount(n));
type Mode = "day" | "endless";
type Tip = { text: string; focus: number[]; mark: number[]; act?: string; go?: () => void };

export default function Play({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(FRESH), [mode, setMode] = useState<Mode>("day"), [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [marks, setMarks] = useState<number[]>([]), [past, setPast] = useState<number[][]>([]), [tip, setTip] = useState<Tip | null>(null), [said, setSaid] = useState("");
  const drag = useRef<{ from: number; to: number; before: number[]; moved: boolean } | null>(null), counted = useRef("");
  const key = puzzle ? `${puzzle.n}-${puzzle.no}` : "";

  const keep = useCallback((f: (s: Saved) => Saved) => setSaved((s) => { const t = f(s); try { localStorage.setItem("queens", JSON.stringify(t)); } catch { /* private mode */ } return t; }), []);
  const open = useCallback((p: Puzzle, m: Mode, s: Saved) => {
    setPuzzle(p); setMode(m); setMarks(s.boards[`${p.n}-${p.no}`] ?? Array(p.n * p.n).fill(EMPTY)); setPast([]); setTip(null); setSaid("");
    history.replaceState(history.state, "", m === "day" ? location.pathname : `?size=${p.n}&no=${p.no}`);
  }, []);
  /* a shared puzzle from the address, or today's; only the browser knows the player's day */
  useEffect(() => {
    const s = read(), q = new URLSearchParams(location.search), n = Number(q.get("size")), no = Number(q.get("no")), t = setTimeout(() => { setSaved(s); if (SIZES.includes(n) && Number.isInteger(no) && no > 0 && no <= amount(n)) open(make(n, no), "endless", s); else open(daily(), "day", s); });
    return () => clearTimeout(t);
  }, [open]);

  const bunnies = useMemo(() => marks.flatMap((m, x) => (m === BUNNY ? [x] : [])), [marks]);
  const ruled = useMemo(() => new Set(puzzle && saved.auto ? bunnies.flatMap((x) => reach(puzzle, x)) : []), [puzzle, saved.auto, bunnies]);
  const wrong = useMemo(() => { const bad = new Set<number>(); let text = ""; if (puzzle) bunnies.forEach((a, i) => bunnies.slice(i + 1).forEach((b) => { const c = clash(puzzle, a, b); if (c) { bad.add(a); bad.add(b); text ||= c; } })); return { bad, text }; }, [puzzle, bunnies]);
  const won = Boolean(puzzle && bunnies.length === puzzle.n && !wrong.bad.size);

  const change = (next: number[], before = marks) => {
    if (!puzzle || next.every((m, i) => m === before[i])) return; const at = next.flatMap((m, x) => (m === BUNNY ? [x] : [])), added = at.find((x) => before[x] !== BUNNY), bad = at.some((a, i) => at.slice(i + 1).some((b) => clash(puzzle, a, b)));
    boardSound(added === undefined ? "cross" : bad ? "clash" : at.length === puzzle.n ? "won" : "piece", at.length - 1);
    setPast((p) => [...p.slice(-199), before]); setMarks(next); setTip(null); setSaid(""); keep((s) => ({ ...s, boards: { ...Object.fromEntries(Object.entries(s.boards).slice(-7)), [key]: next } })); };
  useEffect(() => {
    if (!won || !puzzle || counted.current === key || past.length === 0) return; counted.current = key; const day = dayNumber();
    const t = setTimeout(() => keep((s) => ({ ...s, solved: s.solved + 1, ...(mode === "day" && s.runDay !== day ? { run: s.runDay === day - 1 ? s.run + 1 : 1, runDay: day } : {}) }))); return () => clearTimeout(t);
  }, [won, puzzle, key, mode, keep, past.length]);

  const tap = (x: number, from = marks) => { const now = from[x] === EMPTY && ruled.has(x) ? CROSS : from[x]; change(from.map((m, i) => (i === x ? (now + 1) % 3 : m)), from); };
  const down = (x: number) => { if (won) return; drag.current = { from: x, to: marks[x] === CROSS ? EMPTY : CROSS, before: marks, moved: false }; };
  const move = (x: number) => { const d = drag.current; if (!d || (!d.moved && x === d.from)) return; if (d.before[d.from] === BUNNY) return; d.moved = true; setTip(null); setMarks((m) => m.map((k, i) => ((i === x || i === d.from) && k !== BUNNY ? d.to : k))); };
  const up = () => { const d = drag.current; drag.current = null; if (!d) return; if (d.moved) change(marks, d.before); else tap(d.from); };
  const cancel = () => { const d = drag.current; drag.current = null; if (d?.moved) setMarks(d.before); };

  const hint = () => {
    if (!puzzle || won) return; const right = (x: number) => puzzle.answer[Math.floor(x / puzzle.n)] === x % puzzle.n, set = (list: number[], v: number) => () => change(marks.map((m, i) => (list.includes(i) ? v : m)));
    const off = bunnies.filter((x) => !right(x)), blind = marks.flatMap((m, x) => (m === CROSS && right(x) ? [x] : []));
    if (off.length) return setTip({ text: off.length > 1 ? "These bunnies are not in the right place yet." : "This bunny is not in the right place yet.", focus: off, mark: [], act: "Take away", go: set(off, EMPTY) });
    if (blind.length) return setTip({ text: "A bunny belongs on one of the squares you crossed out.", focus: blind, mark: [], act: "Take the cross away", go: set(blind, EMPTY) });
    const s = start(puzzle, bunnies, marks.flatMap((m, x) => (m === CROSS ? [x] : []))), step: Step | null = nextStep(s); if (!step) { const x = puzzle.answer.map((c, r) => r * puzzle.n + c).find((k) => !bunnies.includes(k))!; return setTip({ text: "A bunny belongs here.", focus: [], mark: [x], act: "Put it there", go: set([x], BUNNY) }); }
    setTip({ text: why(step), focus: step.focus, mark: step.kind === "only" ? [step.place] : step.clear, act: step.kind === "only" ? "Put it there" : "Cross them out", go: () => { change(marks.map((m, i) => (step.kind === "only" && i === step.place ? BUNNY : step.clear.includes(i) ? CROSS : m))); } });
  };
  const fresh = (n = saved.size) => { const s = { ...saved, size: n }; keep((k) => ({ ...k, size: n })); open(make(n, any(n)), "endless", s); };
  const share = async () => { const url = mode === "day" ? `${location.origin}/queens` : location.href, data = { title: "Queens puzzle", text: mode === "day" ? "Today's queens puzzle, with bunnies" : `A ${puzzle?.n}×${puzzle?.n} queens puzzle for you`, url }; try { if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share(data); else { await navigator.clipboard.writeText(url); setSaid("Link copied."); } } catch { /* closed again */ } };

  const n = puzzle?.n ?? DAILY_SIZE, look: Look[] = puzzle ? marks.map((m, x) => ({ face: m === BUNNY ? (won ? "happy" : wrong.bad.has(x) ? "sad" : "bunny") : undefined, cross: !won && (m === CROSS || ruled.has(x)), soft: m !== CROSS, focus: tip?.focus.includes(x), mark: tip?.mark.includes(x) })) : [];
  const name = (x: number) => (puzzle ? `Row ${Math.floor(x / n) + 1}, column ${(x % n) + 1}, ${colourName(puzzle.colours[x])}, ${look[x].face ? "bunny" : look[x].cross ? "cross" : "empty"}` : "Loading");
  const line = won ? (mode === "day" ? `Solved! ${saved.run > 1 ? `That's ${saved.run} days in a row. ` : ""}The next one comes tomorrow.` : "Solved! Every bunny has its place.") : tip?.text ?? (wrong.text || said || `${bunnies.length} of ${n} bunnies placed. Tap once for a cross, twice for a bunny.`);

  return (
    <div className="qplay">
      <div className="qhead">{children}</div>
      <div className="qboard"><Grid n={n} colours={puzzle?.colours ?? Array(n * n).fill(-1)} look={look} label="Queens puzzle board" name={name} won={won} dim={Boolean(tip)} onDown={down} onMove={move} onUp={up} onCancel={cancel} onKey={(x, e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!won && puzzle) tap(x); } }} /></div>
      <div className="qpanel">
        <div className="qmodes last" role="group" aria-label="Which puzzle">
          <button type="button" className={mode === "day" ? "on" : ""} aria-pressed={mode === "day"} onClick={() => open(daily(), "day", saved)}>Today&apos;s</button>
          <span>New:</span>
          {SIZES.map((k) => <button key={k} type="button" className={mode === "endless" && n === k ? "on" : ""} aria-label={`New ${k} by ${k} puzzle`} onClick={() => fresh(k)}>{k}×{k}</button>)}
        </div>
        <div className={`qsay ${won ? "won" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/queens/${won ? "happy" : wrong.text ? "sad" : "bunny"}.webp`} alt="" width={72} height={72} />
          <div><p role="status">{line}</p>{tip?.act && !won && <button type="button" className="btn btn-sun btn-sm" onClick={tip.go}>{tip.act}</button>}</div>
        </div>
        <div className="qacts">
          {won ? <button type="button" className="btn btn-sun" onClick={() => fresh(mode === "day" ? saved.size : n)}>Play another</button> : <button type="button" className="btn btn-sun" onClick={hint}>Hint</button>}
          <button type="button" className="btn btn-light" disabled={!past.length} onClick={() => { const b = past[past.length - 1]; boardSound("cross"); setPast(past.slice(0, -1)); setMarks(b); setTip(null); keep((s) => ({ ...s, boards: { ...s.boards, [key]: b } })); }}>Undo</button>
          <button type="button" className="btn btn-light" onClick={() => change(marks.map(() => EMPTY))}>Start over</button>
          <button type="button" className="btn btn-light" onClick={share}>Share</button>
        </div>
        <label className="qauto"><input type="checkbox" checked={saved.auto} onChange={(e) => keep((s) => ({ ...s, auto: e.target.checked }))} /><span>Cross out squares for me when I place a bunny</span></label>
        {saved.solved > 0 && <p className="qcount">{saved.solved} {saved.solved === 1 ? "puzzle" : "puzzles"} solved on this device.</p>}
      </div>
    </div>
  );
}
