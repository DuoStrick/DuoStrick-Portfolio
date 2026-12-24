/**
 * Studio facts in one place: used by the search data, home page, footer
 * and /llms.txt so every surface (and every AI crawler) reads the same answer.
 */
import type { FaqEntry } from "../components/ui";

export const SITE_URL = "https://duostrick.com";
export const STUDIO_NAME = "DuoStrick";
export const TAGLINE = "Small puzzle games with a story inside";
export const ABOUT =
  "DuoStrick is an independent studio that makes small puzzle games with a story inside. Play them free in your browser or get them on Google Play, next to a few Android apps that keep your files on your phone.";
export const HOME_TITLE = "DuoStrick: free puzzle games with a story";
export const HOME_TEXT = "Free puzzle games with a story inside: jigsaws, solitaire, nonograms, logic and more. Play in your browser with no download, or get them on Google Play.";
/** Visitors write to us here. The address itself is only in components/site/WriteBox.tsx. */
export const CONTACT_URL = `${SITE_URL}/contact`;
export const PLAY_DEV_URL = "https://play.google.com/store/apps/dev?id=8989641209983926608";
export const ITCH_URL = "https://duostrick.itch.io";
export const FOUNDED = "2024";

export const HOME_FAQ: FaqEntry[] = [
  {
    q: "What is DuoStrick?",
    a: "DuoStrick is an independent game studio, founded in 2024. We make puzzle games with a story, such as Islemend, Mailferry and Nonoglow for the browser, and Bunny Queens, Arrowello, Bambloo, ZigSnack, Color Pixel and 2048 Offline for Android.",
  },
  {
    q: "Are the games free?",
    a: "Yes. The browser games are free and need no account. The Android games are free to download. Color Pixel has no ads; the others show ads, and Bunny Queens, Arrowello, ZigSnack and 2048 Offline also offer optional purchases.",
  },
  {
    q: "Do I have to install anything?",
    a: "Not for the browser games. Open one on a phone, tablet or computer and it starts. The Android games come from Google Play.",
  },
  {
    q: "Which games work without a connection?",
    a: "All our Android games and apps can be used offline. The browser games need a connection to open.",
  },
  {
    q: "How do I get help or report a bug?",
    a: "Look at the Support page first. If the answer isn't there, write to us from the Contact page and tell us the game, your device and what happened. We read every message.",
  },
];

/* How the studio builds, shown on /about */
export const PRINCIPLES = [
  { title: "A story, not just levels", body: "Every puzzle you solve moves something on: a boat, a town, a sleeping giant. You play to see what happens next." },
  { title: "Never stuck",              body: "Logic puzzles have one answer you can reason out. When you can't see it, the hint explains the next step." },
  { title: "Easy from the first tap",  body: "You learn a game by playing it. No long tutorial, no account, no wall of settings." },
  { title: "Your files stay yours",    body: "Your videos, music and documents never leave your phone. Docqora doesn't even ask for internet access." },
];
