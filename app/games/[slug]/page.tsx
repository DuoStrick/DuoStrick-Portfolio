import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppPage from "../../../components/site/AppPage";
import WebGamePage from "../../../components/site/WebGamePage";
import { getWebGame } from "../../../data/webgames";
import { ANDROID_GAMES, gameUrl, getGames } from "../../../lib/catalog";
import { getNews } from "../../../lib/news";
import { getAllPosts } from "../../../lib/posts";
import { newsStory, postStory } from "../../../lib/stories";
import { pageMeta } from "../../../lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getGames().map((g) => ({ slug: g.id }));
const android = (id: string) => ANDROID_GAMES.find((a) => a.id === id) ?? null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, g = getWebGame(slug) ?? android(slug);
  return g ? pageMeta({ title: g.seoTitle, description: g.seoDescription, path: `/games/${slug}` }) : {};
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params, web = getWebGame(slug), app = android(slug), tags = web?.tags ?? app?.postTags ?? [];
  const stories = [...getNews().filter((n) => n.games.includes(slug)).map(newsStory), ...getAllPosts().filter((p) => tags.some((t) => p.tags.includes(t))).map(postStory)].slice(0, 3);
  if (web) return <WebGamePage game={web} stories={stories} />;
  if (app) return <AppPage app={app} stories={stories} />;
  notFound();
}
