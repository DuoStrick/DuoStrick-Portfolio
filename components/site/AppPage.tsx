import Image from "next/image";
import Link from "next/link";
import { appGroup, playStoreLink } from "../../data/apps";
import { appBreadcrumbSchema, softwareApplicationSchema } from "../../lib/appSchema";
import { appLook } from "../../lib/catalog";
import { formatDate } from "../../lib/postUtils";
import type { AppEntry } from "../../lib/types";
import Flying from "./Flying";
import { FaqList, JsonLd } from "../ui";
import { MoreGames, Stories } from "./WebGamePage";
import type { Story } from "./StoryCard";

/** The page of anything we have on Google Play: a game (/games/…) or an app (/apps/…). */
export default function AppPage({ app, stories }: { app: AppEntry; stories: Story[] }) {
  const game = appGroup(app) === "games", shots = app.screenshots;
  const facts: [string, string][] = [
    ["Price", app.inAppPurchases ? "Free, with optional purchases" : "Free"], ["Ads", app.containsAds ? "Contains ads" : "No ads"], ["Offline", "Yes"], ["Rated for", "Everyone"], ["Runs on", app.operatingSystem], ["Updated", formatDate(app.storeUpdated)], ["Name on Google Play", app.title],
  ];
  const three = shots.length >= 3 ? [shots[1], shots[0], shots[2]] : shots;
  return (
    <>
      <JsonLd data={[softwareApplicationSchema(app), appBreadcrumbSchema(app)]} />
      <div className="game" style={{ ["--gbg" as string]: appLook(app) }}>
        <header className="app-top"><div className="wrap split">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href={game ? "/games" : "/apps"}>{game ? "All games" : "All apps"}</Link><span aria-hidden="true">/</span><span>{app.genre}</span></nav>
            <Flying of={`/${game ? "games" : "apps"}/${app.id}`}><Image src={app.iconUrl} alt={`${app.shortName} app icon`} width={104} height={104} className="icon mt-6" priority /></Flying>
            <h1>{app.shortName}</h1>
            <p className="say">{app.tagline}</p>
            <div className="acts"><a href={playStoreLink(app, "app_page_hero")} target="_blank" rel="noopener" className="btn btn-sun btn-big">Get it on Google Play</a>{app.id === "bunny-puzzle" && <Link href="/queens" className="btn btn-plain btn-big">Try it in the browser</Link>}</div>
            <p className="note" style={{ marginTop: "1rem" }}>{[app.containsAds ? "Free with ads" : "Free, no ads", "plays offline"].join(", ").replace("plays offline", game ? "plays offline" : "works offline")}.</p>
          </div>
          <div className="app-shots">{three.map((s, i) => <Image key={s.src} src={s.src} alt={s.alt} width={540} height={1100} sizes="(max-width: 900px) 34vw, 250px" priority={i < 2} />)}</div>
        </div></header>
        <div className="wrap game-body">
          <section className="split">{app.intro.map((p) => <p key={p.slice(0, 30)} className="big" style={{ fontSize: "1.2rem" }}>{p}</p>)}</section>
          <section className="game-part">
            <h2>{game ? "What's in it" : "What it does"}</h2>
            <div className="points">{app.features.map((f) => <div key={f.title}><h3>{f.title}</h3><p>{f.body}</p>{f.bullets && <ul>{f.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}</div>)}</div>
          </section>
          <section className="game-part">
            <h2>Screenshots</h2>
            <div className="strip-shots" tabIndex={0} role="group" aria-label="Screenshots, scroll sideways">{shots.map((s) => <Image key={s.src} src={s.src} alt={s.alt} width={540} height={1100} sizes="232px" />)}</div>
          </section>
          <section className="game-part split" id="faq">
            <div className="side"><h2>In short</h2><dl className="facts mt-6">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<div><dt>Your data</dt><dd><Link href={`/${game ? "games" : "apps"}/${app.id}/privacy`}>Privacy policy</Link></dd></div></dl></div>
            <div className="side"><h2>Questions</h2><div className="mt-6"><FaqList items={app.faq} openFirst /></div></div>
          </section>
          <div className="acts" style={{ marginTop: "4rem" }}><a href={playStoreLink(app, "app_page_footer")} target="_blank" rel="noopener" className="btn btn-sun btn-big">Get {app.shortName} on Google Play</a></div>
        </div>
      </div>
      <Stories name={app.shortName} stories={stories} />
      <MoreGames not={app.id} />
    </>
  );
}
