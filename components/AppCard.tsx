import Image from "next/image";
import Link from "next/link";
import { appHref, playStoreLink } from "../data/apps";
import type { AppEntry } from "../lib/types";

/** An Android app with its icon, what it does and the way to Google Play. */
export default function AppCard({ app }: { app: AppEntry }) {
  return (
    <article className="card p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center gap-5">
        <Image src={app.iconUrl} alt={`${app.shortName} app icon`} width={76} height={76} className="app-icon shrink-0" />
        <div className="min-w-0"><h2 style={{ fontSize: "1.7rem", fontWeight: 800 }}><Link href={appHref(app)}>{app.shortName}</Link></h2><p style={{ color: "var(--muted)", fontWeight: 600 }}>{app.genre}</p></div>
      </div>
      <p className="body mt-5 flex-1">{app.description}</p>
      <p className="mt-4" style={{ fontWeight: 600 }}>{app.containsAds ? "Free with ads" : "Free, no ads"}{app.inAppPurchases ? ", optional purchases" : ""}</p>
      <div className="acts" style={{ marginTop: "1.2rem" }}><a href={playStoreLink(app, "app_card")} target="_blank" rel="noopener" className="btn btn-sun">Get it on Google Play</a><Link href={appHref(app)} className="btn btn-light">More about it</Link></div>
    </article>
  );
}
