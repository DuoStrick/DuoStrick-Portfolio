import Image from "next/image";
import Link from "next/link";
import { toolUrl, type WebGame } from "../../data/webgames";
import { getGames } from "../../lib/catalog";
import { webGameSchema } from "../../lib/gameSchema";
import { FaqList, JsonLd } from "../ui";
import Flying from "./Flying";
import GameCard from "./GameCard";
import { ANDROID_LOOK } from "../../lib/catalog";
import StoryCard, { type Story } from "./StoryCard";
import Trailer from "./Trailer";

export function MoreGames({ not }: { not: string }) {
  const all = getGames(), at = all.findIndex((g) => g.id === not), browser = all.filter((g) => g.platform === "browser" && g.id !== not);
  const next = [0, 1, 2].map((k) => browser[(Math.max(0, at) + k) % browser.length]);
  return (
    <section className="section"><div className="wrap">
      <div className="sec-head"><h2 className="display-2">Play another one</h2><Link href="/games" className="btn btn-light">All games</Link></div>
      <div className="shelf">{next.map((g) => <GameCard key={g.id} game={g} look={ANDROID_LOOK[g.id]} />)}</div>
    </div></section>
  );
}

export function Stories({ name, stories }: { name: string; stories: Story[] }) {
  if (!stories.length) return null;
  return (
    <section className="section" style={{ paddingBottom: 0 }}><div className="wrap">
      <h2 className="display-2" style={{ marginBottom: "2rem" }}>{`More about ${name}`}</h2>
      <div className="stories">{stories.map((s) => <StoryCard key={s.href} story={s} />)}</div>
    </div></section>
  );
}

export default function WebGamePage({ game: g, stories }: { game: WebGame; stories: Story[] }) {
  const dir = `/games/${g.id}`;
  return (
    <>
      <JsonLd data={webGameSchema(g)} />
      <div className="game" style={{ ["--gbg" as string]: g.look.bg }}>
        <header className="game-top">
          <div className="glow" aria-hidden="true"><Image src={`${dir}/card.webp`} alt="" width={64} height={36} /></div>
          <div className="wrap">
            <Flying of={dir}><Image src={`${dir}/wide.webp`} alt={g.alt} width={1600} height={900} sizes="(max-width: 1000px) 100vw, 760px" className="poster" priority /></Flying>
            <div>
              <nav className="crumbs" aria-label="Breadcrumb"><Link href="/games">All games</Link><span aria-hidden="true">/</span><span>{g.genre}</span></nav>
              <h1><span className="name">{g.name}</span>{g.headline}</h1>
              <div className="acts"><a href={g.url} className="btn btn-sun btn-big">Play {g.name}</a>{(g.also ?? []).map((a) => <a key={a.url} href={a.url} target="_blank" rel="noopener" className="btn btn-plain btn-big">On {a.name}</a>)}</div>
              <p className="note">Free, in your browser. No download, no account.</p>
            </div>
          </div>
        </header>
        <div className="wrap game-body">
          <section className="game-story">
            <p className="big">{g.story}</p>
            {g.video ? <Trailer src={`${dir}/play.mp4`} poster={`${dir}/1.webp`} name={g.name} /> : <Image src={`${dir}/1.webp`} alt={g.shots[0]} width={1280} height={720} className="still" sizes="(max-width: 900px) 100vw, 680px" />}
          </section>
          <section className="game-part">
            <h2>How it works</h2>
            <ol className="steps">{g.how.map((h) => <li key={h}>{h}</li>)}</ol>
          </section>
          <section className="game-part">
            <h2>A look inside</h2>
            <div className="reel">{g.shots.map((s, i) => ({ s, i })).slice(g.video ? 0 : 1).map(({ s, i }) => <figure key={s}><Image src={`${dir}/${i + 1}.webp`} alt={s} width={960} height={540} sizes="(max-width: 700px) 100vw, 560px" /><figcaption>{s}</figcaption></figure>)}</div>
          </section>
          <section className="game-part split">
            <div className="side"><h2>In short</h2><dl className="facts mt-6">{g.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<div><dt>Your data</dt><dd><a href={`${g.url}privacy/`}>Privacy policy</a></dd></div></dl></div>
            <div className="side"><h2>Questions</h2><div className="mt-6"><FaqList items={g.faq} openFirst /></div></div>
          </section>
          {g.tools.length > 0 && (
            <section className="game-part">
              <h2>Free extras</h2>
              <ul className="tool-list mt-6">{g.tools.map((t) => <li key={t.path}><a href={toolUrl(g, t.path)}><strong>{t.name}</strong><span>{t.text}</span></a></li>)}</ul>
            </section>
          )}
          <div className="acts" style={{ marginTop: "4rem" }}><a href={g.url} className="btn btn-sun btn-big">Play {g.name}</a></div>
        </div>
      </div>
      <Stories name={g.name} stories={stories} />
      <MoreGames not={g.id} />
    </>
  );
}
