"use client";
import { useEffect, useRef, useState } from "react";
import { FORMS, type Form } from "../film/duo";
import Pair from "../film/Pair";

const STEPS: { form: Form; word: string }[] = [{ form: "d", word: "a D" }, { form: "umbrella", word: "an umbrella" }, { form: "boat", word: "a boat" }, { form: "sunset", word: "a sunset" }, { form: "mushroom", word: "a mushroom" }];

/** The logo as a small toy: press it and the two shapes become something else. */
export default function Shapes() {
  const [n, set] = useState(0); const box = useRef<HTMLSpanElement>(null); const { form, word } = STEPS[n];
  useEffect(() => { const b = box.current; if (!b) return; (["stick", "dome"] as const).forEach((k) => { const [x, y, turn, size] = FORMS[form][k], e = b.querySelector<HTMLElement>(`[data-piece="${k}"]`)!; e.style.transform = `translate3d(${x * 100}px,${y * 100}px,0) rotate(${turn}deg) scale(${size})`; e.querySelector<HTMLElement>("[data-eye]")!.style.transform = `rotate(${-turn}deg)`; }); }, [form]);
  return (
    <button type="button" className="shapes" onClick={() => set((n + 1) % STEPS.length)}>
      <span className="shapes-stage" aria-hidden="true"><span className="shapes-pair" ref={box}><Pair /></span></span>
      <span className="shapes-word">Two shapes. Right now they are <strong aria-live="polite">{word}</strong>. <span className="shapes-hint">Press them.</span></span>
    </button>
  );
}
