import type { Metadata } from "next";
import { SITE_URL } from "./studio";

/** Title, description, address and share picture of a page in one go. The picture is made by app/share/[...slug]. */
export function pageMeta({ title, description, path, article, plain }: { title: string; description: string; path: string; /** ISO dates of an article */ article?: { published: string; updated?: string }; /** Don't add "| DuoStrick" */ plain?: boolean }): Metadata {
  const url = SITE_URL + (path === "/" ? "" : path), images = [{ url: `${SITE_URL}/share${path === "/" ? "/home" : path}.png`, width: 1200, height: 630, alt: title }];
  return {
    title: plain || title.length > 48 ? { absolute: title } : title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "DuoStrick", locale: "en_US", images, ...(article ? { type: "article" as const, publishedTime: `${article.published}T00:00:00+00:00`, modifiedTime: `${article.updated ?? article.published}T00:00:00+00:00` } : { type: "website" as const }) },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
  };
}
