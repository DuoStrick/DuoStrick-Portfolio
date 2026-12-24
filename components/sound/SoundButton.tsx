"use client";
import { useSyncExternalStore } from "react";
import { listenSound, soundOn, toggleSound } from "./store";

/** Round in the menu bar, or a pill with words on the first picture. */
export default function SoundButton({ words = false }: { words?: boolean }) {
  const on = useSyncExternalStore(listenSound, soundOn, () => false);
  return (
    <button type="button" data-sound className={words ? "btn btn-plain sound-pill" : "sound-round"} aria-pressed={on} aria-label={words ? undefined : "Sound"} title={words ? undefined : on ? "Turn the sound off" : "Turn the sound on"} onClick={toggleSound}>
      <span className={`bars${on ? " on" : ""}`} aria-hidden="true"><i /><i /><i /><i /></span>
      {words && (on ? "Sound is on" : "Turn sound on")}
    </button>
  );
}
