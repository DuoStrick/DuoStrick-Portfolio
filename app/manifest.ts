import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Web app manifest — served at /manifest.webmanifest and linked automatically.
 * Gives mobile crawlers and "add to home screen" a proper name, icons and theme.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DuoStrick: puzzle games with a story",
    short_name: "DuoStrick",
    description:
      "Free puzzle games with a story inside, for your browser and Android.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#4326c9",
    theme_color: "#4326c9",
    lang: "en-US",
    dir: "ltr",
    categories: ["games", "puzzle", "entertainment"],
    icons: [
      { src: "/duostrick-logo-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/duostrick-logo.png",     sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
