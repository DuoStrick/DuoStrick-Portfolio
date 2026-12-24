"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Flying from "./Flying";
import type { GameCardData } from "../../lib/catalog";

/** A browser game's whole picture flies to its page; of an Android game only the icon does. */
const Poster = ({ game, children }: { game: GameCardData; children: React.ReactElement }) => (game.platform === "browser" ? <Flying of={`/games/${game.id}`}>{children}</Flying> : children);

/** A browser game as a poster. With a mouse, the picture starts to play when you point at it. */
export default function GameCard({ game, big, look, priority }: { game: GameCardData; big?: boolean; look?: string; priority?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const start = (e: React.PointerEvent) => { const v = video.current; if (!v || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return; if (!v.src) v.src = game.video!; v.play().then(() => v.classList.add("on"), () => {}); };
  const stop = () => { const v = video.current; if (v) { v.classList.remove("on"); v.pause(); } };
  return (
    <article className={`game-card ${game.platform} ${big ? "big" : ""}`} onPointerEnter={start} onPointerLeave={stop}>
      <Poster game={game}><Link href={`/games/${game.id}`} className="shot" style={look ? { background: look } : undefined} tabIndex={-1} aria-hidden="true">
        {game.platform === "browser" ? (
          <>
            <Image src={game.image} alt="" fill sizes={big ? "(max-width: 700px) 100vw, 620px" : "(max-width: 700px) 100vw, 410px"} priority={priority} />
            {game.video && <video ref={video} muted loop playsInline preload="none" />}
          </>
        ) : <Flying of={`/games/${game.id}`}><Image src={game.image} alt="" width={132} height={132} className="app-icon" /></Flying>}
</Link></Poster>
      <div className="about">
        <h3><Link href={`/games/${game.id}`}>{game.name}</Link></h3>
        <p className="genre">{game.genre}</p>
        <p className="line">{game.line}</p>
        <a href={game.play} className="go" {...(game.platform === "android" ? { target: "_blank", rel: "noopener" } : {})}>{game.platform === "browser" ? `Play ${game.name}` : "Get it on Play"}</a>
      </div>
    </article>
  );
}
