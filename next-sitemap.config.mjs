import fs from "fs";
import path from "path";

/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://duostrick.com",
  outDir: "out",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      /* Answer engines and AI search: named explicitly so the site can be
         crawled and cited. /llms.txt summarises the site for them. */
      ...[
        "GPTBot", "OAI-SearchBot", "ChatGPT-User",
        "ClaudeBot", "Claude-SearchBot", "Claude-User",
        "PerplexityBot", "Perplexity-User",
        "Google-Extended", "Applebot-Extended", "bingbot", "CCBot",
      ].map((userAgent) => ({ userAgent, allow: "/" })),
    ],
  },

  /* Only blog posts carry a real lastmod (their frontmatter date). Stamping every
     static page with the build date tells crawlers nothing and gets lastmod ignored. */
  autoLastmod: false,

  /* Default for static pages not listed in additionalPaths */
  changefreq: "weekly",
  priority: 0.7,

  /* Exclude pages with no SEO value (legal, errors) and non-page routes
     Next emits into the route manifest (icons, OG image endpoints, manifest). */
  exclude: [
    "/privacy-policy",
    "/*/privacy",
    "/*/delete-account",
    "/404",
    "/icon.png",
    "/apple-icon.png",
    "/llms.txt",
    "/llms-full.txt",
    "/feed.xml",
    "/manifest.webmanifest",
    "/share/*",
  ],

  transform: async (config, path) => {
    const priority = path === "/" ? 1 : ["/games", "/puzzle-tools", "/queens", "/queens/solver", "/queens/printable", "/blog", "/news"].includes(path) ? 0.9 : path.startsWith("/games/") ? 0.9 : path.startsWith("/apps") ? 0.7 : 0.6;
    const game = path.match(/^\/games\/([\w-]+)$/)?.[1], dir = game && `public/games/${game}`;
    /* The pictures of a browser game, so image search can find them */
    const images = dir && fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^(wide|\d)\.webp$/.test(f)).map((f) => ({ loc: new URL(`${config.siteUrl}/games/${game}/${f}`) })) : undefined;
    return { loc: path, changefreq: config.changefreq, priority, ...(images && { images }) };
  },

  additionalPaths: async () => ["blog", "news"].flatMap((kind) => {
    const dir = path.join(process.cwd(), kind === "blog" ? "content/posts" : "content/news");
    return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8"), day = (key) => raw.match(new RegExp(`^${key}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, "m"))?.[1];
      return { loc: `/${kind}/${f.replace(/\.md$/, "")}`, lastmod: day("updated") ?? day("date"), changefreq: "monthly", priority: 0.8 };
    });
  }),
};

export default config;
