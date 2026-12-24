import Link from "next/link";
import Film from "../components/film/Film";
import GameCard from "../components/site/GameCard";
import ContactBox from "../components/site/ContactBox";
import Shapes from "../components/site/Shapes";
import StoryCard from "../components/site/StoryCard";
import Reveal from "../components/Reveal";
import { FaqList, JsonLd } from "../components/ui";
import { FILM } from "../data/film";
import { getWebGame, toolUrl } from "../data/webgames";
import { ANDROID_LOOK, gameUrl, getGames } from "../lib/catalog";
import { pageMeta } from "../lib/meta";
import { getNews } from "../lib/news";
import { getAllPosts } from "../lib/posts";
import { QUEENS } from "../lib/queens/pages";
import { newsStory, postStory } from "../lib/stories";
import { HOME_FAQ, HOME_TEXT, HOME_TITLE, SITE_URL, TAGLINE } from "../lib/studio";

export const metadata = pageMeta({ title: HOME_TITLE, description: HOME_TEXT, path: "/", plain: true });

/* The free helpers people search for most; the rest is on /puzzle-tools */
const TOOLS: [game: string, path: string][] = [["nonoglow", "nonogram-solver/"], ["islemend", "photo-puzzle/"], ["nonoglow", "printable-nonograms/"], ["alibilane", "printable-logic-puzzles/"]];

export default function Home() {
  const games = getGames(), browser = games.filter((g) => g.platform === "browser"), android = games.filter((g) => g.platform === "android");
  const plays = FILM.map((s) => { const g = s.game ? getWebGame(s.game) : null; return g && { id: g.id, name: g.name, url: g.url }; });
  const stories = [...getNews().slice(0, 3).map(newsStory), ...getAllPosts().slice(0, 3).map(postStory)];
  const tools = [...QUEENS.slice(0, 2).map((q) => ({ name: q.name, url: q.path as string })), ...TOOLS.flatMap(([id, path]) => { const g = getWebGame(id), t = g?.tools.find((x) => x.path === path); return g && t ? [{ name: t.name, url: toolUrl(g, path) }] : []; })];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", "@id": `${SITE_URL}/#games`, name: "Games by DuoStrick", numberOfItems: games.length, itemListElement: games.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: gameUrl(g.id) })) }} />
      <Film scenes={FILM} plays={plays} tagline={`${TAGLINE}. Free to play, right in your browser.`} />

      <section id="games" className="section after-film">
        <div className="wrap">
          <div className="sec-head"><div><h2 className="display-2">Every game, ready when you are</h2><p className="lead">Press play and it starts, on a phone or a computer. No download, no account.</p></div><Link href="/games" className="btn btn-light">Browse by kind</Link></div>
          <div className="shelf film-shelf">{browser.map((g, i) => <GameCard key={g.id} game={g} big={i < 4} />)}</div>
          <div className="sec-head" style={{ marginTop: "5rem" }}><h2 className="display-2">And these live on your phone</h2></div>
          <div className="shelf pocket-shelf">{android.map((g) => <GameCard key={g.id} game={g} look={ANDROID_LOOK[g.id]} />)}</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><Reveal>
          <div className="tool-band">
            <div><h2 className="display-2">Stuck on a puzzle from the paper?</h2><p>Our games come with free solvers, makers and pages to print. They work for any puzzle, not only ours.</p><Link href="/puzzle-tools" className="btn btn-sun">All puzzle tools</Link></div>
            <ul>{tools.map((t) => <li key={t.name}><a href={t.url}>{t.name}</a></li>)}</ul>
          </div>
        </Reveal></div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="display-2">What&apos;s new</h2><div className="flex flex-wrap gap-3"><Link href="/news" className="btn btn-light">All news</Link><Link href="/blog" className="btn btn-light">All articles</Link></div></div>
          <div className="stories">{stories.map((s) => <StoryCard key={s.href} story={s} />)}</div>
        </div>
      </section>

      <section className="wrap"><Reveal><ContactBox /></Reveal></section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <Shapes />
          <div>
            <h2 className="display-2">Good to know</h2>
            <div className="mt-6"><FaqList items={HOME_FAQ} openFirst /></div>
          </div>
        </div>
      </section>
    </>
  );
}
