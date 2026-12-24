import Image from "next/image";
import Link from "next/link";
import { PLAY_DEV_URL } from "../../lib/studio";

/** The yellow box near the end of the home and news pages. */
export default function ContactBox() {
  return (
    <section className="letter-box" aria-labelledby="letter-title">
      <div>
        <h2 id="letter-title">Got an idea? Stuck on a level?</h2>
        <p>Tell us. We read every message, and a good idea can end up in a game.</p>
        <div className="letter-ways">
          <Link className="btn btn-sun" href="/contact">Contact us</Link>
          <a className="btn btn-plain" href={PLAY_DEV_URL} target="_blank" rel="noopener">See us on Google Play</a>
        </div>
      </div>
      <Image src="/film/boat.webp" alt="" width={520} height={390} sizes="(min-width: 900px) 30rem, 80vw" />
    </section>
  );
}
