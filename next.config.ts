import type { NextConfig } from "next";

// Arrowello's shared links (duostrick.vercel.app/arrowello/...). On Android with the game installed they open
// the game itself (App Links, verified by public/.well-known/assetlinks.json); everyone else lands on the
// Play listing, tagged so Play Console shows installs that came from shares. The referrer stays URL-encoded
// (Vercel sends the destination as written; `next dev` decodes it once, so test the encoding on a deploy).
const ARROWELLO_PLAY =
  "https://play.google.com/store/apps/details?id=com.duostrick.arrowello&referrer=utm_source%3Dshare%26utm_medium%3D";

const nextConfig: NextConfig = {
  /* pages change with a movement: components/site/PageShift.tsx */
  experimental: { viewTransition: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "play-lh.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      // The Android games moved from /apps to /games in December 2026
      ...["bunny-puzzle", "arrowello", "bambloo", "zigsnack", "2048-offline"].map((id) => ({ source: `/apps/${id}`, destination: `/games/${id}`, permanent: true })),
      { source: "/arrowello/daily", destination: ARROWELLO_PLAY + "daily_link", permanent: false },
      { source: "/arrowello/:path*", destination: ARROWELLO_PLAY + "link", permanent: false },
    ];
  },
};

export default nextConfig;
