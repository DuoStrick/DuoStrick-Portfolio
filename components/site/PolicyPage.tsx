import Image from "next/image";
import Link from "next/link";
import { formatDate } from "../../lib/postUtils";
import { policyHtml, type Policy } from "../../lib/privacy";

/** A legal page of one game or app, in the colours of its own page: /games/bambloo/privacy, /apps/receiptvault/delete-account */
export default function PolicyPage({ policy: p, title, content, updated }: { policy: Policy; title: string; content: string; updated?: string }) {
  const home = `/${p.group}/${p.id}`;
  return (
    <>
      <header className="game policy-top" style={{ ["--gbg" as string]: p.look }}><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${p.group}`}>{p.group === "games" ? "All games" : "All apps"}</Link><span aria-hidden="true">/</span>{p.listed ? <Link href={home}>{p.name}</Link> : <span>{p.name}</span>}<span aria-hidden="true">/</span><span>{title}</span></nav>
        <div className="policy-name">
          {p.icon && <Image src={p.icon} alt="" width={84} height={84} className="icon" priority />}
          <h1><span className="name">{p.name}</span>{title}</h1>
        </div>
        <p className="note">For {p.storeTitle} on Google Play ({p.packageName}). Last updated {formatDate(updated ?? p.updated)}.</p>
      </div></header>
      <div className="wrap policy-body">
        <div className="prose" dangerouslySetInnerHTML={{ __html: policyHtml(content) }} />
        <div className="acts" style={{ marginTop: "3rem" }}>{p.listed && <Link href={home} className="btn btn-sun">Back to {p.name}</Link>}<Link href="/privacy-policy" className="btn btn-light">All our policies</Link></div>
      </div>
    </>
  );
}
