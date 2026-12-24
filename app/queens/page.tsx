import Play from "../../components/queens/Play";
import "../../components/queens/queens.css";
import { pageMeta } from "../../lib/meta";
import { QUEENS, QueensData, QueensEnd } from "../../lib/queens/pages";

export const metadata = pageMeta({
  title: "Queens Puzzle Online: Unlimited, Free, No Sign-Up",
  description: "Play queens puzzles online for free. A new puzzle every day and as many extra ones as you like, from 5×5 to 10×10, with hints that explain each step.",
  path: "/queens", plain: true,
});

const FAQ = [
  { q: "Is there a limit on how many I can play?", a: "No. There is one puzzle for each day, and next to it more than 19,000 others in six sizes. All of them are free, with no account." },
  { q: "Do I ever have to guess?", a: "No. Every puzzle here has exactly one answer, and each one was checked by a program that only uses logic. If you're stuck, press Hint: it shows the next step and says why it is certain." },
  { q: "Why bunnies and not queens?", a: "The rules are the same. Our Android game Bunny Queens uses bunnies, so they moved in here too. Think of each bunny as a queen that only reaches the squares right around it, plus its row and column." },
  { q: "Which size should I start with?", a: "Take 5×5 or 6×6 to learn the rules. The 8×8 board is the size of the daily puzzle. 9×9 and 10×10 often need several colours looked at together." },
  { q: "I finished today's puzzle on LinkedIn. Is this the same game?", a: "The rules are the same: one piece in every row, column and colour, and none may touch. The puzzles are our own, and we have nothing to do with LinkedIn. You can play as many as you like in a day." },
  { q: "Does it remember my puzzle?", a: "Yes, in this browser. Close the page and come back later, and your board is as you left it. Nothing is sent to us." },
];

const LIGHT = "#8cc4f7", SUN = "#ffe07a", PINK = "#f9a9bd", INK = "#1b1140";
/** A small board: which squares are lit, and where the bunnies sit. */
function Mini({ fill, at, bad }: { fill: (r: number, c: number) => string; at: [number, number][]; bad?: boolean }) {
  return (
    <svg viewBox="-1 -1 102 102" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={(i % 4) * 25} y={Math.floor(i / 4) * 25} width="25" height="25" fill={fill(Math.floor(i / 4), i % 4)} stroke={INK} strokeOpacity="0.25" />)}
      <rect width="100" height="100" fill="none" stroke={INK} strokeWidth="2.500" rx="2" />
      {at.map(([r, c]) => <image key={`${r}${c}`} href={`/queens/${bad ? "sad" : "bunny"}.webp`} x={c * 25 + 2} y={r * 25 + 2} width="21" height="21" />)}
    </svg>
  );
}

export default function QueensPage() {
  return (
    <div className="wrap">
      <QueensData path="/queens" name={QUEENS[0].name} text={QUEENS[0].text} faq={FAQ} />
      <Play><h1>Queens puzzle</h1><p>Put one bunny in every row, every column and every colour. Bunnies never touch, not even at a corner.</p></Play>
      <div className="qmore">
        <section>
          <h2 className="display-2">The rules in four pictures</h2>
          <div className="qrules">
            <div><Mini fill={(r) => (r === 1 ? LIGHT : "#eceffc")} at={[[1, 2]]} /><p><strong>One in every row.</strong> The rest of its row stays empty.</p></div>
            <div><Mini fill={(_, c) => (c === 2 ? SUN : "#eceffc")} at={[[1, 2]]} /><p><strong>One in every column.</strong> The rest of its column stays empty too.</p></div>
            <div><Mini fill={(r, c) => (r + c < 3 ? PINK : r > 1 && c < 3 ? SUN : LIGHT)} at={[[0, 1], [2, 2], [1, 3]].slice(0, 2) as [number, number][]} /><p><strong>One in every colour.</strong> A colour is the area inside a thick line.</p></div>
            <div><Mini bad fill={() => "#eceffc"} at={[[1, 1], [2, 2]]} /><p><strong>They never touch.</strong> Not side by side, and not at a corner like these two.</p></div>
          </div>
        </section>
        <section className="split">
          <h2 className="display-2">Three first moves</h2>
          <div className="prose">
            <p><strong>Look for the smallest colour.</strong> A colour with one or two squares nearly tells you where its bunny is.</p>
            <p><strong>Look for a colour in one line.</strong> If all its squares are in the same row, its bunny is in that row. Cross out the other colours there.</p>
            <p><strong>Look at the corners around a colour.</strong> A bunny that would block every square of another colour can&apos;t be right, so that square gets a cross.</p>
            <p>Tap a square once for a cross and twice for a bunny. Draw over several squares to cross them all out.</p>
          </div>
        </section>
        <QueensEnd path="/queens" faq={FAQ} from="queens_play" />
      </div>
    </div>
  );
}
