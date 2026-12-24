/**
 * /llms.txt — a plain-markdown map of the site for AI assistants and answer
 * engines (https://llmstxt.org). Built from the same data as the pages, so the
 * facts an assistant quotes match what a visitor reads.
 */
import { appHref, getAllApps } from "../../data/apps";
import { WEB_GAMES, toolUrl } from "../../data/webgames";
import { QUEENS } from "../../lib/queens/pages";
import { getNews } from "../../lib/news";
import { getAllPosts } from "../../lib/posts";
import { ABOUT, FOUNDED, HOME_FAQ, PLAY_DEV_URL, SITE_URL, CONTACT_URL, TAGLINE } from "../../lib/studio";

export const dynamic = "force-static";

export function GET() {
  const apps = getAllApps();
  const posts = getAllPosts();

  const lines: string[] = [
    "# DuoStrick",
    "",
    `> ${TAGLINE}. ${ABOUT}`,
    "",
    `DuoStrick is an independent game studio, founded in ${FOUNDED}. It has ${WEB_GAMES.length} free puzzle games for the browser (no download, no account) and ${apps.length} Android games and apps on Google Play (developer page: ${PLAY_DEV_URL}). Contact: ${CONTACT_URL}.`,
    "",
    "## Browser games",
    "",
    ...WEB_GAMES.map((g) => `- [${g.name}](${SITE_URL}/games/${g.id}): ${g.genre}. ${g.story} Play: ${g.url}`),
    "",
    "## Free puzzle tools",
    "",
    ...QUEENS.map((q) => `- [${q.name}](${SITE_URL}${q.path}): ${q.text}`),
    ...WEB_GAMES.flatMap((g) => g.tools.map((t) => `- [${t.name}](${toolUrl(g, t.path)}): ${t.text}`)),
    "",
    "## Android games and apps",
    "",
    ...apps.map((app) => {
      const price = app.inAppPurchases ? "free with optional in-app purchases" : "free";
      const ads = app.containsAds ? "contains ads" : "no ads";
      return `- [${app.title}](${SITE_URL}${appHref(app)}): ${app.tagline} (${app.genre}; ${price}; ${ads}; works offline; ${app.operatingSystem}; Google Play: ${app.playStoreUrl})`;
    }),
    "",
    "## News",
    "",
    ...getNews().map((n) => `- [${n.title}](${SITE_URL}/news/${n.slug}) (${n.date}): ${n.description}`),
    "",
    "## Guides",
    "",
    ...posts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`),
    "",
    "## Frequently asked questions",
    "",
    ...HOME_FAQ.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
    "## Optional",
    "",
    `- [About DuoStrick](${SITE_URL}/about): who makes these games, founding year and contact`,
    `- [All games](${SITE_URL}/games) and [all apps](${SITE_URL}/apps)`,
    `- [Full site text](${SITE_URL}/llms-full.txt): every app page and guide in one markdown file`,
    `- [Support & FAQ](${SITE_URL}/support): answers for each app`,
    `- [Contact](${SITE_URL}/contact): write to the studio`,
    `- [Privacy policy](${SITE_URL}/privacy-policy): how each app handles data`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS feed](${SITE_URL}/feed.xml): news and guides as they are published`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
