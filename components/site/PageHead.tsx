import type { ReactNode } from "react";

/** The top of a page: over a painting from the film (it needs an upright twin, name-tall.webp), or plain. */
export default function PageHead({ title, lead, art, children }: { title: string; lead?: ReactNode; art?: string; children?: ReactNode }) {
  const words = <><h1 className="display-1">{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</>;
  if (!art) return <header className="page-head"><div className="wrap">{words}</div></header>;
  return (
    <header className="page-head painted">
      {/* phones get the upright painting: a fifth of the weight, and sharper where it counts */}
      <div className="art" aria-hidden="true"><picture>
        <source media="(max-width: 700px)" srcSet={art.replace(".webp", "-tall.webp")} width={840} height={1500} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art} alt="" width={1920} height={1080} fetchPriority="high" />
      </picture></div>
      <div className="wrap"><div className="words">{words}</div></div>
    </header>
  );
}
