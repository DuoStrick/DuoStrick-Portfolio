import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { COLOURS } from "../../lib/queens/words";

export type Face = "bunny" | "happy" | "sad" | "queen";
export interface Look { cross?: boolean; soft?: boolean; face?: Face; focus?: boolean; mark?: boolean }
const Queen = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5l4 4L12 4l5 7.5 4-4-1.8 10H4.8zM5 19h14v2H5z" fill="#1b1140" /></svg>;

/** The coloured board. Squares are buttons; a thick line runs wherever the colour changes. */
export default function Grid({ n, colours, look, label, name, onDown, onMove, onUp, onCancel, onKey, won, dim }: { n: number; colours: number[]; look: Look[]; label: string; name: (x: number) => string; onDown?: (x: number, e: PointerEvent) => void; onMove?: (x: number) => void; onUp?: () => void; onCancel?: () => void; onKey?: (x: number, e: KeyboardEvent) => void; won?: boolean; dim?: boolean }) {
  const under = (e: PointerEvent) => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-sq]"); return t && e.currentTarget.contains(t) ? Number(t.dataset.sq) : -1; };
  const keys = (x: number, e: KeyboardEvent<HTMLButtonElement>) => {
    const to = { ArrowUp: x - n, ArrowDown: x + n, ArrowLeft: x % n ? x - 1 : -1, ArrowRight: x % n < n - 1 ? x + 1 : -1 }[e.key];
    if (to !== undefined) { e.preventDefault(); e.currentTarget.parentElement?.querySelector<HTMLElement>(`[data-sq="${to}"]`)?.focus(); } else onKey?.(x, e);
  };
  return (
    <div className={`qgrid ${won ? "won" : ""} ${dim ? "dim" : ""}`} style={{ "--n": n } as CSSProperties} role="group" aria-label={label} data-own=""
      onPointerDown={(e) => { const x = under(e); if (x >= 0 && e.button === 0) onDown?.(x, e); }} onPointerMove={(e) => { if (e.buttons) { const x = under(e); if (x >= 0) onMove?.(x); } }} onPointerUp={onUp} onPointerLeave={onUp} onPointerCancel={onCancel}>
      {colours.map((g, x) => {
        const l = look[x] ?? {}, r = Math.floor(x / n), c = x % n, line = (y: number, inside: boolean) => inside && colours[y] !== g;
        return (
          <button key={x} type="button" data-sq={x} aria-label={name(x)} tabIndex={x === 0 ? 0 : -1} onKeyDown={(e) => keys(x, e)}
            className={`${line(x - 1, c > 0) ? "l" : ""} ${line(x - n, r > 0) ? "t" : ""} ${l.focus ? "focus" : ""} ${l.mark ? "mark" : ""} ${l.face === "sad" ? "bad" : ""}`} style={{ background: g < 0 ? undefined : COLOURS[g][1], "--i": r } as CSSProperties}>
            {l.face === "queen" ? <Queen /> : l.face ? /* a small picture that is already the right size */ <img src={`/queens/${l.face}.webp`} alt="" draggable={false} /> : l.cross ? <i className={l.soft ? "soft" : ""} /> : null}
          </button>
        );
      })}
    </div>
  );
}
