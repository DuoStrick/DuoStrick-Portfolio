"use client";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { amount, answers, apply, make, nextStep, start, type Step } from "../../lib/queens/engine";
import { COLOURS, colourName, why } from "../../lib/queens/words";
import { boardSound } from "../sound/store";
import Grid, { type Look } from "./Grid";

const SIZES = [5, 6, 7, 8, 9, 10], blank = (n: number) => Array<number>(n * n).fill(-1);

/** Paint any board, then get the next step with its reason, or the whole answer. */
export default function Solver({ children }: { children: ReactNode }) {
  const [n, setN] = useState(8), [colours, setColours] = useState(() => blank(8)), [brush, setBrush] = useState(0), [steps, setSteps] = useState<Step[]>([]), [answer, setAnswer] = useState<number[] | null>(null), [said, setSaid] = useState("");
  const down = useRef(false);
  const left = colours.filter((g) => g < 0).length, missing = Array.from({ length: n }, (_, g) => g).filter((g) => !colours.includes(g));
  const st = useMemo(() => { const s = start({ n, colours }); for (const x of steps) apply(s, x); return s; }, [n, colours, steps]);
  const last = steps[steps.length - 1];

  const edit = (c: number[]) => { setColours(c); setSteps([]); setAnswer(null); setSaid(""); };
  const paint = (x: number) => { if (colours[x] !== brush) { boardSound("cross"); edit(colours.map((g, i) => (i === x ? brush : g))); } };
  const size = (k: number) => { setN(k); setBrush((b) => Math.min(b, k - 1)); edit(blank(k)); };
  /** Can this board be solved at all? */
  const check = () => {
    if (left) { setSaid(`${left} ${left === 1 ? "square has" : "squares have"} no colour yet.`); return null; }
    if (missing.length) { setSaid(`A ${n}×${n} board has ${n} colours. ${missing.map(colourName).join(", ")} ${missing.length === 1 ? "is" : "are"} not on it yet.`.replace(/\. (.)/, (_, c: string) => `. ${c.toUpperCase()}`)); return null; }
    const a = answers({ n, colours }, 2);
    if (!a.length) { setSaid("This board has no answer. One square probably has the wrong colour."); return null; }
    if (a.length > 1) setSaid("This board has more than one answer, so a square may have the wrong colour. Here is one of them."); else setSaid("");
    return a;
  };
  const next = () => {
    const a = check(); if (!a) return; setAnswer(null); if (a.length > 1) { setSteps([]); setAnswer(a[0]); return; }
    if (st.placed.length === n) return; const s = nextStep(st); if (s) { setSteps([...steps, s]); boardSound(s.kind === "only" ? "piece" : "cross", st.placed.length); } else { setAnswer(a[0]); setSaid("From here you would have to try things out, so this is the whole answer."); }
  };
  const all = () => { const a = check(); if (a) { setSteps([]); setAnswer(a[0]); boardSound("won"); } };

  const placed = new Set(answer ? answer.map((c, r) => r * n + c) : st.placed), begun = steps.length > 0;
  const look: Look[] = colours.map((_, x) => ({ face: placed.has(x) ? "queen" : undefined, cross: begun && !answer && !st.free[x] && !placed.has(x), focus: !answer && last?.focus.includes(x), mark: !answer && (last?.kind === "only" ? last.place === x : last?.clear.includes(x)) }));
  const text = said || (answer ? "Solved. One queen in every row, column and colour." : last ? `Step ${steps.length}. ${why(last, "queen")}` : left === n * n ? "Pick a colour, then draw over the squares." : left ? `${left} ${left === 1 ? "square" : "squares"} to go.` : "The board is ready.");

  return (
    <div className="qplay">
      <div className="qhead">{children}</div>
      <div className="qboard"><Grid n={n} colours={colours} look={look} label="Your queens board" dim={!answer && Boolean(last)} name={(x) => `Row ${Math.floor(x / n) + 1}, column ${(x % n) + 1}, ${colours[x] < 0 ? "no colour" : colourName(colours[x])}${placed.has(x) ? ", queen" : look[x].cross ? ", cross" : ""}`}
        onDown={(x) => { down.current = true; paint(x); }} onMove={(x) => { if (down.current) paint(x); }} onUp={() => { down.current = false; }} onCancel={() => { down.current = false; }} onKey={(x, e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); paint(x); } }} /></div>
      <div className="qpanel">
        <div className="qmodes" role="group" aria-label="Size of the board"><span>Size:</span>{SIZES.map((k) => <button key={k} type="button" className={k === n ? "on" : ""} aria-pressed={k === n} onClick={() => k !== n && size(k)}>{k}×{k}</button>)}</div>
        <div className="qpaints" role="group" aria-label="Colour to paint with">{COLOURS.slice(0, n).map(([name, c], g) => <button key={name} type="button" className={g === brush ? "on" : ""} aria-pressed={g === brush} aria-label={name} title={name} style={{ background: c }} onClick={() => setBrush(g)} />)}</div>
        <div className="qsay plain"><p role="status">{text}</p></div>
        <div className="qacts">
          <button type="button" className="btn btn-sun" onClick={next}>{begun ? "Next step" : "First step"}</button>
          <button type="button" className="btn btn-light" onClick={all}>Whole answer</button>
          <button type="button" className="btn btn-light" disabled={!begun} onClick={() => { setSteps(steps.slice(0, -1)); setSaid(""); setAnswer(null); }}>Step back</button>
          <button type="button" className="btn btn-light" onClick={() => edit(blank(n))}>Clear</button>
          <button type="button" className="btn btn-light" onClick={() => edit(make(n, 1 + Math.floor(Math.random() * amount(n))).colours)}>Example</button>
        </div>
      </div>
    </div>
  );
}
