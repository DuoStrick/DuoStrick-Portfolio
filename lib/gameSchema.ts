import { toolUrl, type WebGame } from "../data/webgames";
import { gameUrl } from "./catalog";
import { SITE_URL } from "./studio";

export function webGameSchema(g: WebGame) {
  const url = gameUrl(g.id), org = { "@id": `${SITE_URL}/#organization` };
  return [
    {
      "@context": "https://schema.org", "@type": ["VideoGame", "WebApplication"], "@id": `${url}/#game`, name: g.name, description: g.seoDescription, url, sameAs: [g.url, ...(g.also ?? []).map((a) => a.url)],
      genre: [g.genre, "Puzzle"], gamePlatform: "Web browser", applicationCategory: "GameApplication", operatingSystem: "Any", playMode: "SinglePlayer", inLanguage: "en", datePublished: g.released, isAccessibleForFree: true,
      image: `${SITE_URL}/games/${g.id}/wide.webp`, screenshot: g.shots.map((_, i) => `${SITE_URL}/games/${g.id}/${i + 1}.webp`), author: org, publisher: org, offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      ...(g.tools.length && { hasPart: g.tools.map((t) => ({ "@type": "WebPage", name: t.name, url: toolUrl(g, t.path) })) }),
    },
    ...(g.video ? [{ "@context": "https://schema.org", "@type": "VideoObject", name: `${g.name} trailer`, description: g.story, thumbnailUrl: `${SITE_URL}/games/${g.id}/wide.webp`, uploadDate: `${g.released}T12:00:00+00:00`, contentUrl: `${SITE_URL}/games/${g.id}/play.mp4` }] : []),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE_URL], ["Games", `${SITE_URL}/games`], [g.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ];
}
