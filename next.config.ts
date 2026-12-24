import type { NextConfig } from "next";

/* The site is plain files in out/, served by Cloudflare (wrangler.jsonc). So there is no server here:
   redirects are in public/_redirects, response headers in public/_headers, and the picture sizes are
   made after the build by tools/pictures.mjs, for the addresses that lib/picture.ts gives out. */
const nextConfig: NextConfig = {
  output: "export",
  /* pages change with a movement: components/site/PageShift.tsx */
  experimental: { viewTransition: true },
  images: { loader: "custom", loaderFile: "./lib/picture.ts" },
};

export default nextConfig;
