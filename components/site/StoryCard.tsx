import Image from "next/image";
import Link from "next/link";
import Flying from "./Flying";
import { formatDate } from "../../lib/postUtils";

export interface Story { href: string; title: string; text: string; date: string; label: string; image: string; alt: string }

/** One news item or blog post. `first` is the large one on top of a list. */
export default function StoryCard({ story, first }: { story: Story; first?: boolean }) {
  const T = first ? "h2" : "h3";
  return (
    <article className={`story ${first ? "first" : ""}`}>
      <Flying of={story.href}><Link href={story.href} className={`shot ${story.href.startsWith("/blog") ? "banner" : ""}`} tabIndex={-1} aria-hidden="true"><Image src={story.image} alt="" fill sizes={first ? "(max-width: 900px) 100vw, 720px" : "(max-width: 700px) 100vw, 410px"} priority={first} /></Link></Flying>
      <div>
        <p className="meta">{story.label}, <time dateTime={story.date}>{formatDate(story.date)}</time></p>
        <T><Link href={story.href}>{story.title}</Link></T>
        <p className="line">{story.text}</p>
      </div>
    </article>
  );
}
