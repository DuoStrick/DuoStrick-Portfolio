import type { ReactNode } from "react";

/** The top of a page: over a painting from the film, or plain. */
export default function PageHead({ title, lead, art, children }: { title: string; lead?: ReactNode; art?: string; children?: ReactNode }) {
  const words = <><h1 className="display-1">{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</>;
  if (!art) return <header className="page-head"><div className="wrap">{words}</div></header>;
  return (
    <header className="page-head painted">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="art" aria-hidden="true"><img src={art} alt="" fetchPriority="high" /></div>
      <div className="wrap"><div className="words">{words}</div></div>
    </header>
  );
}
