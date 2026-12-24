# DuoStrick website

Marketing site and blog for the DuoStrick Android apps — https://duostrick.com

Next.js 16 (App Router) · React 19 · Tailwind 4 · Markdown blog (gray-matter + marked).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes out/: pages, sitemap, robots.txt and every picture size
npm start       # out/ as Cloudflare serves it, http://localhost:4311
node tools/publish.mjs   # builds and puts it on duostrick.com (Cloudflare)
npm run lint
```

## Where it runs

Plain files on Cloudflare (`wrangler.jsonc`), without a server: redirects are in `public/_redirects`, headers in
`public/_headers`. `www/` sends www.duostrick.com to duostrick.com. The old address duostrick.vercel.app only redirects:
`vercel.json` and `old-address/`.

## Where things live

- `data/apps.ts` — one `AppEntry` per Google Play app. That entry drives the home grid,
  `/apps`, the `/apps/[slug]` landing page, its JSON-LD and OG card, the footer and the
  blog CTA. Copy should match the app's Play listing, including whether it contains ads.
  Store icon and screenshots go in `public/<id>-icon.png` and `public/apps/<id>/`.
- `content/privacy/<id>.md` — the privacy policy of each Android game and app, shown at `/games/<id>/privacy` or
  `/apps/<id>/privacy`. Google Play and the apps link there: never rename one. `listed: false` keeps a game that is not
  public yet out of every list. Change `updated` with every edit. `content/privacy-extra/` holds ReceiptVault's account deletion page.
- `content/posts/<slug>.md` — blog posts. `category` must be one of Game Dev,
  Tips & Tricks, Studio News or Updates. Tag a post with one of an app's `postTags`
  to attach that app's CTA.
- Still written by hand: the app names in the site description (`app/layout.tsx`),
  `app/manifest.ts`, `app/blog/page.tsx`, `app/support/page.tsx` and the privacy policy.
