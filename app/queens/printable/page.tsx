import Sheets from "../../../components/queens/Sheets";
import "../../../components/queens/queens.css";
import { pageMeta } from "../../../lib/meta";
import { QUEENS, QueensData, QueensEnd } from "../../../lib/queens/pages";

export const metadata = pageMeta({
  title: "Printable Queens Puzzles With Answers (Free PDF)",
  description: "Print free queens puzzles from 5×5 to 10×10, four or six on a page, with answers on a second page. In colour or black and white, or save them as a PDF.",
  path: "/queens/printable", plain: true,
});

const FAQ = [
  { q: "How do I get a PDF?", a: "Press Print or save as PDF, and choose Save as PDF as the printer. It works on phones and computers." },
  { q: "Can I use them in class?", a: "Yes. Print as many copies as you like for a class, a club or a waiting room. Please don't sell them." },
  { q: "Can I print the same sheet again?", a: "Yes. Each sheet has a size and a number, and the same number always gives the same puzzles. The address of the page has both in it, so you can also send it to someone." },
  { q: "Do they work in black and white?", a: "Yes. Thick lines show where one area ends and the next begins, so the colours are only a help. Tick Black and white to save ink." },
];

export default function QueensPrintablePage() {
  return (
    <div className="wrap">
      <QueensData path="/queens/printable" name={QUEENS[2].name} text={QUEENS[2].text} faq={FAQ} />
      <Sheets><h1>Printable queens puzzles</h1><p>Pick a size and print. Every puzzle has exactly one answer, and nobody has to guess.</p></Sheets>
      <div className="qmore"><QueensEnd path="/queens/printable" faq={FAQ} from="queens_printable" /></div>
    </div>
  );
}
