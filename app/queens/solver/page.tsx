import Solver from "../../../components/queens/Solver";
import "../../../components/queens/queens.css";
import { pageMeta } from "../../../lib/meta";
import { QUEENS, QueensData, QueensEnd } from "../../../lib/queens/pages";

export const metadata = pageMeta({
  title: "Queens Puzzle Solver: Next Step or Full Answer",
  description: "Stuck on a queens puzzle? Paint your board, 5×5 to 10×10, and see the next step with the reason for it, or the whole answer. Free, in your browser.",
  path: "/queens/solver", plain: true,
});

const FAQ = [
  { q: "How do I enter my puzzle?", a: "Choose the size, pick a colour and draw over its squares with your finger or mouse. Then take the next colour. The colours don't have to match your puzzle, only the shapes do." },
  { q: "Can I see just one step?", a: "Yes. Press First step, and then Next step for as long as you want. Each step lights up the squares it is about and says in one sentence why it is certain." },
  { q: "It says there is no answer. What now?", a: "One square almost always has the wrong colour. Compare the edges between the colours with your puzzle; the thick lines make that easy." },
  { q: "What if there is more than one answer?", a: "A proper queens puzzle has one answer. If the solver finds more, it tells you and shows one of them. Check the board for a square with the wrong colour." },
  { q: "Does it solve Star Battle too?", a: "Star Battle with one star in each row, column and area has the same rules, so yes. Boards with two or three stars are not supported." },
];

export default function QueensSolverPage() {
  return (
    <div className="wrap">
      <QueensData path="/queens/solver" name={QUEENS[1].name} text={QUEENS[1].text} faq={FAQ} />
      <Solver><h1>Queens puzzle solver</h1><p>Copy your board by painting it. Then take one step at a time, each with its reason, or see the whole answer.</p></Solver>
      <div className="qmore">
        <section className="split">
          <h2 className="display-2">What the solver looks for</h2>
          <div className="prose">
            <p>It tries the easy ideas first, the way a person would.</p>
            <ol>
              <li><strong>One square left.</strong> A row, column or colour with a single free square gets its queen.</li>
              <li><strong>A colour in one line.</strong> If a colour only has squares in one row, no other colour can use that row.</li>
              <li><strong>A line of one colour.</strong> If a row only has squares of one colour, that colour&apos;s queen is in that row.</li>
              <li><strong>A square that blocks too much.</strong> If a queen there would leave some colour without a place, the square gets a cross.</li>
              <li><strong>Colours that share lines.</strong> If two colours only fit in the same two rows, those rows are full, and the others stay out.</li>
            </ol>
          </div>
        </section>
        <QueensEnd path="/queens/solver" faq={FAQ} from="queens_solver" />
      </div>
    </div>
  );
}
