/**
 * The two shapes of the logo as travellers. They can stand together in different ways: as the D, an umbrella, a boat,
 * the sun going down, a mushroom. Units: 1 = the height of the D.
 */
export type Form = "d" | "umbrella" | "boat" | "sunset" | "mushroom" | "jump";
type Part = [x: number, y: number, turn: number, size: number];
export const FORMS: Record<Form, { stick: Part; dome: Part }> = {
  d:        { stick: [-0.303, 0, 0, 1],       dome: [0.154, 0, 0, 1] },
  umbrella: { stick: [0, 0.2, 0, 0.82],       dome: [0, -0.36, -90, 1.06] },
  boat:     { stick: [-0.04, -0.3, 4, 0.86],  dome: [0, 0.3, 90, 1.06] },
  sunset:   { stick: [0, 0.33, 90, 1.1],      dome: [0, -0.06, -90, 0.8] },
  mushroom: { stick: [0, 0.24, 0, 0.6],       dome: [0, -0.14, -90, 1] },
  jump:     { stick: [-0.5, -0.1, -28, 1],    dome: [0.42, -0.24, 24, 1] },
};
/** One moment on the way: when (in screens scrolled), where (share of the screen), how large (share of its height) */
export interface Stop { p: number; x: number; y: number; s: number; form: Form; hop?: number }

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => k * k * (3 - 2 * k);
export function poseAt(stops: Stop[], p: number) {
  let i = 0; while (i < stops.length - 1 && stops[i + 1].p <= p) i++;
  const a = stops[i], b = stops[i + 1] ?? a, raw = b === a ? 0 : Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))), k = ease(raw);
  const A = FORMS[a.form], B = FORMS[b.form], part = (m: Part, n: Part): Part => [mix(m[0], n[0], k), mix(m[1], n[1], k), mix(m[2], n[2], k), mix(m[3], n[3], k)];
  /* while they change form they fly a little apart, so that it reads as a jump and not as a morph */
  const open = a.form === b.form ? 0 : Math.sin(Math.PI * k) * 0.22;
  const stick = part(A.stick, B.stick), dome = part(A.dome, B.dome); stick[0] -= open; dome[0] += open;
  return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) - Math.sin(Math.PI * k) * (b.hop ?? 0), s: mix(a.s, b.s, k), stick, dome };
}
