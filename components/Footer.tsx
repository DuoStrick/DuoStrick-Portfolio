import Link from "next/link";
import { ANDROID_GAMES, TOOL_APPS } from "../lib/catalog";
import { WEB_GAMES } from "../data/webgames";
import { ITCH_URL, PLAY_DEV_URL, TAGLINE } from "../lib/studio";
import { Wordmark } from "./brand/Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Link href="/" aria-label="DuoStrick, home" className="footer-logo"><Wordmark className="w-full h-auto" /></Link>
          <p>{TAGLINE}. Made by an independent studio since 2024.</p>
        </div>
        <div className="footer-cols">
          <nav aria-label="Browser games" className="wide">
            <h2>Play in the browser</h2>
            <ul>{WEB_GAMES.map((g) => <li key={g.id}><Link href={`/games/${g.id}`}>{g.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Android games">
            <h2>Games on Android</h2>
            <ul>{ANDROID_GAMES.map((a) => <li key={a.id}><Link href={`/games/${a.id}`}>{a.shortName}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Android apps">
            <h2>Android apps</h2>
            <ul>{TOOL_APPS.map((a) => <li key={a.id}><Link href={`/apps/${a.id}`}>{a.shortName}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Studio">
            <h2>Studio</h2>
            <ul>
              <li><Link href="/news">News</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/puzzle-tools">Puzzle tools</Link></li>
              <li><Link href="/queens">Queens puzzle</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/support">Support</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} DuoStrick</span>
          <Link href="/contact">Contact</Link>
          <a href={PLAY_DEV_URL} target="_blank" rel="noopener">Google Play</a>
          <a href={ITCH_URL} target="_blank" rel="noopener">itch.io</a>
          <Link href="/privacy-policy">Privacy</Link>
          <a href="/feed.xml">RSS</a>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
