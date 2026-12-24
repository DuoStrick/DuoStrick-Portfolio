import BlogFilters from "../../components/BlogFilters";
import PageHead from "../../components/site/PageHead";
import StoryCard from "../../components/site/StoryCard";
import { JsonLd } from "../../components/ui";
import { getAllPosts } from "../../lib/posts";
import { postStory } from "../../lib/stories";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Blog: puzzle strategy and app guides",
  description: "How to solve queens puzzles, arrow puzzles, block puzzles and 2048, plus guides for our Android apps. Written by the people who make them.",
  path: "/blog",
});

const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://duostrick.vercel.app/blog/#blog",
  name: "DuoStrick Blog",
  description:
    "Puzzle strategy guides and app how-tos from DuoStrick.",
  url: "https://duostrick.vercel.app/blog",
  inLanguage: "en-US",
  publisher: { "@id": "https://duostrick.vercel.app/#organization" },
  isPartOf: { "@id": "https://duostrick.vercel.app/#website" },
  blogPost: getAllPosts().map((p) => ({
    "@type": "BlogPosting",
    "@id": `https://duostrick.vercel.app/blog/${p.slug}/#article`,
    headline: p.title,
    url: `https://duostrick.vercel.app/blog/${p.slug}`,
    datePublished: p.date,
    dateModified: p.updated,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://duostrick.vercel.app/blog/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://duostrick.vercel.app",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://duostrick.vercel.app/blog",
    },
  ],
};

export default function BlogPage() {
  const posts = getAllPosts(), first = posts.find((p) => p.featured) ?? posts[0], rest = posts.filter((p) => p !== first);
  return (
    <>
      <JsonLd data={[blogPageSchema, breadcrumbSchema]} />
      <PageHead title="Blog" art="/film/lake.webp" lead="How to solve the puzzles we love, and how to get more out of our apps." />
      <div className="wrap" style={{ paddingBlock: "3rem 6rem" }}>
        {first && <StoryCard story={postStory(first)} first />}
        <BlogFilters stories={rest.map((p) => ({ ...postStory(p), slug: p.slug }))} />
      </div>
    </>
  );
}
