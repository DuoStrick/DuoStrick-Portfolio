import type { Story } from "../components/site/StoryCard";
import type { NewsItem } from "./news";
import type { PostMeta } from "./types";

export const newsStory = (n: NewsItem): Story => ({ href: `/news/${n.slug}`, title: n.title, text: n.description, date: n.date, label: n.kind, image: n.image, alt: n.imageAlt });
export const postStory = (p: PostMeta): Story => ({ href: `/blog/${p.slug}`, title: p.title, text: p.description, date: p.date, label: p.category, image: p.image, alt: p.imageAlt });
