import Link from "next/link";
import Newsletter, { NEWSLETTER_ON } from "../../components/site/Newsletter";
import { SITE_URL } from "../../lib/studio";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Hear about new games",
  description: "Get a short note when a new DuoStrick puzzle game is out or a big update lands.",
  path: "/subscribe",
});

export default function SubscribePage() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem" }}>
      <h1 className="sr-only">Hear about new DuoStrick games</h1>
      <Newsletter />
      <p className="lead" style={{ marginTop: "2rem", maxWidth: "40rem" }}>{NEWSLETTER_ON ? "Emails go out only when there is something to play. " : ""}Everything we announce is also in the <Link href="/news" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>news</Link>, so you won&apos;t miss a thing if you just drop by.</p>
    </div>
  );
}
