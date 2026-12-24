import type { ReactNode } from "react";
import { Wordmark } from "../brand/Logo";
import type { SceneId } from "../../data/film";

/** A picture that is loaded when its scene comes near (Film.tsx moves data-src to src). `tall` is the cut or the smaller size for upright phones. */
export function Late({ name, tall, className = "", now, soft, alt = "", d }: { name: string; tall?: boolean; className?: string; now?: boolean; /** Not urgent: may come after the first picture and the scripts */ soft?: boolean; alt?: string; d?: string }) {
  const src = name.startsWith("/") ? name : `/film/${name}.webp`, set = `/film/${name}-tall.webp`;
  return (
    <picture data-d={d} className={className}>
      {tall && <source media="(max-aspect-ratio: 4/5)" {...(now ? { srcSet: set } : { "data-srcset": set })} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} draggable={false} decoding="async" {...(now ? { src, fetchPriority: soft ? "low" as const : "high" as const } : { "data-src": src })} />
    </picture>
  );
}

export function HeroLayers() {
  return (
    <>
      <Late name="sky" tall now className="bg" d="sky" />
      <Late name="isl-castle" tall now soft className="isl castle" d="castle" />
      <Late name="isl-japan" tall now soft className="isl japan" d="japan" />
      <div className="hero-word" data-d="word"><Wordmark openD className="w-full h-auto" /></div>
      <Late name="isl-fair" tall now soft className="isl fair" d="fair" />
      <Late name="isl-candy" tall now soft className="isl candy" d="candy" />
      <Late name="clouds" now className="lowclouds" d="lowclouds" />
    </>
  );
}

const TILES = Array.from({ length: 9 }, (_, i) => i);
const STRIPS = Array.from({ length: 7 }, (_, i) => i);

const LAYERS: Record<SceneId, (image?: string) => ReactNode> = {
  islemend: () => (
    <>
      <Late name="sky" tall className="bg low" d="sky" />
      <Late name="isl-castle" tall className="isl far-a" d="far-a" />
      <Late name="isl-candy" tall className="isl far-b" d="far-b" />
      <Late name="nim" className="nim" d="nim" />
      <div className="farm" data-d="farm">
        <span className="farm-whole" data-d="whole" data-bg="/film/isl-farm.webp" />
        {TILES.map((i) => (
          <span key={i} className="tile" data-tile={i} style={{ left: `${(i % 3) * 33.333}%`, top: `${Math.floor(i / 3) * 33.333}%` }}>
            <span className="tile-card" />
            <span className="tile-art" data-bg="/film/isl-farm.webp" style={{ backgroundPosition: `calc(${(i % 3) * 50}% - ${(i % 3) * 0.5}px) calc(${Math.floor(i / 3) * 50}% - ${Math.floor(i / 3) * 0.5}px)` }} />
          </span>
        ))}
      </div>
      <Late name="clouds" className="lowclouds" d="lowclouds" />
    </>
  ),
  mailferry: () => (
    <>
      <Late name="lake" tall className="bg" d="lake" />
      <span className="glint g1" /><span className="glint g2" /><span className="glint g3" />
      <div className="pier" data-d="pier"><Late name="pier" /></div>
      <div className="boat" data-d="boat"><div className="bob"><Late name="boat" /></div><span className="wake" /></div>
      <Late name="letter" className="letter" d="letter" />
    </>
  ),
  nonoglow: () => (
    <>
      <Late name="town-dark" tall className="bg" />
      {STRIPS.map((i) => <Late key={i} name="town-lit" tall className={`bg strip s${i}`} d={`lit${i}`} />)}
      {/* the strips fade into each other, so one full picture closes the last gaps */}
      <Late name="town-lit" tall className="bg" d="lit7" />
      <span className="beam" data-d="beam" />
    </>
  ),
  slumbermoss: () => (
    <>
      <Late name="dawn" className="bg" />
      <div className="hill" data-d="hill">
        <Late name="hill" className="hill-moss" />
        <span className="hill-eye" data-d="eye" data-bg="/film/eyes.webp" />
        <Late name="dust" className="hill-dust" d="dust" />
        <Late name="brush" className="hill-brush" d="brush" />
      </div>
      <Late name="ground" className="ground" />
    </>
  ),
  pocket: () => (
    <>
      <Late name="garden" tall className="bg" d="garden" />
      <div className="phones">
        {(["arrowello", "bunny", "bambloo"] as const).map((g) => <span key={g} className={`phone ${g}`} data-d={g}><Late name={`phone-${g}`} /></span>)}
      </div>
    </>
  ),
  card: (image) => <Late name={image ?? "/games/islemend/wide.webp"} className="bg" d="card" />,
};
export const sceneLayers = (scene: SceneId, image?: string) => LAYERS[scene](image);
