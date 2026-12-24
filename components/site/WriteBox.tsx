"use client";
import { useState } from "react";

/**
 * Write here, send from your own email. The address is on no page: it is put together only when a button is pressed,
 * which also keeps it away from programs that collect addresses. To change it, change these two parts.
 */
const TO = ["bharadiyabhargav2002", "gmail.com"];

const TOPICS = [
  { name: "A problem", subject: "Something is broken", hint: "Which game or app is it, on which phone or browser, and what happened just before?" },
  { name: "An idea", subject: "An idea for DuoStrick", hint: "A game you wish existed, or something we could do better." },
  { name: "A hard level", subject: "I'm stuck on a level", hint: "Which game and which level? Tell us what you tried." },
  { name: "Press or business", subject: "Press or business", hint: "Who are you, and what do you need from us?" },
];

export default function WriteBox() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const to = () => TO.join("@"), subject = encodeURIComponent(topic.subject), body = encodeURIComponent(text.replace(/\r?\n/g, "\r\n"));
  const mail = () => { location.href = `mailto:${to()}?subject=${subject}&body=${body}`; setSent(true); };
  const gmail = () => { open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to())}&su=${subject}&body=${body}`, "_blank", "noopener"); };

  return (
    <form className="write-box" onSubmit={(e) => { e.preventDefault(); mail(); }}>
      <fieldset>
        <legend>What is it about?</legend>
        <div className="picks">{TOPICS.map((t) => (
          <label key={t.name}><input type="radio" name="topic" checked={t === topic} onChange={() => setTopic(t)} /><span>{t.name}</span></label>
        ))}</div>
      </fieldset>
      <label className="msg" htmlFor="message">Your message</label>
      <textarea id="message" rows={6} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)} placeholder={topic.hint} />
      <div className="ways">
        <button type="submit" className="btn btn-sun btn-big">Open in my email app</button>
        <button type="button" className="btn btn-light btn-big" onClick={gmail}>Open in Gmail</button>
      </div>
      <p className="note" role="status">{sent ? "Your email app should be open now. If nothing happened, try Gmail." : "Your message opens ready to send. You can add a screenshot there."}</p>
      <noscript><p className="note">This form needs JavaScript. You can also reach us from our Google Play page.</p></noscript>
    </form>
  );
}
