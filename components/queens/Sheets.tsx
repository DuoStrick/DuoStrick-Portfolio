"use client";
import { useEffect, useState, type ReactNode } from "react";
import { amount, make, type Puzzle } from "../../lib/queens/engine";
import { COLOURS } from "../../lib/queens/words";

const SIZES = [5, 6, 7, 8, 9, 10], KINDS: Record<number, string> = { 5: "first steps", 6: "easy", 7: "easy to medium", 8: "medium", 9: "hard", 10: "very hard" };
export const perSheet = (n: number) => (n < 8 ? 6 : 4);
const sheets = (n: number) => Math.floor(amount(n) / perSheet(n));

/** One board as a drawing: sharp on paper, and readable without colours because of the thick lines. */
function Board({ p, plain, solved }: { p: Puzzle; plain: boolean; solved: boolean }) {
  const { n, colours } = p, thin: string[] = [], thick: string[] = [`M0 0H${n}V${n}H0Z`];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const g = colours[r * n + c]; if (c) (colours[r * n + c - 1] === g ? thin : thick).push(`M${c} ${r}v1`); if (r) (colours[r * n + c - n] === g ? thin : thick).push(`M${c} ${r}h1`); }
  return (
    <svg viewBox={`-0.06 -0.06 ${n + 0.12} ${n + 0.12}`} role="img" aria-label={`${n} by ${n} queens puzzle${solved ? ", answer" : ""}`}>
      {plain ? <rect width={n} height={n} fill="#fff" /> : colours.map((g, x) => <rect key={x} x={x % n} y={Math.floor(x / n)} width="1.01" height="1.01" fill={COLOURS[g][1]} />)}
      <path d={thin.join("")} stroke="#1b1140" strokeOpacity="0.35" strokeWidth="0.02" fill="none" /><path d={thick.join("")} stroke="#1b1140" strokeWidth="0.085" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {solved && p.answer.map((c, r) => <path key={r} transform={`translate(${c + 0.14} ${r + 0.14}) scale(0.03)`} d="M3 7.500l4 4L12 4l5 7.500 4-4-1.800 10H4.800zM5 19h14v2H5z" fill="#1b1140" />)}
    </svg>
  );
}

/** Sheets of puzzles with answers. A sheet has a number, so a teacher can print the same one again. */
export default function Sheets({ children }: { children: ReactNode }) {
  const [n, setN] = useState(8), [sheet, setSheet] = useState(1), [plain, setPlain] = useState(false), [withAnswers, setWith] = useState(true);
  useEffect(() => { const q = new URLSearchParams(location.search), k = Number(q.get("size")), s = Number(q.get("sheet")); if (!SIZES.includes(k)) return; const t = setTimeout(() => { setN(k); if (Number.isInteger(s) && s > 0 && s <= sheets(k)) setSheet(s); }); return () => clearTimeout(t); }, []);
  const go = (k: number, s: number) => { setN(k); setSheet(s); history.replaceState(history.state, "", `?size=${k}&sheet=${s}`); };
  const per = perSheet(n), list = Array.from({ length: per }, (_, i) => make(n, (sheet - 1) * per + i + 1));
  const page = (solved: boolean) => (
    <section className="qsheet" aria-label={solved ? "Answers" : "Puzzles"}>
      <header><strong>{solved ? `Answers, ${n}×${n}, sheet ${sheet}` : `Queens puzzles, ${n}×${n}, sheet ${sheet}`}</strong>{!solved && <span>Put one queen in every row, every column and every colour. Queens never touch, not even at a corner.</span>}</header>
      <div className={per === 6 ? "six" : ""}>{list.map((p, i) => <figure key={p.no}><Board p={p} plain={plain} solved={solved} /><figcaption>{i + 1}</figcaption></figure>)}</div>
      <footer>duostrick.vercel.app/queens</footer>
    </section>
  );
  return (
    <>
      <div className="qprint-top">
        <div className="qhead">{children}</div>
        <div className="qpanel">
          <div className="qmodes" role="group" aria-label="Size of the puzzles"><span>Size:</span>{SIZES.map((k) => <button key={k} type="button" className={k === n ? "on" : ""} aria-pressed={k === n} onClick={() => go(k, 1)}>{k}×{k}</button>)}</div>
          <p className="qcount" role="status">Sheet {sheet} of {sheets(n).toLocaleString("en-US")}: {per} puzzles, {KINDS[n]}.</p>
          <label className="qauto"><input type="checkbox" checked={withAnswers} onChange={(e) => setWith(e.target.checked)} /><span>Print the answers on a second page</span></label>
          <label className="qauto"><input type="checkbox" checked={plain} onChange={(e) => setPlain(e.target.checked)} /><span>Black and white, to save ink</span></label>
          <div className="qacts"><button type="button" className="btn btn-sun" onClick={() => print()}>Print or save as PDF</button><button type="button" className="btn btn-light" onClick={() => go(n, 1 + (sheet % sheets(n)))}>Next sheet</button>{sheet > 1 && <button type="button" className="btn btn-light" onClick={() => go(n, sheet - 1)}>Sheet before</button>}</div>
        </div>
      </div>
      <div className="qsheets">{page(false)}{withAnswers && page(true)}</div>
    </>
  );
}
