// Searches the good queens boards for lib/queens/boards.ts.  node --experimental-strip-types --no-warnings tools/find-queens.mjs [boards per size]
// Three sizes at a time. Run it again after any change to attempt(), then tools/test-queens.mjs.
import fs from "node:fs"; import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { attempt } from "../lib/queens/engine.ts";
if (!isMainThread) { const { n, from, to } = workerData, found = []; for (let s = from; s < to; s++) if (attempt(n, s)) found.push(s); parentPort.postMessage(found); }
else {
  const want = Number(process.argv[2] ?? 400), out = {}, PART = { 5: 400, 6: 400, 7: 400, 8: 1500, 9: 1500, 10: 1500 };
  for (const n of [5, 6, 7, 8, 9, 10]) {
    const t0 = Date.now(), all = new Map(); let next = 0; // whole parts in order, so the result is the same every time
    const ready = () => { const r = []; for (let i = 0; all.has(i); i++) r.push(...all.get(i)); return r; };
    await Promise.all([0, 1, 2].map(async () => { while (ready().length < want) { const i = next++; all.set(i, await new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { n, from: 1 + i * PART[n], to: 1 + (i + 1) * PART[n] } }); w.on("message", ok); w.on("error", no); })); } }));
    const list = ready().slice(0, want); out[n] = list.map((s, i) => (s - (list[i - 1] ?? 0)).toString(36)).join(" ");
    console.log(`${n}x${n}: ${list.length} boards in ${((Date.now() - t0) / 1000).toFixed(0)} s, one of ${Math.round(list.at(-1) / want)} tries is good`);
  }
  fs.writeFileSync(new URL("../lib/queens/boards.ts", import.meta.url), `/** Made by tools/find-queens.mjs: which tries give a good board, per size, each as the distance from the one before (base 36). */\nexport const BOARDS: Record<number, string> = {\n${Object.entries(out).map(([n, s]) => `  ${n}: "${s}",`).join("\n")}\n};\n`);
}
