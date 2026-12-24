import type { Metadata } from "next";
import Image from "next/image";
import Flying from "../../../components/site/Flying";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import StoryCard from "../../../components/site/StoryCard";
import { JsonLd } from "../../../components/ui";
import { ANDROID_LOOK, getGames } from "../../../lib/catalog";
import { getNews, getNewsItem } from "../../../lib/news";
import { formatDate } from "../../../lib/postUtils";
import { newsStory } from "../../../lib/stories";
import { SITE_URL } from "../../../lib/studio";
import { pageMeta } from "../../../lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getNews().map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = getNewsItem((await params).slug);
  return n ? pageMeta({ title: n.title, description: n.description, path: `/news/${n.slug}`, article: { published: n.date } }) : {};
}

export default async function NewsItemPage({ params }: Props) {
  const n = getNewsItem((await params).slug); if (!n) notFound();
  const url = `${SITE_URL}/news/${n.slug}`, games = n.games.flatMap((id) => getGames().find((g) => g.id === id) ?? []), more = getNews().filter((x) => x.slug !== n.slug).slice(0, 3), org = { "@id": `${SITE_URL}/#organization` };
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "NewsArticle", headline: n.title, description: n.description, image: [`${SITE_URL}${n.image}`], datePublished: n.date, dateModified: n.date, author: { "@type": "Organization", ...org, name: "DuoStrick", url: SITE_URL }, publisher: org, mainEntityOfPage: url, about: games.map((g) => ({ "@id": `${SITE_URL}/games/${g.id}/#game` })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE_URL], ["News", `${SITE_URL}/news`], [n.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      ]} />
      <article>
        <header className="read-head"><div className="wrap">
          <div className="read"><p className="meta"><Link href="/news">News</Link>, {n.kind}, <time dateTime={n.date}>{formatDate(n.date)}</time></p><h1>{n.title}</h1><p className="lead">{n.description}</p></div>
          <Flying of={`/news/${n.slug}`}><div className="read-pic"><Image src={n.image} alt={n.imageAlt} fill priority sizes="(max-width: 1100px) 100vw, 1024px" /></div></Flying>
        </div></header>
        <div className="wrap" style={{ paddingBottom: "5rem" }}><div className="read">
          <div className="prose" dangerouslySetInnerHTML={{ __html: await marked.parse(n.content) }} />
          {games.length > 0 && <div className="about-games">{games.map((g) => <Link key={g.id} href={`/games/${g.id}`}><span><Image src={g.image} alt="" width={g.platform === "android" ? 52 : 92} height={52} style={{ background: ANDROID_LOOK[g.id] }} />{g.name}</span><span className="btn btn-sun btn-sm">{g.platform === "browser" ? "Play it" : "See the game"}</span></Link>)}</div>}
        </div></div>
      </article>
      <section className="section bg-soft"><div className="wrap"><h2 className="display-2" style={{ marginBottom: "2rem" }}>More news</h2><div className="stories">{more.map((x) => <StoryCard key={x.slug} story={newsStory(x)} />)}</div></div></section>
    </>
  );
}
