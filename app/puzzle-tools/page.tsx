import PageHead from "../../components/site/PageHead";
import { JsonLd } from "../../components/ui";
import { WEB_GAMES, toolUrl } from "../../data/webgames";
import { QUEENS } from "../../lib/queens/pages";
import { SITE_URL } from "../../lib/studio";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Free puzzle tools: solvers, makers and printables",
  description: "Free queens and nonogram solvers, water sort solver, cryptogram and photo puzzle makers, printable logic puzzles and more. No account, nothing to install.",
  path: "/puzzle-tools",
});

const KINDS = [
  { id: "solve", title: "Solve one you're stuck on", text: "Type in the puzzle and get the answer, or only the next step." },
  { id: "make", title: "Make your own", text: "Turn a picture, a word or a line into a puzzle for someone." },
  { id: "print", title: "Print it", text: "Pages for the train, the classroom or the kitchen table." },
  { id: "play", title: "Just play", text: "Endless rounds, without a story." },
  { id: "learn", title: "Learn how it works", text: "Short guides with pictures and solved examples." },
] as const;

export default function PuzzleToolsPage() {
  const all = [...QUEENS.map((q) => ({ ...q, url: SITE_URL + q.path, game: "Bunny Queens" })), ...WEB_GAMES.flatMap((g) => g.tools.map((t) => ({ ...t, url: toolUrl(g, t.path), game: g.name })))];
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "ItemList", name: "Free puzzle tools by DuoStrick", numberOfItems: all.length, itemListElement: all.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.url })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Puzzle tools", item: `${SITE_URL}/puzzle-tools` }] },
      ]} />
      <PageHead title="Puzzle tools" art="/film/garden.webp" lead="Solvers, makers and pages to print. All free, all in your browser.">
        <nav className="flex flex-wrap gap-2 mt-6" aria-label="Kinds of tools">{KINDS.map((k) => <a key={k.id} href={`#${k.id}`} className="btn btn-light btn-sm">{k.title}</a>)}</nav>
      </PageHead>
      <div className="wrap" style={{ paddingBottom: "6rem" }}>
        {KINDS.map((k) => { const list = all.filter((t) => t.kind === k.id); return list.length > 0 && (
          <section key={k.id} id={k.id} style={{ paddingTop: "3.5rem" }}>
            <h2 className="display-2">{k.title}</h2><p className="lead" style={{ margin: "0.6rem 0 1.6rem" }}>{k.text}</p>
            <ul className="tool-list">{list.map((t) => <li key={t.url}><a href={t.url.replace(SITE_URL, "")}><strong>{t.name}</strong><span>{t.text}</span><small>From {t.game}</small></a></li>)}</ul>
          </section>
        ); })}
      </div>
    </>
  );
}
