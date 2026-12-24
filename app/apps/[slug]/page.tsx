import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppPage from "../../../components/site/AppPage";
import { appPageUrl } from "../../../lib/appSchema";
import { TOOL_APPS } from "../../../lib/catalog";
import { getAllPosts } from "../../../lib/posts";
import { postStory } from "../../../lib/stories";
import { pageMeta } from "../../../lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
/* The Android games moved to /games/<id>; next.config.ts sends their old addresses there */
export const generateStaticParams = () => TOOL_APPS.map((a) => ({ slug: a.id }));
const find = (id: string) => TOOL_APPS.find((a) => a.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = find((await params).slug);
  return app ? pageMeta({ title: app.seoTitle, description: app.seoDescription, path: `/apps/${app.id}` }) : {};
}

export default async function Page({ params }: Props) {
  const app = find((await params).slug); if (!app) notFound();
  return <AppPage app={app} stories={getAllPosts().filter((p) => app.postTags.some((t) => p.tags.includes(t))).slice(0, 3).map(postStory)} />;
}
