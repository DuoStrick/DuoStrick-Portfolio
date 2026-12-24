"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PLAY_DEV_URL } from "../lib/studio";
import SoundButton from "./sound/SoundButton";
import ThemeToggle from "./ThemeToggle";
import { Wordmark } from "./brand/Logo";

const NAV_LINKS = [
  { label: "Games", href: "/games" },
  { label: "News", href: "/news" },
  { label: "Blog", href: "/blog" },
  { label: "Puzzle tools", href: "/puzzle-tools" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** One solid bar that floats over every picture, so it can always be read. */
export default function Navbar() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // going to another page closes the menu
  const links = NAV_LINKS.map((l) => (
    <Link key={l.href} href={l.href} aria-current={pathname === l.href || pathname.startsWith(`${l.href}/`) ? "page" : undefined} onClick={() => setOpenOn(null)}>{l.label}</Link>
  ));
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenOn(null); };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav-bar">
        <Link href="/" className="nav-logo" aria-label="DuoStrick, home"><Wordmark height={24} /></Link>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <div className="nav-end">
          <SoundButton />
          <span className="nav-theme"><ThemeToggle /></span>
          <a href={PLAY_DEV_URL} target="_blank" rel="noopener" className="btn btn-sun btn-sm nav-play">On Google Play</a>
          <button type="button" className="nav-menu" onClick={() => setOpenOn(open ? null : pathname)} aria-expanded={open} aria-controls="mobile-nav">{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="nav-sheet" aria-label="Main">
          {links}
          <Link href="/support" onClick={() => setOpenOn(null)}>Support</Link>
          <div className="nav-look"><span>Light or dark</span><ThemeToggle /></div>
          <a href={PLAY_DEV_URL} target="_blank" rel="noopener" className="btn btn-sun">On Google Play</a>
        </nav>
      )}
    </header>
  );
}
