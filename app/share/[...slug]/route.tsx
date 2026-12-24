/** Share pictures (1200 x 630) for every page: /share/home.png, /share/games/islemend.png, /share/blog/<post>.png … Made once at build time. */
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { CORAL, DOME, INK, LETTERS, STICK, SUN } from "../../../components/brand/Logo";
import { appGroup, getAllApps } from "../../../data/apps";
import { WEB_GAMES } from "../../../data/webgames";
import { ANDROID_LOOK } from "../../../lib/catalog";
import { getNews } from "../../../lib/news";
import { getAllPosts } from "../../../lib/posts";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Card { path: string; title: string; image: string; icon?: boolean; bg?: string }
function cards(): Card[] {
  return [
    { path: "home", title: "Small puzzle games with a story inside", image: "/film/isl-farm.webp", icon: true, bg: "#4fa9c4" },
    { path: "games", title: "All our games, free to play", image: "/games/islemend/wide.webp" },
    { path: "news", title: "New games, updates and events", image: "/film/town-lit.webp" },
    { path: "blog", title: "How to solve the puzzles we love", image: "/film/lake.webp" },
    { path: "puzzle-tools", title: "Free solvers, makers and pages to print", image: "/film/garden.webp" },
    { path: "queens", title: "Queens puzzles, as many as you like", image: "/queens/share.webp", bg: "#11636f", icon: true },
    { path: "queens/solver", title: "Queens solver: the next step, and why", image: "/queens/share.webp", bg: "#4326c9", icon: true },
    { path: "queens/printable", title: "Queens puzzles to print, with answers", image: "/queens/share.webp", bg: "#2c3f8f", icon: true },
    { path: "about", title: "We make puzzles that go somewhere", image: "/film/isl-castle.webp", icon: true },
    { path: "support", title: "How can we help?", image: "/film/isl-fair.webp", icon: true },
    { path: "contact", title: "Write to us, we read every message", image: "/film/boat.webp", icon: true },
    { path: "apps", title: "Android apps that work offline", image: "/mediqora-icon.png", icon: true, bg: "#2c3f8f" },
    ...WEB_GAMES.map((g) => ({ path: `games/${g.id}`, title: g.headline, image: `/games/${g.id}/wide.webp`, bg: g.look.bg })),
    ...getAllApps().map((a) => ({ path: `${appGroup(a) === "games" ? "games" : "apps"}/${a.id}`, title: `${a.shortName}: ${/^[A-Z]([a-z]| )/.test(a.highlight) ? a.highlight[0].toLowerCase() + a.highlight.slice(1) : a.highlight}`, image: a.iconUrl, icon: true, bg: ANDROID_LOOK[a.id] ?? "#2c3f8f" })),
    ...getAllPosts().map((p) => ({ path: `blog/${p.slug}`, title: p.seoTitle ?? p.title, image: p.image })),
    ...getNews().map((n) => ({ path: `news/${n.slug}`, title: n.title, image: n.image })),
  ];
}
export const generateStaticParams = () => cards().map((c) => ({ slug: `${c.path}.png`.split("/") }));

const eye = (x: number) => `<circle cx="${x}" cy="245" r="60" fill="#fff"/><circle cx="${x + 14}" cy="251" r="34" fill="${INK}"/>`;
const LOGO = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="4482" height="718" viewBox="0 -6 4482 718"><path d="${STICK}" fill="${CORAL}"/><path d="${DOME}" fill="${SUN}"/>${eye(88)}${eye(334)}<path transform="translate(650 0)" d="${LETTERS}" fill="#fff"/></svg>`).toString("base64")}`;

export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const name = (await params).slug.join("/").replace(/\.png$/, ""), c = cards().find((x) => x.path === name); if (!c) return new Response("Not found", { status: 404 });
  const file = path.join(process.cwd(), "public", c.image), box = c.icon ? 430 : 760;
  const picture = await sharp(file).resize(c.icon ? { width: box, height: box, fit: "inside" } : { width: box, height: 630, fit: "cover", position: "left" }).png().toBuffer();
  const { width: w = box, height: h = box } = await sharp(picture).metadata();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: c.bg ?? "#4326c9", fontFamily: "Outfit", color: "#fff" }}>
        <div style={{ width: c.icon ? 640 : 520, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 44px 60px 64px" }}>
          <div style={{ display: "flex", fontSize: c.title.length > 55 ? 50 : c.title.length > 38 ? 57 : 68, lineHeight: 1.06, letterSpacing: "-0.035em" }}>{c.title}</div>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={LOGO} width={330} height={53} />
        </div>
        <div style={{ flex: 1, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: c.icon ? 0 : "56px 0 0 56px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={`data:image/png;base64,${picture.toString("base64")}`} width={w} height={h} style={c.icon && !c.image.startsWith("/film") ? { borderRadius: c.image.startsWith("/queens") ? 14 : w * 0.23 } : {}} />
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Outfit", data: fs.readFileSync(path.join(process.cwd(), "assets/Outfit-Black.ttf")), weight: 800 }] },
  );
}
