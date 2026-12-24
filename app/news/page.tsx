import Newsletter from "../../components/site/Newsletter";
import PageHead from "../../components/site/PageHead";
import StoryCard from "../../components/site/StoryCard";
import { JsonLd } from "../../components/ui";
import { getNews } from "../../lib/news";
import { newsStory } from "../../lib/stories";
import { SITE_URL } from "../../lib/studio";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "News: new games, updates and events",
  description: "What is new at DuoStrick: puzzle games that just came out, updates to the ones you play, and events such as the Winter Festival.",
  path: "/news",
});

export default function NewsPage() {
  const [first, ...rest] = getNews().map(newsStory);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "News", item: `${SITE_URL}/news` }] }} />
      <PageHead title="News" art="/film/town-lit.webp" lead="New games, updates and events, newest first." />
      <div className="wrap" style={{ paddingBlock: "3rem 5rem" }}>
        <StoryCard story={first} first />
        <div className={`stories ${rest.length === 4 ? "four" : ""}`}>{rest.map((s) => <StoryCard key={s.href} story={s} />)}</div>
      </div>
      <div className="wrap" style={{ paddingBottom: "6rem" }}><Newsletter /></div>
    </>
  );
}
