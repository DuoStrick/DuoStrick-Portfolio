import type { Metadata, Viewport } from "next";
import { Figtree, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import PageShift from "../components/site/PageShift";
import Footer from "../components/Footer";
import { ABOUT, FOUNDED, HOME_TEXT, HOME_TITLE, ITCH_URL, PLAY_DEV_URL, SITE_URL, CONTACT_URL, TAGLINE } from "../lib/studio";

const text = Figtree({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const title = Outfit({ subsets: ["latin"], variable: "--font-title", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "DuoStrick",
  title: { default: HOME_TITLE, template: "%s | DuoStrick" },
  description: HOME_TEXT,
  authors: [{ name: "DuoStrick", url: SITE_URL }],
  creator: "DuoStrick",
  publisher: "DuoStrick",
  formatDetection: { telephone: false, email: false, address: false },
  /* Search Console / Bing Webmaster ownership tags. */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "gYeeKdJPG4b1J_nhocAPckJ4YAAeJUUVMG-CJU72vYo", // Google gives every address its own tag; public/google*.html proves the same
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && {
      other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION },
    }),
  },
  /* Favicon and touch icon come from app/icon.png and app/apple-icon.png, share pictures from lib/meta.ts */
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

/* ── Viewport — themeColor must be here, NOT in metadata (Next.js 14+) ── */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8ff" },
    { media: "(prefers-color-scheme: dark)",  color: "#140d35" },
  ],
  width: "device-width",
  initialScale: 1,
};

/* ── Global structured data ─────────────────────────────────── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://duostrick.com/#organization",
  name: "DuoStrick",
  alternateName: ["DuoStrick Studio", "DuoStrick Game Studio"],
  url: "https://duostrick.com",
  logo: {
    "@type": "ImageObject",
    url: "https://duostrick.com/duostrick-logo.png",
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/share/home.png`,
  description: ABOUT,
  slogan: TAGLINE,
  foundingDate: FOUNDED,
  sameAs: [PLAY_DEV_URL, ITCH_URL],
  /* Entity facts for answer engines: what the studio makes and knows about */
  knowsAbout: [
    "Puzzle games", "Browser games", "Nonograms", "TriPeaks solitaire", "Cryptograms", "Queens puzzle",
    "Logic grid puzzles", "2048", "Android games",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: CONTACT_URL,
    availableLanguage: ["English"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://duostrick.com/#website",
  url: "https://duostrick.com",
  name: "DuoStrick",
  alternateName: "DuoStrick Studio",
  description: HOME_TEXT,
  inLanguage: "en-US",
  publisher: { "@id": "https://duostrick.com/#organization" },
};

/** Runs before the first paint: `js` turns the film and the reveals on, data-theme picks light or dark */
const themeScript = `(function(){document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${text.variable} ${title.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-FOUC: set theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Visitor counts: public/ga.js, copied from the business folder (company/analytics) */}
        <script defer src="/ga.js" data-site="site" />
        <link rel="alternate" type="application/rss+xml" title="DuoStrick news and blog" href={`${SITE_URL}/feed.xml`} />
        {/* Global structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <a href="#main" className="skip">Skip to the content</a>
        <Navbar />
        <PageShift>
          <main id="main" className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </PageShift>
      </body>
    </html>
  );
}
