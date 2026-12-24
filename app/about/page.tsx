import { pageMeta } from "../../lib/meta";
import Link from "next/link";
import Image from "next/image";
import PageHead from "../../components/site/PageHead";
import Shapes from "../../components/site/Shapes";
import { FaqList, JsonLd, faqSchema } from "../../components/ui";
import { WEB_GAMES } from "../../data/webgames";
import { ANDROID_GAMES, TOOL_APPS } from "../../lib/catalog";
import { ABOUT, FOUNDED, HOME_FAQ, ITCH_URL, PLAY_DEV_URL, PRINCIPLES, SITE_URL, SUPPORT_EMAIL } from "../../lib/studio";

const URL = `${SITE_URL}/about`;
export const metadata = pageMeta({
  title: "About us: an independent puzzle game studio",
  description: "DuoStrick is an independent studio, founded in 2024. We make puzzle games with a story for the browser and Android, and a few apps that respect your files.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "AboutPage", "@id": `${URL}/#page`, url: URL, name: "About DuoStrick", description: ABOUT, mainEntity: { "@id": `${SITE_URL}/#organization` }, isPartOf: { "@id": `${SITE_URL}/#website` } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "About", item: URL }] },
        faqSchema(HOME_FAQ, `${URL}/#faq`),
      ]} />
      <PageHead title="We make puzzles that go somewhere" lead={`DuoStrick is an independent studio, founded in ${FOUNDED}. We like puzzles, and we like stories. So in our games, solving one moves the other along.`} />

      <section className="wrap split" style={{ alignItems: "center", paddingBottom: "4rem" }}>
        <Shapes />
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Why two shapes?</h2>
          <p>Our logo is a stick and a half circle. Together they are a D. Move them around and they become something else, over and over. A good puzzle does the same with a handful of rules.</p>
          <h2>What we&apos;ve made</h2>
          <p>So far there are <Link href="/games">{WEB_GAMES.length} games for the browser</Link> and <Link href="/games#android">{ANDROID_GAMES.length} for Android</Link>, plus <Link href="/apps">{TOOL_APPS.length} Android apps</Link> for videos, PDFs and receipts. The games are free to start. You can also find us on <a href={PLAY_DEV_URL}>Google Play</a> and <a href={ITCH_URL}>itch.io</a>.</p>
          <p>Many pictures in our browser games are made with the help of AI tools. We choose, cut and correct them, and every puzzle is checked so that it can be solved.</p>
        </div>
      </section>

      <section className="section bg-soft"><div className="wrap">
        <h2 className="display-2">What we hold on to</h2>
        <div className="points four">{PRINCIPLES.map((p) => <div key={p.title}><h3>{p.title}</h3><p className="body">{p.body}</p></div>)}</div>
      </div></section>

      <section className="section"><div className="wrap split">
        <div><h2 className="display-2">Write to us</h2><p className="lead" style={{ marginTop: "0.9rem" }}>A bug, an idea, or a level you can&apos;t crack. We read every message.</p><a href={`mailto:${SUPPORT_EMAIL}`} className="btn btn-sun" style={{ marginTop: "1.4rem" }}>{SUPPORT_EMAIL}</a>
          <Image src="/film/isl-farm.webp" alt="" width={420} height={383} className="mt-10 hidden md:block" /></div>
        <div><h2 className="display-2">Good to know</h2><div className="mt-6"><FaqList items={HOME_FAQ} /></div></div>
      </div></section>
    </>
  );
}
