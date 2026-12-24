/**
 * "New game" emails. The form posts straight to Buttondown (it asks people to confirm and handles leaving), so this site
 * stores no addresses. Set NEXT_PUBLIC_BUTTONDOWN_USER in Vercel to switch it on; until then people get the feed and
 * the store page instead of a form that goes nowhere.
 */
import { PLAY_DEV_URL } from "../../lib/studio";

const USER = process.env.NEXT_PUBLIC_BUTTONDOWN_USER;
export const NEWSLETTER_ON = Boolean(USER);

export default function Newsletter({ title = "Know when the next game is ready." }: { title?: string }) {
  return (
    <section className="letter-box" aria-labelledby="letter-title">
      <div>
        <h2 id="letter-title">{title}</h2>
        <p>{USER ? "One short email when a new game is out or a big update lands. Nothing else, and you can leave with one click." : "Follow along the way you like best. New games and updates show up here first."}</p>
      </div>
      {USER ? (
        <form action={`https://buttondown.com/api/emails/embed-subscribe/${USER}`} method="post" target="_blank" className="letter-form">
          <label htmlFor="nl-email">Your email</label>
          <div><input id="nl-email" type="email" name="email" required autoComplete="email" placeholder="name@example.com" /><button className="btn btn-sun" type="submit">Tell me</button></div>
          <p className="hint">You&apos;ll get an email to confirm. Your address is kept by Buttondown and used only for this. <a href="/privacy-policy">Privacy</a></p>
        </form>
      ) : (
        <ul className="letter-ways">
          <li><a className="btn btn-sun" href={PLAY_DEV_URL} target="_blank" rel="noopener">Follow us on Google Play</a></li>
          <li><a className="btn btn-plain" href="https://duostrick.itch.io" target="_blank" rel="noopener">Follow us on itch.io</a></li>
          <li><a className="btn btn-plain" href="/feed.xml">Add the news feed (RSS)</a></li>
        </ul>
      )}
    </section>
  );
}
