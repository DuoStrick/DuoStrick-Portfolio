import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Flying from "../../../components/site/Flying";
import { marked } from "marked";
import { getAllSlugs, getPostBySlug, getRelatedPosts, extractHeadings } from "../../../lib/posts";
import { appHref, getAppById, getAppForPostTags, playStoreLink } from "../../../data/apps";
import { formatDate } from "../../../lib/postUtils";
import StoryCard from "../../../components/site/StoryCard";
import { postStory } from "../../../lib/stories";
import { pageMeta } from "../../../lib/meta";
import { Icon, JsonLd, TextLink } from "../../../components/ui";

/* ── Custom heading renderer (adds id anchors) ─── */
const renderer = new marked.Renderer();
renderer.heading = function ({ text, depth }: { text: string; depth: number }) {
  const clean = text.replace(/<[^>]*>/g, "");
  const id = clean
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `<h${depth} id="${id}">${text}</h${depth}>\n`;
};
marked.setOptions({ renderer });

/** Count plain-text words in markdown (strips frontmatter & markdown syntax) */
function countWords(markdown: string): number {
  return markdown
    .replace(/```[\s\S]*?```/g, "")   // code blocks
    .replace(/`[^`]+`/g, "")          // inline code
    .replace(/!\[.*?\]\(.*?\)/g, "")  // images
    .replace(/\[.*?\]\(.*?\)/g, "$1") // links → keep text
    .replace(/[#*_~>|]/g, "")         // markdown symbols
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export async function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  return post ? pageMeta({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, article: { published: post.date, updated: post.updated } }) : {};
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug }  = await params;
  const post      = getPostBySlug(slug);
  if (!post) notFound();

  const htmlContent  = await marked.parse(post.content);
  const headings     = extractHeadings(post.content);
  const related      = getRelatedPosts(post);
  const dateStr      = formatDate(post.date);
  const postUrl      = `https://duostrick.vercel.app/blog/${post.slug}`;
  const hasRealImage = post.image && post.image !== "/og-image.png";
  const wordCount    = countWords(post.content);
  /* Schema images: the generated 1200x630 card first, then the in-article banner.
     Both are plain URLs so no dimensions are asserted for the banner, whose size varies. */
  const ogImageUrl   = `https://duostrick.vercel.app/share/blog/${post.slug}.png`;
  const schemaImages = hasRealImage
    ? [ogImageUrl, `https://duostrick.vercel.app${post.image}`]
    : [ogImageUrl];

  /* ── Pick the app CTA from the post's tags; falls back to 2048 ── */
  const ctaApp = getAppForPostTags(post.tags) ?? getAppById("2048-offline")!;
  const ctaAppHref = appHref(ctaApp);
  const ctaPlayHref = playStoreLink(ctaApp, "blog", post.slug);

  /* ── Structured data ─────────────────────────────────────── */
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}/#article`,
    headline: post.title,
    description: post.description,
    image: schemaImages,
    datePublished: post.date,
    dateModified: post.updated,
    articleSection: post.category,
    wordCount,
    inLanguage: "en-US",
    timeRequired: `PT${post.readTime}M`,
    keywords: post.tags.join(", "),
    ...(post.summary.length > 0 && { abstract: post.summary.join(" ") }),
    author: {
      "@type": "Organization",
      "@id": "https://duostrick.vercel.app/#organization",
      name: "DuoStrick",
      url: "https://duostrick.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://duostrick.vercel.app/#organization",
      name: "DuoStrick",
      url: "https://duostrick.vercel.app",
      logo: {
        "@type": "ImageObject",
        url: "https://duostrick.vercel.app/duostrick-logo.png",
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    isPartOf: {
      "@type": "Blog",
      "@id": "https://duostrick.vercel.app/blog/#blog",
      name: "DuoStrick Blog",
      url: "https://duostrick.vercel.app/blog",
    },
    about: { "@id": `https://duostrick.vercel.app/#app-${ctaApp.id}` },
    mentions: { "@id": `https://duostrick.vercel.app/#app-${ctaApp.id}` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${postUrl}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",  item: "https://duostrick.vercel.app" },
      { "@type": "ListItem", position: 2, name: "Blog",  item: "https://duostrick.vercel.app/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  };

  const takeaways = post.summary.length > 0 ? post.summary : [post.description];

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <article>
        <header className="read-head">
          <div className="wrap">
            <div className="read">
              <p className="meta"><Link href="/blog">Blog</Link>, {post.category}, <time dateTime={post.date}>{dateStr}</time>{post.updated !== post.date && <>, updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}</p>
              <h1>{post.title.split(/(\w+-\w+)/).map((w, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{w}</span> : w))}</h1>
              <p className="lead">{post.description}</p>
            </div>
            {hasRealImage && <Flying of={`/blog/${post.slug}`}><div className="read-pic banner"><Image src={post.image} alt={post.imageAlt || post.title} fill priority sizes="(max-width: 1100px) 100vw, 1024px" /></div></Flying>}
          </div>
        </header>

        {/* ── Body + sidebar ─── */}
        <div className="wrap pt-12 pb-20 flex gap-14 items-start">
          <div className="flex-1 min-w-0">
            {/* Key takeaways — the short answer first, for readers and answer engines */}
            <section className="answer-box mb-10" aria-label="Key takeaways" style={{ maxWidth: "70ch" }}>
              <h2 style={{ fontSize: "1.35rem", marginBottom: "0.8rem" }}>In short</h2>
              <ul className="flex flex-col gap-2.5">
                {takeaways.map((t) => (
                  <li key={t} className="flex gap-3 items-start body">
                    <span className="mt-[5px] shrink-0" style={{ color: "var(--brand)" }}><Icon name="check" size={16} /></span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="prose" dangerouslySetInnerHTML={{ __html: htmlContent }} />

            {/* In-article CTA — matched to this post's app */}
            <div className="card my-12 p-6 md:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ background: "var(--bg-tint)", maxWidth: "70ch" }}>
              <Image src={ctaApp.iconUrl} alt={`${ctaApp.title} icon`} width={64} height={64} className="rounded-[16px] shrink-0" />
              <div className="flex-1">
                <p style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{`Get ${ctaApp.title}`}</p>
                <p className="small body mt-1">{ctaApp.tagline}</p>
                <div className="mt-2"><TextLink href={ctaAppHref} brand>{`All ${ctaApp.shortName} features`}</TextLink></div>
              </div>
              <a href={ctaPlayHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-chip btn-sm shrink-0">
                <span>Google Play</span>
                <span className="chip"><Icon name="arrow-up-right" size={15} /></span>
              </a>
            </div>

            <div className="shares">
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(postUrl)}`} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-sm">Share on X</a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-sm">Share on LinkedIn</a>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <aside className="hidden lg:flex flex-col gap-5 w-72 shrink-0 sticky top-28" aria-label="Article sidebar">
            {headings.length > 0 && (
              <div className="card p-6">
                <p className="mb-3" style={{ fontWeight: 700 }}>On this page</p>
                <nav aria-label="Table of contents">
                  <ul className="flex flex-col gap-1">
                    {headings.map(({ id, text, level }) => (
                      <li key={id} style={{ paddingLeft: level === 3 ? "0.85rem" : 0 }}>
                        <a href={`#${id}`} className="toc-link block py-1 text-sm leading-snug">{text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            )}
            <div className="card p-6 text-center" style={{ background: "var(--bg-tint)" }}>
              <Image src={ctaApp.iconUrl} alt={`${ctaApp.title} icon`} width={64} height={64} className="rounded-[16px] mx-auto mb-3" />
              <p style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{ctaApp.shortName}</p>
              <p className="small mt-1 mb-4" style={{ color: "var(--muted)" }}>{ctaApp.tagline}</p>
              <a href={ctaPlayHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm w-full justify-center">
                Download free
              </a>
            </div>
          </aside>
        </div>
      </article>

      {/* ── Related ─── */}
      {related.length > 0 && (
        <section className="section bg-soft">
          <div className="wrap">
            <h2 className="display-2" style={{ marginBottom: "2rem" }}>Read on</h2>
            <div className="stories">{related.slice(0, 3).map((p) => <StoryCard key={p.slug} story={postStory(p)} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
