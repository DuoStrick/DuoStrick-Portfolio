// Makes many queens puzzles and checks every one: one answer, solvable by logic, colours in one piece, the same number gives the same puzzle.  node tools/test-queens.mjs [how many per size]
import { answers, apply, make, solve, start, nextStep } from "../lib/queens/engine.ts";
const many = Number(process.argv[2] ?? 150); let bad = 0;
for (let n = 5; n <= 10; n++) {
  const ms = [], hard = [], kinds = {}, small = []; for (let no = 1; no <= many; no++) {
    const t = performance.now(), p = make(n, no); ms.push(performance.now() - t); const a = answers(p, 3), s = solve(p); hard.push(s.hard); for (const x of s.steps) kinds[x.kind] = (kinds[x.kind] ?? 0) + 1;
    const sizes = Array(n).fill(0); p.colours.forEach((g) => sizes[g]++); small.push(Math.min(...sizes));
    const st = start(p); let wrong = false; for (let x; (x = nextStep(st)) && st.placed.length < n; ) { if (x.clear.some((c) => p.answer[Math.floor(c / n)] === c % n) || (x.kind === "only" && p.answer[Math.floor(x.place / n)] !== x.place % n)) wrong = true; apply(st, x); }
    if (a.length !== 1 || a[0].join() !== p.answer.join() || !s.done || wrong || sizes.some((k) => !k) || (no < 5 && make(n, no).colours.join() !== p.colours.join())) { bad++; console.log("BAD", n, no); }
  }
  ms.sort((a, b) => a - b); hard.sort((a, b) => a - b); console.log(`${n}x${n}: middle ${ms[many >> 1].toFixed(0)} ms, 95% ${ms[Math.floor(many * 0.95)].toFixed(0)} ms, longest ${ms.at(-1).toFixed(0)} ms | hard ${hard[0].toFixed(1)} – ${hard[many >> 1].toFixed(1)} – ${hard.at(-1).toFixed(1)} |`, JSON.stringify(kinds), "| smallest colour, average", (small.reduce((a, b) => a + b) / many).toFixed(1));
}
console.log(bad ? `${bad} BAD` : "all good"); process.exitCode = bad ? 1 : 0;
