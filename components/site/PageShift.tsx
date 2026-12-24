"use client";
/// <reference types="react/canary" />
import { usePathname } from "next/navigation";
import { useEffect, useRef, ViewTransition, type ReactNode } from "react";
import { turnSound } from "../sound/store";

/**
 * Going to another page: the new one rises over the old one like a sheet of paper, and a picture that is on both pages
 * flies to its new place (Flying.tsx). The movement itself is CSS: site.css, "from page to page". React starts it only
 * when the next page is ready, so a slow connection never freezes the page. Old browsers simply show the next page.
 */
export default function PageShift({ children }: { children: ReactNode }) {
  const path = usePathname(), was = useRef(path);
  useEffect(() => { if (was.current !== path) { was.current = path; turnSound(); } }, [path]);
  return <ViewTransition key={path} default="none" enter="page-in" exit="page-out"><div className="page">{children}</div></ViewTransition>;
}
