import { CORAL, DOME, INK, STICK, SUN } from "../brand/Logo";

/** The two shapes as separate pieces that can be moved. The eyes stay upright and blink. */
function Eye({ x, y, look }: { x: string; y: string; look?: boolean }) {
  return (
    <span className="eye" data-eye="" style={{ left: x, top: y }}>
      <svg viewBox="-60 -60 120 120"><circle r="60" fill="#fff" /><circle className={look ? "pupil" : undefined} cx="14" cy="6" r="34" fill={INK} /><circle className={look ? "pupil" : undefined} cx="26" cy="-7" r="10" fill="#fff" /></svg>
    </span>
  );
}
export default function Pair() {
  return (
    <>
      <span className="piece stick" data-piece="stick">
        <svg viewBox="0 0 176 700"><path d={STICK} fill={CORAL} /><path d="M34 88a54 54 0 0 1 54-54v632a54 54 0 0 1-54-54Z" fill="#ff8a63" opacity=".55" /></svg>
        <Eye x="50%" y="35%" look />
      </span>
      <span className="piece dome" data-piece="dome">
        <svg viewBox="216 0 384 700"><path d={DOME} fill={SUN} /><path d="M250 0a350 350 0 0 1 350 350c0 34-5 66-14 97C560 220 430 70 216 34a34 34 0 0 1 34-34Z" fill="#ffd968" opacity=".7" /></svg>
        <Eye x="31%" y="35%" look />
      </span>
    </>
  );
}
