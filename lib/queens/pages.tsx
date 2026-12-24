import Image from "next/image";
import Link from "next/link";
import { FaqList, faqSchema, JsonLd } from "../../components/ui";
import type { FaqEntry } from "../../components/site/FaqList";
import { getAppById, playStoreLink } from "../../data/apps";
import { SITE_URL } from "../studio";

/** The free Queens pages of this site, for every list of tools. */
export const QUEENS = [
  { kind: "play", path: "/queens", name: "Queens puzzle online", text: "Today's puzzle and as many new ones as you like, 5×5 to 10×10, with hints that explain themselves." },
  { kind: "solve", path: "/queens/solver", name: "Queens puzzle solver", text: "Paint your board and get the next step with its reason, or the whole answer." },
  { kind: "print", path: "/queens/printable", name: "Printable queens puzzles", text: "Sheets from 5×5 to 10×10 with answers, in colour or black and white." },
] as const;

/** What search engines read about one of these pages. */
export function QueensData({ path, name, text, faq }: { path: string; name: string; text: string; faq: FaqEntry[] }) {
  const url = SITE_URL + path, crumbs = [["Home", ""], ["Puzzle tools", "/puzzle-tools"], ["Queens", "/queens"], ...(path === "/queens" ? [] : [[name, path]])];
  return <JsonLd data={[
    { "@context": "https://schema.org", "@type": "WebApplication", name, description: text, url, applicationCategory: "GameApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE_URL + p })) },
    faqSchema(faq, `${url}#faq`),
  ]} />;
}

/** The end of each page: questions, the other two pages, and the game on Google Play. */
export function QueensEnd({ path, faq, from }: { path: string; faq: FaqEntry[]; from: string }) {
  const app = getAppById("bunny-puzzle")!;
  return (
    <>
      <section className="split"><h2 className="display-2">Questions</h2><FaqList items={faq} openFirst /></section>
      <section className="qapp">
        <div><h2 className="display-2">Take the bunnies with you</h2><p>Bunny Queens is our Android game with the same rules. It has levels, a daily challenge and Buddy the bunny, and it works offline.</p>
          <div className="flex flex-wrap gap-3"><a href={playStoreLink(app, from)} target="_blank" rel="noopener" className="btn btn-sun">Get it on Google Play</a><Link href="/games/bunny-puzzle" className="btn btn-plain">See the game</Link></div></div>
        <Image src="/queens/buddy.webp" alt="Buddy the bunny waving" width={360} height={465} />
      </section>
      <section>
        <h2 className="display-2">More for queens fans</h2>
        <ul className="tool-list" style={{ marginTop: "1.6rem" }}>
          {QUEENS.filter((q) => q.path !== path).map((q) => <li key={q.path}><Link href={q.path}><strong>{q.name}</strong><span>{q.text}</span></Link></li>)}
          <li><Link href="/blog/how-to-solve-queens-logic-puzzles-bunny-puzzle"><strong>How to solve queens puzzles</strong><span>Seven techniques that never need a guess.</span></Link></li>
          <li><Link href="/blog/queens-vs-star-battle"><strong>Queens or Star Battle?</strong><span>Same family, different feel. Which one to play next.</span></Link></li>
        </ul>
      </section>
    </>
  );
}
