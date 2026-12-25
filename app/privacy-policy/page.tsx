import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WEB_GAMES } from "../../data/webgames";
import { getPolicies, type Policy } from "../../lib/privacy";
import { SITE_URL } from "../../lib/studio";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | DuoStrick" },
  description: "What this website stores, and the privacy policy of every DuoStrick game and app.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  /* Legal pages should not appear in search results */
  robots: { index: false, follow: true },
};

/* The ids (#bambloo …) are linked from older versions of our games */
const List = ({ of }: { of: Policy[] }) => (
  <ul className="policy-list">{of.map((p) => <li key={p.id} id={p.id}><Link href={`/${p.group}/${p.id}/privacy`}>{p.icon && <Image src={p.icon} alt="" width={48} height={48} />}<span><strong>{p.name}</strong><small>{p.storeTitle}</small></span></Link></li>)}</ul>
);

export default function PrivacyPolicy() {
  const all = getPolicies().filter((p) => p.listed), order = (g: Policy["group"]) => all.filter((p) => p.group === g).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="wrap" style={{ maxWidth: 880, paddingBlock: "8.5rem 6rem" }}>
      <h1 className="display-1">Privacy policy</h1>
      <p className="small mt-4 mb-12" style={{ color: "var(--muted)" }}>Last updated: December 25, 2026</p>
      <div className="prose" style={{ maxWidth: "none" }}>
        <p>Every game and app of DuoStrick (&ldquo;we&rdquo;, &ldquo;us&rdquo;) has its own policy, because they don&rsquo;t all handle data the same way. Pick yours below. The rest of this page is about this website, duostrick.com.</p>
        <h2>Android games</h2><List of={order("games")} />
        <h2>Android apps</h2><List of={order("apps")} />
        <h2>Browser games</h2>
        <p>Each browser game runs on its own address and explains there what it stores and counts: {WEB_GAMES.map((g, i) => <span key={g.id}>{i ? ", " : ""}<a href={`${g.url}privacy/`}>{g.name}</a></span>)}.</p>
        <h2>This website</h2>
        <p>You can read and play everything here without an account. This website shows no ads and sets no advertising cookies.</p>
        <h3>Google Analytics</h3>
        <p>To learn which games and pages people like and how they find them, this website uses Google Analytics, a service of Google. It sets cookies whose names start with <strong>_ga</strong>. They hold a random number for this browser and last up to 13 months. Google receives the pages you open, which game or store link you tap, the site you came from, your kind of device and browser, and a rough location worked out from your internet address. Google Analytics does not store the address itself. Advertising features are switched off, and the details are deleted after 14 months. More: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses this data</a>.</p>
        <p>In the European Economic Area, the United Kingdom and Switzerland it stays off until you say yes. It is also off if your browser sends Do Not Track or Global Privacy Control. You can change your choice here at any time:</p>
        <p id="ga-choice" suppressHydrationWarning>This switch needs JavaScript. Without JavaScript, Google Analytics does not run.</p>
        <h3>What stays in your browser</h3>
        <p>Your browser remembers a few things for this website: light or dark colours, whether sound is on, your progress in the Queens puzzles, and your answer about Google Analytics. They are not sent to us. Clearing this site&rsquo;s data in your browser deletes them.</p>
        <h3>What our host sees</h3>
        <p>The website is hosted by Cloudflare, Inc. To deliver a page and protect the site from attacks, Cloudflare processes technical data such as your IP address, browser type and the page you asked for, and shows us totals such as the number of requests per country. Cloudflare also adds a small script of its own to our pages. It sends Cloudflare the page you opened, the site you came from, your kind of browser and device, your country and how fast the page loaded, and we see totals of that. It sets no cookies and does not recognise you when you come back. See <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare&rsquo;s privacy policy</a>.</p>
        <h3>When you write to us</h3>
        <p>The box on the <Link href="/contact">contact page</Link> opens your own email app; nothing is sent from the website itself. We use your address and message only to answer you.</p>
        <h3>Links to other sites</h3>
        <p>We link to Google Play, itch.io and our browser games. Their own policies apply there.</p>
        <h2>Children</h2>
        <p>We don&rsquo;t knowingly collect personal information from children under 13. If you believe a child has sent us some, please <Link href="/contact">write to us</Link> and we will delete it.</p>
        <h2>Your rights, changes and questions</h2>
        <p>Depending on where you live, you may have the right to see, correct or delete the personal data we hold about you. To ask for that, or anything else about privacy, use the <Link href="/contact">contact page</Link>. If this policy changes, the new version appears here with a new date.</p>
      </div>
    </div>
  );
}
