import type { Metadata } from "next";
import Link from "next/link";
import Shapes from "../components/site/Shapes";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="wrap split" style={{ alignItems: "center", paddingBlock: "9rem 6rem" }}>
      <Shapes />
      <div>
        <h1 className="display-1">There&apos;s nothing here</h1>
        <p className="lead" style={{ marginTop: "1.2rem", maxWidth: "32rem" }}>The page moved, or never was. You can turn the two shapes into something else, or go and play.</p>
        <div className="acts"><Link href="/games" className="btn btn-sun">See the games</Link><Link href="/" className="btn btn-light">Go to the start</Link></div>
      </div>
    </section>
  );
}
