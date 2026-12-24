"use client";
import { useId, useState } from "react";

export interface FaqEntry { q: string; a: string }

/** While the answer above closes, the pressed question moves up. It stops below the menu bar instead of sliding out of sight. */
function keepInView(button: HTMLElement) {
  const least = Math.min(button.getBoundingClientRect().top, 110), end = performance.now() + 420;
  const step = () => { const off = button.getBoundingClientRect().top - least; if (off < -0.5) scrollBy({ top: off, behavior: "instant" }); if (performance.now() < end) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/** Questions and answers. One is open at a time: opening the next closes the last, both at the same speed. Without JavaScript all answers show. */
export default function FaqList({ items, openFirst = false }: { items: FaqEntry[]; openFirst?: boolean }) {
  const [open, setOpen] = useState(openFirst ? 0 : -1), id = useId();
  return (
    <div className="hairline">
      {items.map(({ q, a }, i) => (
        <div key={q} className={`faq-item${open === i ? " is-open" : ""}`}>
          <h3>
            <button type="button" id={`${id}q${i}`} aria-expanded={open === i} aria-controls={`${id}a${i}`} onClick={(e) => { keepInView(e.currentTarget); setOpen(open === i ? -1 : i); }}>
              <span className="min-w-0">{q}</span>
              <span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span>
            </button>
          </h3>
          <div className="answer-fold" id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`}><div><p className="answer">{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
