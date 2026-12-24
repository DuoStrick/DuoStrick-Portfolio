import Image from "next/image";
import Link from "next/link";
import WriteBox from "../../components/site/WriteBox";
import { JsonLd } from "../../components/ui";
import { pageMeta } from "../../lib/meta";
import { ITCH_URL, PLAY_DEV_URL, SITE_URL } from "../../lib/studio";

export const metadata = pageMeta({
  title: "Contact us",
  description: "Write to DuoStrick about a bug, a level you can't crack, an idea for a game, or press and business. We read every message.",
  path: "/contact",
});

const WAVE = "M0 14 Q30 0 60 14 T120 14 T180 14 T240 14 V60 H0Z";

export default function Contact() {
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact DuoStrick", url: `${SITE_URL}/contact`, about: { "@id": `${SITE_URL}/#organization` } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` }] },
      ]} />
      <div className="wrap contact-top">
        <div>
          <h1 className="display-1">Write to us</h1>
          <p className="lead">Your message goes straight to the people who make the games. We read every one.</p>
          <div className="harbour" aria-hidden="true">
            <Image src="/film/boat.webp" alt="" width={640} height={480} sizes="(min-width: 900px) 30rem, 80vw" priority />
            {[1, 2].map((n) => <svg key={n} className={`wave w${n}`} viewBox="0 0 240 60" preserveAspectRatio="none"><path d={WAVE} /></svg>)}
          </div>
        </div>
        <WriteBox />
      </div>

      <section className="section"><div className="wrap split">
        <div><h2 className="display-2">Need a quick answer?</h2><p className="lead" style={{ marginTop: "0.9rem" }}>The most common questions about our games and apps are already answered.</p><Link href="/support" className="btn btn-sun" style={{ marginTop: "1.4rem" }}>Go to Support</Link></div>
        <div><h2 className="display-2">Hear about new games</h2><p className="lead" style={{ marginTop: "0.9rem" }}>New games and updates show up in our <Link href="/news" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>news</Link> first. You can also follow us here.</p>
          <div className="letter-ways"><a className="btn btn-light" href={PLAY_DEV_URL} target="_blank" rel="noopener">Google Play</a><a className="btn btn-light" href={ITCH_URL} target="_blank" rel="noopener">itch.io</a><a className="btn btn-light" href="/feed.xml">News feed (RSS)</a></div></div>
      </div></section>
    </>
  );
}
