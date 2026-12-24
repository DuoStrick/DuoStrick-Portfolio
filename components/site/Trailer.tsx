"use client";
import { useEffect, useRef, useState } from "react";

/** A silent clip of the game. It plays while it is in view, stops outside it, and can be stopped by hand. */
export default function Trailer({ src, poster, name }: { src: string; poster: string; name: string }) {
  const ref = useRef<HTMLVideoElement>(null), held = useRef(false), [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current; if (!v) return; held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !held.current) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v); return () => io.disconnect();
  }, []);
  return (
    <div className="trailer">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} aria-label={`${name}, a short clip without sound`} />
      <button type="button" className="btn btn-plain btn-sm" onClick={() => { const v = ref.current!; held.current = !v.paused; if (v.paused) v.play().catch(() => {}); else v.pause(); }}>{on ? "Stop the clip" : "Play the clip"}</button>
    </div>
  );
}
