/** Every game on one shelf, browser and Android, for cards, lists, the sitemap and search data. */
import { appGroup, getAllApps, playStoreLink } from "../data/apps";
import { WEB_GAMES } from "../data/webgames";
import { SITE_URL } from "./studio";
import type { AppEntry } from "./types";

export interface GameCardData {
  id: string; name: string; genre: string; line: string; platform: "browser" | "android";
  /** Where the button goes */
  play: string; image: string; alt: string; video?: string; date: string;
}

/** Android games: background of the card behind the icon */
export const ANDROID_LOOK: Record<string, string> = { "bunny-puzzle": "#11636f", arrowello: "#3f72e8", bambloo: "#5d9a3c", zigsnack: "#1f5a2a", "color-pixel": "#4b3f8f", "2048-offline": "#3a2a5e" };

const TOOL_LOOK = { blue: "#2c3f8f", green: "#1f5c4a", amber: "#7a4b14" };
/** The colour of an app's own pages */
export const appLook = (a: AppEntry) => ANDROID_LOOK[a.id] ?? TOOL_LOOK[a.accent];

export const ANDROID_GAMES = getAllApps().filter((a) => appGroup(a) === "games");
export const TOOL_APPS = getAllApps().filter((a) => appGroup(a) !== "games");

export function getGames(): GameCardData[] {
  return [
    ...WEB_GAMES.map((g) => ({ id: g.id, name: g.name, genre: g.genre, line: g.line, platform: "browser" as const, play: g.url, image: `/games/${g.id}/card.webp`, alt: g.alt, video: g.video ? `/games/${g.id}/play.mp4` : undefined, date: g.released })),
    ...ANDROID_GAMES.map((a) => ({ id: a.id, name: a.shortName, genre: a.genre, line: a.tagline, platform: "android" as const, play: playStoreLink(a, "game_card"), image: a.iconUrl, alt: `${a.shortName} app icon`, date: a.storeUpdated })),
  ];
}
export const gameUrl = (id: string) => `${SITE_URL}/games/${id}`;
