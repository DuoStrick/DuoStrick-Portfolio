"use client";
import { useState } from "react";
import StoryCard, { type Story } from "./site/StoryCard";

/** All posts are in the page; the buttons only hide the ones you didn't ask for. */
export default function BlogFilters({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState("All"), kinds = ["All", ...new Set(stories.map((s) => s.label))];
  return (
    <>
      {kinds.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Show only">
          {kinds.map((k) => <button key={k} type="button" className="btn btn-sm" aria-pressed={active === k} onClick={() => setActive(k)} style={active === k ? { background: "var(--fg)", color: "var(--bg)" } : { background: "var(--btn-light-bg)" }}>{k}</button>)}
        </div>
      )}
      <div className="stories">{stories.filter((s) => active === "All" || s.label === active).map((s) => <StoryCard key={s.href} story={s} />)}</div>
    </>
  );
}
