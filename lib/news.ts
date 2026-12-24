/** Announcements: one Markdown file per item in content/news. Server only (reads files). */
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface NewsItem {
  slug: string; title: string; description: string; date: string;
  kind: "New game" | "Update" | "Event" | "Studio";
  image: string; imageAlt: string;
  /** Ids of the games it is about; the first one gives the button */
  games: string[];
  content: string;
}
const DIR = path.join(process.cwd(), "content/news");

export function getNews(): NewsItem[] {
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
    return { slug: f.replace(/\.md$/, ""), title: data.title, description: data.description, date: data.date, kind: data.kind, image: data.image, imageAlt: data.imageAlt ?? "", games: data.games ?? [], content } as NewsItem;
  }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
export const getNewsItem = (slug: string) => getNews().find((n) => n.slug === slug) ?? null;
