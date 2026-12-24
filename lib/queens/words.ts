import type { Board, Step, Unit } from "./engine";

/** Ten colours that stay apart, also for people who see colours differently: the thick lines between them carry the shape. */
export const COLOURS = [["pink", "#f9a9bd"], ["yellow", "#ffe07a"], ["blue", "#8cc4f7"], ["green", "#a4d977"], ["violet", "#b7a1f3"], ["orange", "#ffb062"], ["teal", "#74d3c0"], ["red", "#ee7b6b"], ["grey", "#c9cdd9"], ["brown", "#cfa883"]] as const;
export const colourName = (g: number) => COLOURS[g][0];

const and = (a: (string | number)[]) => (a.length < 2 ? String(a[0]) : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const the = (unit: Unit, i: number) => (unit === "colour" ? colourName(i) : `${unit} ${i + 1}`);
const Cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Why a step is certain, in plain words. */
export function why(s: Step, piece = "bunny"): string {
  switch (s.kind) {
    case "only": return `${Cap(the(s.unit, s.index))} has only one free square left, so its ${piece} goes there.`;
    case "inline": return `All free squares of ${colourName(s.colour)} are in ${s.unit} ${s.line + 1}. Its ${piece} must be there, so no other colour can use that ${s.unit}.`;
    case "own": return `Every free square of ${s.unit} ${s.line + 1} is ${colourName(s.colour)}. So the ${colourName(s.colour)} ${piece} is in that ${s.unit}, and nowhere else.`;
    case "empties": return `A ${piece} on ${s.clear.length > 1 ? "one of the marked squares" : "the marked square"} would leave ${the(s.unit, s.index)} without a free square. So ${s.clear.length > 1 ? "they all get" : "it gets"} a cross.`;
    case "group": return `${Cap(and(s.colours.map(colourName)))} only fit in ${s.unit}s ${and(s.lines.map((l) => l + 1))}. They need all of them, so no other colour can go there.`;
  }
}
/** What is wrong between two pieces, or an empty text. */
export function clash({ n, colours }: Board, a: number, b: number, many = "bunnies"): string {
  const r = Math.floor(a / n), s = Math.floor(b / n), c = a % n, d = b % n;
  if (r === s) return `Two ${many} in row ${r + 1}.`; if (c === d) return `Two ${many} in column ${c + 1}.`; if (colours[a] === colours[b]) return `Two ${many} on ${colourName(colours[a])}.`; if (Math.abs(r - s) < 2 && Math.abs(c - d) < 2) return `These two ${many} touch.`; return "";
}
