import Link from "next/link";
import GameCard from "../../components/site/GameCard";
import PageHead from "../../components/site/PageHead";
import { JsonLd } from "../../components/ui";
import { ANDROID_LOOK, gameUrl, getGames, type GameCardData } from "../../lib/catalog";
import { SITE_URL } from "../../lib/studio";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "All games: free puzzle games for browser and Android",
  description: "Every DuoStrick game on one page: jigsaw, solitaire, nonograms, logic, water sort, cryptograms and more. Free in your browser or on Google Play.",
  path: "/games",
});

/* What you are in the mood for. A new game that isn't listed here still shows up, under the last heading. */
const MOODS: { id: string; title: string; games: string[] }[] = [
  { id: "think", title: "To think it through", games: ["nonoglow", "alibilane", "marginfox"] },
  { id: "calm", title: "To slow down", games: ["islemend", "slumbermoss", "purlpeak"] },
  { id: "quick", title: "For a quick round", games: ["mailferry", "embersneeze", "toyblink", "knotbreeze"] },
];

export default function GamesPage() {
  const all = getGames(), browser = all.filter((g) => g.platform === "browser"), android = all.filter((g) => g.platform === "android");
  const known = new Set(MOODS.flatMap((m) => m.games));
  const groups = [...MOODS.map((m) => ({ ...m, list: m.games.flatMap((id) => browser.find((g) => g.id === id) ?? []) })), { id: "new", title: "Brand new", list: browser.filter((g) => !known.has(g.id)) }].filter((g) => g.list.length);
  const card = (g: GameCardData, i: number, first: boolean) => <GameCard key={g.id} game={g} look={ANDROID_LOOK[g.id]} priority={first && i < 3} />;
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${SITE_URL}/games/#page`, url: `${SITE_URL}/games`, name: "All DuoStrick games", isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@type": "ItemList", numberOfItems: all.length, itemListElement: all.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: gameUrl(g.id) })) } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Games", item: `${SITE_URL}/games` }] },
      ]} />
      <PageHead title="All our games" art="/film/sky.webp" lead={`${browser.length} to play right here in your browser, ${android.length} for your Android phone. All of them are free to start.`}>
        <nav className="flex flex-wrap gap-2 mt-6" aria-label="Kinds of games">
          {groups.map((g) => <a key={g.id} href={`#${g.id}`} className="btn btn-light btn-sm">{g.title}</a>)}<a href="#android" className="btn btn-light btn-sm">On Android</a>
        </nav>
      </PageHead>
      <div className="wrap" style={{ paddingBottom: "6rem" }}>
        {groups.map((g, n) => (
          <section key={g.id} id={g.id} style={{ paddingTop: "3.5rem" }}>
            <h2 className="display-2" style={{ marginBottom: "1.8rem" }}>{g.title}</h2>
            <div className={`shelf ${g.list.length === 4 ? "four" : ""}`}>{g.list.map((x, i) => card(x, i, n === 0))}</div>
          </section>
        ))}
        <section id="android" style={{ paddingTop: "4.5rem" }}>
          <h2 className="display-2" style={{ marginBottom: "1.8rem" }}>On your Android phone</h2>
          <div className="shelf pocket-shelf">{android.map((x, i) => card(x, i, false))}</div>
          <p className="lead" style={{ marginTop: "2.6rem" }}>We also make a few Android apps for videos, PDFs and receipts. <Link href="/apps" style={{ color: "var(--brand)", textDecoration: "underline", textUnderlineOffset: 4 }}>See the apps</Link></p>
        </section>
      </div>
    </>
  );
}
