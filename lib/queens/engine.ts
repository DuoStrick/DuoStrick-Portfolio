/**
 * Queens puzzles: make them, solve them, explain them. One piece in every row, column and colour; two may not touch.
 * A board is a flat list with the colour (0 … n-1) of every square. No page code in here, so it runs in the browser, at
 * build time (the printed sheets) and in the tests (tools/test-queens.mjs).
 */
import { BOARDS } from "./boards.ts";

export type Board = { n: number; colours: number[] };
export type Unit = "colour" | "row" | "column";
export type Step =
  | { kind: "only"; unit: Unit; index: number; place: number; clear: number[]; focus: number[] }
  | { kind: "inline"; unit: "row" | "column"; line: number; colour: number; clear: number[]; focus: number[] }
  | { kind: "own"; unit: "row" | "column"; line: number; colour: number; clear: number[]; focus: number[] }
  | { kind: "empties"; unit: Unit; index: number; clear: number[]; focus: number[] }
  | { kind: "group"; unit: "row" | "column"; lines: number[]; colours: number[]; clear: number[]; focus: number[] };

/* ── chance that can be repeated: the same number always gives the same puzzle ── */
export function dice(seed: number) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── answers ── */
/** Up to `limit` answers; an answer is the column of the piece in every row. */
export function answers({ n, colours }: Board, limit = 2, tries = 2e6): number[][] {
  const out: number[][] = [], at: number[] = []; let left = tries;
  const go = (r: number, cols: number, used: number) => {
    if (r === n) { out.push([...at]); return; }
    for (let c = 0; c < n && out.length < limit; c++) { if (--left < 0) return; const g = colours[r * n + c]; if ((cols >> c) & 1 || (used >> g) & 1 || (r && Math.abs(at[r - 1] - c) < 2)) continue; at[r] = c; go(r + 1, cols | (1 << c), used | (1 << g)); at.length = r; }
  };
  go(0, 0, 0); return out;
}

/* ── the way a person solves it ── */
const cellsOf = (n: number, unit: "row" | "column", i: number) => Array.from({ length: n }, (_, k) => (unit === "row" ? i * n + k : k * n + i));
/** Every square that a piece on `x` rules out */
export function reach({ n, colours }: Board, x: number): number[] {
  const r = Math.floor(x / n), c = x % n, out: number[] = [];
  for (let y = 0; y < n * n; y++) { if (y === x) continue; const s = Math.floor(y / n), d = y % n; if (s === r || d === c || colours[y] === colours[x] || (Math.abs(s - r) < 2 && Math.abs(d - c) < 2)) out.push(y); }
  return out;
}
export interface State { board: Board; free: boolean[]; placed: number[] }
export function start(board: Board, placed: number[] = [], crossed: number[] = []): State {
  const s: State = { board, free: Array(board.n * board.n).fill(true), placed: [] }; for (const x of crossed) s.free[x] = false; for (const x of placed) put(s, x); return s;
}
function put(s: State, x: number) { s.placed.push(x); s.free[x] = false; for (const y of reach(s.board, x)) s.free[y] = false; }
export function apply(s: State, step: Step) { for (const x of step.clear) s.free[x] = false; if (step.kind === "only") put(s, step.place); }

/** The easiest next step that is certain, or null when nothing more can be said without trying. */
export function nextStep(s: State): Step | null {
  const { n, colours } = s.board, all = Array.from({ length: n * n }, (_, i) => i), row = (x: number) => Math.floor(x / n), col = (x: number) => x % n, line = (x: number, u: "row" | "column") => (u === "row" ? row(x) : col(x));
  const has = { colour: new Set(s.placed.map((x) => colours[x])), row: new Set(s.placed.map(row)), column: new Set(s.placed.map(col)) }, free = all.filter((x) => s.free[x]), AXES = ["row", "column"] as const;
  const units: { unit: Unit; index: number; cells: number[]; free: number[] }[] = [];
  for (const unit of ["colour", "row", "column"] as const) for (let i = 0; i < n; i++) if (!has[unit].has(i)) { const cells = unit === "colour" ? all.filter((x) => colours[x] === i) : cellsOf(n, unit, i); units.push({ unit, index: i, cells, free: cells.filter((x) => s.free[x]) }); }
  if (units.some((u) => !u.free.length)) return null; // something is wrong on the board

  for (const u of units) if (u.free.length === 1) return { kind: "only", unit: u.unit, index: u.index, place: u.free[0], clear: [], focus: u.cells };
  for (const u of units) if (u.unit === "colour") for (const a of AXES) { const l = line(u.free[0], a); if (u.free.every((x) => line(x, a) === l)) { const clear = free.filter((x) => line(x, a) === l && colours[x] !== u.index); if (clear.length) return { kind: "inline", unit: a, line: l, colour: u.index, clear, focus: u.free }; } }
  for (const u of units) if (u.unit !== "colour") { const g = colours[u.free[0]]; if (u.free.every((x) => colours[x] === g)) { const a = u.unit, clear = free.filter((x) => colours[x] === g && line(x, a) !== u.index); if (clear.length) return { kind: "own", unit: a, line: u.index, colour: g, clear, focus: u.free }; } }
  /* a square that would leave some colour, row or column without any place: smallest groups first, that is where people look */
  for (const u of [...units].sort((a, b) => a.free.length - b.free.length)) { const clear = free.filter((x) => !u.free.includes(x) && (() => { const gone = new Set(reach(s.board, x)); return u.free.every((y) => gone.has(y)); })()); if (clear.length) return { kind: "empties", unit: u.unit, index: u.index, clear, focus: u.free }; }
  /* k colours that only fit in k lines */
  const open = units.filter((u) => u.unit === "colour");
  for (let k = 2; k < Math.min(open.length, 5); k++) for (const a of AXES) {
    const lines = open.map((u) => u.free.reduce((m, x) => m | (1 << line(x, a)), 0)), pick: number[] = []; let found: Step | null = null;
    const bits = (m: number) => { let c = 0; for (; m; m &= m - 1) c++; return c; };
    const go = (i: number, m: number) => { if (found || bits(m) > k) return; if (pick.length === k) { const mine = new Set(pick.map((p) => open[p].index)), clear = free.filter((x) => (m >> line(x, a)) & 1 && !mine.has(colours[x])); if (clear.length) found = { kind: "group", unit: a, lines: Array.from({ length: n }, (_, l) => l).filter((l) => (m >> l) & 1), colours: [...mine], clear, focus: free.filter((x) => mine.has(colours[x])) }; return; } for (let j = i; j < open.length; j++) { pick.push(j); go(j + 1, m | lines[j]); pick.pop(); } };
    go(0, 0); if (found) return found;
  }
  return null;
}
const WEIGHT = { only: 0.2, inline: 1, own: 1.4, empties: 2, group: 4 };
/** Solve it like a person. `hard` adds up what it took. */
export function solve(board: Board): { done: boolean; steps: Step[]; hard: number } {
  const s = start(board), steps: Step[] = []; for (let step; s.placed.length < board.n && (step = nextStep(s)); ) { steps.push(step); apply(s, step); }
  return { done: s.placed.length === board.n, steps, hard: steps.reduce((a, x) => a + WEIGHT[x.kind], 0) };
}

/* ── making one ── */
export interface Puzzle extends Board { answer: number[]; no: number }
const near = (n: number, x: number) => [x >= n ? x - n : -1, x < n * n - n ? x + n : -1, x % n ? x - 1 : -1, x % n < n - 1 ? x + 1 : -1].filter((y) => y >= 0);
/** Is the colour still in one piece without square x? */
function whole(n: number, colours: number[], g: number, without: number) { const mine = colours.flatMap((k, i) => (k === g && i !== without ? [i] : [])); if (!mine.length) return false; const seen = new Set([mine[0]]), todo = [mine[0]]; while (todo.length) for (const y of near(n, todo.pop()!)) if (colours[y] === g && y !== without && !seen.has(y)) { seen.add(y); todo.push(y); } return seen.size === mine.length; }

/** One try at a board. Most fail: more than one answer, needs guessing, or too easy. So the good tries are searched beforehand (tools/find-queens.mjs → boards.ts). */
export function attempt(n: number, seed: number): { colours: number[]; answer: number[]; hard: number } | null {
  const rnd = dice(seed * 31 + n), int = (k: number) => Math.floor(rnd() * k), mix = <T,>(a: T[]) => { for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  {
    const at: number[] = [], place = (r: number): boolean => { if (r === n) return true; for (const c of mix(Array.from({ length: n }, (_, i) => i))) if (!at.includes(c) && (!r || Math.abs(at[r - 1] - c) > 1)) { at.push(c); if (place(r + 1)) return true; at.pop(); } return false; };
    place(0);
    /* the colours grow from the pieces, some fast and some hardly */
    const colours = Array<number>(n * n).fill(-1), pull = at.map(() => 0.08 + rnd() ** 2.2); at.forEach((c, r) => { colours[r * n + c] = r; });
    for (let left = n * n - n; left > 0; ) { const edge: [number, number][] = []; colours.forEach((g, x) => { if (g >= 0) for (const y of near(n, x)) if (colours[y] < 0) edge.push([y, g]); }); let t = rnd() * edge.reduce((a, e) => a + pull[e[1]], 0), e = edge[0]; for (const k of edge) { t -= pull[k[1]]; if (t <= 0) { e = k; break; } } colours[e[0]] = e[1]; left--; }
    /* another answer? Then one of its squares changes colour, until only ours is left */
    let one = false;
    for (let i = 0; i < 60; i++) {
      const other = answers({ n, colours }, 2).find((a) => a.some((c, r) => c !== at[r])); if (!other) { one = true; break; }
      const moves = mix(other.flatMap((c, r) => (c === at[r] ? [] : [r * n + c]))).flatMap((x) => { const g = colours[x], to = mix([...new Set(near(n, x).map((y) => colours[y]).filter((k) => k !== g))]); return to.length && whole(n, colours, g, x) ? [[x, to[0]]] : []; });
      if (!moves.length) break; colours[moves[0][0]] = moves[0][1];
    }
    if (!one) return null; const s = solve({ n, colours }); const alone = Array.from({ length: n }, (_, g) => colours.filter((k) => k === g).length).filter((k) => k === 1).length;
    if (!s.done || alone > (n < 8 ? 1 : 0) || (n > 5 && s.hard < n * (n < 8 ? 0.7 : 1))) return null; // no gifts on the big ones
    /* the colour numbers in random order, so a colour says nothing about its row */
    const name = mix(Array.from({ length: n }, (_, i) => i)); return { colours: colours.map((g) => name[g]), answer: at, hard: s.hard };
  }
}
const lists: Record<number, number[]> = {};
const seeds = (n: number) => (lists[n] ??= BOARDS[n].split(" ").reduce<number[]>((a, d) => [...a, (a[a.length - 1] ?? 0) + parseInt(d, 36)], []));
/** How many different puzzles of a size there are: every board found, turned and mirrored in 8 ways. */
export const amount = (n: number) => seeds(n).length * 8;
/** Puzzle number `no` (from 1) of a size: always the same one. It has one answer, and logic alone gets there. */
export function make(n: number, no: number): Puzzle {
  const list = seeds(n), i = (no - 1) % (list.length * 8), way = Math.floor(i / list.length), p = attempt(n, list[i % list.length])!;
  const to = (r: number, c: number): [number, number] => { if (way & 1) c = n - 1 - c; if (way & 2) r = n - 1 - r; return way & 4 ? [c, r] : [r, c]; };
  const colours = Array<number>(n * n), answer = Array<number>(n); p.colours.forEach((g, x) => { const [r, c] = to(Math.floor(x / n), x % n); colours[r * n + c] = g; }); p.answer.forEach((c, r) => { const [s, d] = to(r, c); answer[s] = d; });
  return { n, colours, answer, no };
}
/** Days since 1 January 2026, in the player's own time: the number of today's puzzle. */
export const dayNumber = (d = new Date()) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) + 1;
export const DAILY_SIZE = 8;
/** Every day jumps to a far-away number, so neighbouring days never look alike. */
export const daily = (d = new Date()) => make(DAILY_SIZE, ((dayNumber(d) * 1237) % amount(DAILY_SIZE)) + 1);
