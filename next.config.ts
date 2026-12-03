import type { NextConfig } from "next";

// Arrowello's shared links (duostrick.vercel.app/arrowello/...). On Android with the game installed they open
// the game itself (App Links, verified by public/.well-known/assetlinks.json); everyone else lands on the
// Play listing, tagged so Play Console shows installs that came from shares. The referrer is encoded twice:
// Next decodes a redirect destination once, and Play needs it still encoded.
const ARROWELLO_PLAY =
  "https://play.google.com/store/apps/details?id=com.duostrick.arrowello&referrer=utm_source%253Dshare%2526utm_medium%253D";

const nextConfig: NextConfig = {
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
      { source: "/arrowello/daily", destination: ARROWELLO_PLAY + "daily_link", permanent: false },
      { source: "/arrowello/:path*", destination: ARROWELLO_PLAY + "link", permanent: false },
    ];
  },
};

export default nextConfig;
