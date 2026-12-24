"use client";
/// <reference types="react/canary" />
import { useEffect, useSyncExternalStore, ViewTransition, type ReactNode } from "react";

/* Only one picture flies: the one whose link was pressed, or, on the way back to a list, the one of the page we leave.
   Without this, every picture that both pages share would hang over the change. */
let chosen = "", listening = false;
const here = new Map<string, number>(), ears = new Set<() => void>();
const choose = (e: MouseEvent) => {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null; if (!a || a.origin !== location.origin || a.target === "_blank") return;
  const next = here.has(a.pathname) && a.pathname !== location.pathname ? a.pathname : location.pathname; if (next !== chosen) { chosen = next; ears.forEach((f) => f()); }
};
const listen = (f: () => void) => { if (!listening) { listening = true; addEventListener("click", choose, true); } ears.add(f); return () => { ears.delete(f); }; };

/** A picture that keeps its identity between two pages. `of` is the address of the page it stands for; use it once per page. */
export default function Flying({ of, children }: { of: string; children: ReactNode }) {
  const mine = useSyncExternalStore(listen, () => chosen === of, () => false);
  useEffect(() => { here.set(of, (here.get(of) ?? 0) + 1); return () => { const n = here.get(of)! - 1; if (n) here.set(of, n); else here.delete(of); }; }, [of]);
  return <ViewTransition name={mine ? `pic${of.replace(/[^a-z0-9]+/gi, "-")}` : undefined} default="none" share={mine ? "pic" : "none"}>{children}</ViewTransition>;
}
