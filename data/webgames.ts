/**
 * The browser games. One entry makes the game's page (/games/<id>), its card, its search data, its place in the
 * sitemap, the feed for AI assistants and the "tools and printables" page.
 * Pictures: node tools/game-media.mjs <id>  ->  public/games/<id>/
 */
export interface WebGame {
  id: string;
  name: string;
  genre: string;
  /** Where it is played */
  url: string;
  /** Other places it can be played */
  also?: { name: string; url: string }[];
  /** ISO date it went live */
  released: string;
  /** One line on the card */
  line: string;
  /** Big line on its page */
  headline: string;
  story: string;
  how: string[];
  facts: [string, string][];
  faq: { q: string; a: string }[];
  /** Free pages that belong to the game. `kind` groups them on /puzzle-tools */
  tools: { kind: "solve" | "make" | "print" | "learn" | "play"; name: string; text: string; path: string }[];
  /** Page colours: background, text on it, and the button */
  look: { bg: string; ink: string; button: string; buttonInk: string };
  /** What the main picture shows, for people who can't see it */
  alt: string;
  shots: string[];
  video: boolean;
  seoTitle: string;
  seoDescription: string;
  /** Blog and news tags that belong to this game */
  tags: string[];
}

const night = { ink: "#ffffff", button: "#ffc42e", buttonInk: "#1b1140" };

export const WEB_GAMES: WebGame[] = [
  {
    id: "islemend", name: "Islemend", genre: "Swap jigsaw", url: "https://islemend.pages.dev/", also: [{ name: "itch.io", url: "https://duostrick.itch.io/islemend" }], released: "2026-12-23",
    line: "Swap the tiles and put the broken sky islands back together.",
    headline: "The storm broke the islands. You mend them.",
    story: "One crack of thunder, and the sky islands break into tiles. Help Nim, who travels by balloon, put 39 islands back together: a windmill farm, a tiny airport, a candy factory and, at the very end, the lighthouse.",
    how: ["Drag a tile onto another place and the two swap.", "Tiles that belong together snap, and from then on they move as one piece.", "Finish the island and it floats back into Nim's sky."],
    facts: [["Levels", "90, from 6 tiles to 42"], ["Every day", "A new island"], ["Timer", "None"], ["Stuck?", "Undo, and help that arrives by itself"]],
    faq: [
      { q: "Is Islemend a normal jigsaw?", a: "Almost. The tiles are square and always lie on the board, and you swap two of them instead of searching a pile. That makes it quick to play on a phone, but the big islands with 42 tiles still take a while." },
      { q: "Can I use my own photo?", a: "Yes. The photo puzzle maker turns any picture into a swap puzzle with 9 to 48 tiles. The photo never leaves your device." },
    ],
    tools: [
      { kind: "make", name: "Photo puzzle maker", text: "Turn your own picture into a swap puzzle, or print it to cut out.", path: "photo-puzzle/" },
      { kind: "print", name: "Printable picture puzzles", text: "39 painted islands to cut and place, with 9, 20 or 42 tiles.", path: "printable-picture-puzzles/" },
      { kind: "learn", name: "How to play Islemend", text: "The rules in pictures, and seven tips for big islands.", path: "how-to-play/" },
    ],
    look: { bg: "#2f7fb5", ...night }, alt: "A farm island in the sky with three tiles out of place, next to a boy in a striped balloon",
    shots: ["A new island, still in 24 loose tiles", "Two tiles join and move as one", "The island is nearly whole", "The finished park island"], video: true,
    seoTitle: "Islemend: free swap jigsaw puzzle game in your browser", seoDescription: "Swap tiles to mend 39 broken sky islands. A free picture puzzle with 90 levels, a new island every day and no timer. Watch the trailer and play in your browser.",
    tags: ["islemend", "jigsaw"],
  },
  {
    id: "mailferry", name: "Mailferry", genre: "TriPeaks solitaire", url: "https://mailferry.pages.dev/", released: "2026-12-23",
    line: "Play solitaire to cross the lake, and find out who one old letter is for.",
    headline: "One old letter, and no address left on it.",
    story: "Nell runs the last mail boat on the lake. In her bag is a letter that never arrived, and the address has washed off. Play ten hands of cards, watch the film between them, and find out who has been waiting.",
    how: ["Tap a card that is one higher or one lower than the card in your hand.", "No card fits? Take a new one from the pile.", "Clear the table and the letter is delivered."],
    facts: [["Hands", "10 in the story, 112 more after it"], ["Seasons", "Summer, autumn, snow and spring"], ["Fair", "Every hand can be won"], ["Stuck?", "The game says when a hand can't be won any more"]],
    faq: [
      { q: "What are the rules of TriPeaks solitaire?", a: "You clear three overlapping peaks of cards. A card can go if it is exactly one higher or one lower than the card in your hand, whatever its suit. Ace and king also fit next to each other." },
      { q: "Can every hand be won?", a: "Yes. Every hand is checked before you get it. If you take a turn that makes it impossible, the game tells you, and you can undo." },
    ],
    tools: [
      { kind: "play", name: "Endless TriPeaks", text: "Hand after hand without the story: easy, medium or hard, always winnable.", path: "tripeaks/" },
      { kind: "learn", name: "How to play TriPeaks", text: "The rules, one hand step by step, and which habits win more.", path: "how-to-play-tripeaks/" },
    ],
    look: { bg: "#3f6b63", ...night }, alt: "A girl in a yellow coat on a small mail boat waves a letter to a bear, a red panda and a turtle on a dock",
    shots: ["The cards lie on the water, the boat waits", "One higher or one lower", "The last card of the table", "Every letter of this pier is delivered"], video: true,
    seoTitle: "Mailferry: TriPeaks solitaire with a story, free to play", seoDescription: "Free TriPeaks solitaire on the last mail boat of the lake. Ten story hands, 112 more through four seasons, and every hand can be won. Play in your browser.",
    tags: ["mailferry", "solitaire"],
  },
  {
    id: "nonoglow", name: "Nonoglow", genre: "Nonogram", url: "https://nonoglow.pages.dev/", released: "2026-12-23",
    line: "Every picture you solve switches a light back on in the town.",
    headline: "The town went dark. Solve it bright again.",
    story: "A storm puts out every light in a seaside town, and Mo's grandpa is still out in his boat. Solve a picture and the real thing appears and switches on: a lantern, a street lamp, a tram, and in the end the lighthouse.",
    how: ["The numbers beside each row and column say how many squares are lit in one go.", "Light the squares that are sure, and mark the ones that must stay dark.", "When every number fits, the picture turns into a real light in the town."],
    facts: [["Pictures", "146, drawn for this game"], ["Every day", "One picture, the same for everyone"], ["Guessing", "Never needed: each has one answer"], ["Timer", "None"]],
    faq: [
      { q: "What is a nonogram?", a: "A picture hidden in a grid, also known as picross or griddlers. The numbers beside the rows and columns tell you how many squares in a row are filled, and the picture appears as you work them out." },
      { q: "Is there one for complete beginners?", a: "Yes. The first pictures are 5 by 5 and the game shows you what the numbers mean. The largest ones are 15 by 15." },
    ],
    tools: [
      { kind: "solve", name: "Nonogram solver", text: "Type the numbers and see the picture, or go one step at a time with a reason for each.", path: "nonogram-solver/" },
      { kind: "make", name: "Nonogram maker", text: "Draw a picture, get the numbers, and send it to a friend as a puzzle.", path: "nonogram-maker/" },
      { kind: "print", name: "Printable nonograms", text: "Easy to hard, with an answer page.", path: "printable-nonograms/" },
      { kind: "learn", name: "How to solve nonograms", text: "Six ways to find a sure square, and one puzzle solved with you.", path: "how-to-play-nonograms/" },
    ],
    look: { bg: "#1f1a55", ...night }, alt: "A lighthouse shines over a hill of old houses at night, half of the windows are lit",
    shots: ["A picture appears in the dark window", "Lighting the first squares", "The town, one street brighter"], video: false,
    seoTitle: "Nonoglow: free nonogram game that lights up a town", seoDescription: "146 free nonograms with a story. Solve a picture puzzle and a light in the dark town switches on. One answer each, no guessing, no timer. Play in your browser.",
    tags: ["nonoglow", "nonogram"],
  },
  {
    id: "slumbermoss", name: "Slumbermoss", genre: "Calm growing game", url: "https://slumbermoss.pages.dev/", released: "2026-12-24",
    line: "Brush off the dust, let the moss grow, and see what wakes up.",
    headline: "You thought it was a hill.",
    story: "A small hill lies under a lot of pale dust. Rub it away and moss creeps over the clean ground. Moss makes dew, and dew buys wider brushes, seeds, rain and wind. When the whole place is green, something wakes up.",
    how: ["Rub the dust away with your finger or the mouse.", "Brush from green into bare ground to carry the moss with you.", "Spend the dew on brushes, daisies, ferns, bees and helpers."],
    facts: [["Story", "5 places, a few hours in all"], ["Every day", "A small sleeper waits"], ["Losing", "Not possible"], ["Purchases", "With dew only, and each can be undone"]],
    faq: [
      { q: "What kind of game is Slumbermoss?", a: "A calm growing game. You clean, plant and watch things spread at your own speed. There is nothing to lose, no timer and nothing to wait for before you can go on." },
      { q: "What is under the dust?", a: "That would spoil it. Small things turn up on the way, though, and they go into your picture book." },
    ],
    tools: [
      { kind: "print", name: "Colouring pages", text: "Eight sleepy creatures to print. They give away surprises from the game.", path: "colouring-pages/" },
      { kind: "learn", name: "Animal sizes side by side", text: "From ant to blue whale, all drawn to the same scale.", path: "animal-sizes/" },
      { kind: "learn", name: "How to play Slumbermoss", text: "Brushing, moss, dew and what to do when nothing moves.", path: "how-to-play/" },
    ],
    look: { bg: "#7d5f93", ...night }, alt: "A mossy green hill with daisies and one large amber eye looking at you",
    shots: ["A round hill under the dust", "The moss follows the brush", "Dew buys new things", "Almost green all over"], video: true,
    seoTitle: "Slumbermoss: a calm, cosy growing game in your browser", seoDescription: "Brush away the dust, grow moss and flowers, and find out what you are standing on. A free, calm game with no timer and nothing to lose. Play in your browser.",
    tags: ["slumbermoss", "cozy"],
  },
  {
    id: "purlpeak", name: "Purlpeak", genre: "Merge game", url: "https://purlpeak.pages.dev/", released: "2026-12-24",
    line: "Merge wool into warm things and dress every cold visitor on the mountain.",
    headline: "The last warm window on the mountain.",
    story: "An old alpaca keeps a wool shop on a snowed-in pass, and the visitors are cold. Two tufts make a ball of wool, two balls make a mitten, and so on up to a blanket. Hand it over and the visitor puts it on at once, giraffe scarf and all.",
    how: ["Put two of the same thing together and they become something warmer.", "The shelf is small, so choose what to join and what to keep.", "Give each visitor what they came for."],
    facts: [["Orders", "124 in 6 parts"], ["Every day", "A new order"], ["Energy", "None, so you never wait"], ["Undo", "Free"]],
    faq: [
      { q: "Does Purlpeak have an energy bar?", a: "No. There is no energy, no timer and there are no lives. You play as long as you like." },
      { q: "Can I get stuck?", a: "An order can fail if the shelf fills up, but the game says so at once, and undo is free." },
    ],
    tools: [
      { kind: "make", name: "Knitting chart maker", text: "Draw a small picture or load one, and print it as a stitch chart.", path: "knitting-chart-maker/" },
      { kind: "learn", name: "All merge chains", text: "What every thing in the shop is made of, with pictures.", path: "merge-chains/" },
      { kind: "learn", name: "How to play Purlpeak", text: "Baskets, tangles, tea, the sleeping cat and the dye pot.", path: "how-to-play/" },
    ],
    look: { bg: "#4e7390", ...night }, alt: "A knitted wool shop in the snow with an alpaca, a giraffe, an elephant and other knitted animals in front",
    shots: ["The giraffe needs a scarf", "Two hats on the shelf", "Merge the last two", "Everyone is warm"], video: true,
    seoTitle: "Purlpeak: a cosy merge game with no energy bar, free", seoDescription: "Merge wool into hats, scarves and blankets for the cold visitors of a mountain shop. 124 orders, no energy, no timer. A free cosy merge game for your browser.",
    tags: ["purlpeak", "merge"],
  },
  {
    id: "embersneeze", name: "Embersneeze", genre: "Water sort", url: "https://embersneeze.pages.dev/", released: "2026-12-23",
    line: "The village dragon has a cold. Sort the potions and brew the cure.",
    headline: "The dragon has a cold, so nobody has fire.",
    story: "Ember lights every lamp and oven in the village. Then Ember catches a cold, and out come bubbles, snow and flowers. No fire, no bread. Sort the potions to brew the cure, and then help 16 odd guests, from a frog who hiccups bubbles to a very small elephant.",
    how: ["Tap a bottle to pick it up, then tap where to pour.", "A colour only goes on the same colour, or into an empty bottle.", "When every bottle holds one colour, the brew is ready."],
    facts: [["Levels", "122, all of them can be solved"], ["Every day", "A new brew"], ["Colours", "Each has its own picture too"], ["Timer", "None"]],
    faq: [
      { q: "Can I play it if I can't tell colours apart?", a: "Yes. Every colour also has its own small picture, such as a star, a leaf or a fish, so you can play by shape." },
      { q: "Is every water sort level solvable?", a: "In Embersneeze, yes: each one is checked. In random puzzles that is not so. Our guide on how to solve water sort puzzles shows how often it goes wrong." },
    ],
    tools: [
      { kind: "solve", name: "Water sort solver", text: "Tap in the level you are stuck on and get every pour in order.", path: "water-sort-solver/" },
      { kind: "learn", name: "How to solve water sort", text: "Four habits that work, and two puzzles solved pour by pour.", path: "how-to-solve-water-sort-puzzles/" },
    ],
    look: { bg: "#6d4237", ...night }, alt: "A small blue dragon sneezes sweets over a village street, above a shelf of coloured bottles",
    shots: ["The potion shop, before the pouring", "Same colour on same colour", "Half of the shelf is sorted", "Ember feels a little better"], video: true,
    seoTitle: "Embersneeze: free water sort puzzle with a dragon", seoDescription: "Pour and sort the potions to cure a sneezing dragon. 122 water sort levels that can all be solved, a new one every day, no timer. Free in your browser.",
    tags: ["embersneeze", "water-sort"],
  },
  {
    id: "toyblink", name: "Toyblink", genre: "Find the difference", url: "https://toyblink.pages.dev/", released: "2026-12-23",
    line: "The lights blink and the toys have moved. What changed?",
    headline: "The lights blink. The toys have moved.",
    story: "It is Otto's first night as the watchman of an old toy shop. The lights flicker, and the duck looks the other way. The lamp is gone. The soldier stands on his head. Someone in here is awake.",
    how: ["Look at the shop before and after the lights blinked.", "Tap everything that is different.", "On a phone, pinch to look closer."],
    facts: [["Pictures", "105, in 13 rooms"], ["Every day", "A new picture"], ["Fair", "Changes are never tiny"], ["Timer", "None"]],
    faq: [
      { q: "How small are the differences?", a: "Never tiny, and never only a slightly different colour. If you can't find one, it is because you haven't looked there yet, not because it is hidden in two pixels." },
      { q: "Is it good for children?", a: "Yes. There is no timer, nobody loses, and after a few wrong taps the game offers help. There are also printable sheets for the classroom." },
    ],
    tools: [
      { kind: "solve", name: "Compare two pictures", text: "Add two pictures and see every difference marked. Nothing is uploaded.", path: "compare-two-pictures/" },
      { kind: "print", name: "Find the difference sheets", text: "New on every visit, in colour or to colour in, with answers.", path: "printable-find-the-difference/" },
      { kind: "learn", name: "How to play Toyblink", text: "The six kinds of pictures and five ways of looking.", path: "how-to-play/" },
    ],
    look: { bg: "#8a4f14", ...night }, alt: "A night guard with a torch looks at a toy duck, a red teddy bear and a blue robot on a shelf",
    shots: ["Before and after the lights blinked", "Two found, three to go", "The last one is on the right", "All five found"], video: true,
    seoTitle: "Toyblink: free find the difference game in a toy shop", seoDescription: "Spot what changed when the lights blinked. 105 find the difference pictures in 13 rooms, a new one every day, no timer and fair changes. Free in your browser.",
    tags: ["toyblink", "find-the-difference"],
  },
  {
    id: "knotbreeze", name: "Knotbreeze", genre: "Untangle", url: "https://knotbreeze.pages.dev/", released: "2026-12-23",
    line: "All the kites are tied in one big knot. Untangle them and let them fly.",
    headline: "One gust. Every kite in one knot.",
    story: "It is the night before the kite festival. One big gust ties every kite string together, and Pip's own kite is lost in the middle. Pull the strings apart, and each knot turns into its kite and flies away.",
    how: ["Drag a pin and its strings follow.", "A dashed red string still crosses another one. A solid green string is free.", "When nothing crosses any more, the kite is loose."],
    facts: [["Levels", "105"], ["Every day", "A new knot"], ["Moves", "No limit"], ["Extra", "Design your own kite with shells"]],
    faq: [
      { q: "Can every knot be untangled?", a: "In the game, yes. In general, no: some drawings always have a crossing, however you move them. We made a small page about why, with two to try." },
      { q: "Is there a trick to it?", a: "Move the pins with the most strings to the outside first, and give each pin only as many neighbours as it needs. The how-to page has five ways to find your next move." },
    ],
    tools: [
      { kind: "make", name: "Knot maker", text: "Draw an untangle puzzle, check that it can be solved, and share it.", path: "knot-maker/" },
      { kind: "learn", name: "Why some knots can't be untangled", text: "Planar graphs in plain words, with two to try.", path: "why-some-knots-cant-be-untangled/" },
      { kind: "learn", name: "How to solve untangle puzzles", text: "A small knot undone step by step.", path: "how-to-play/" },
    ],
    look: { bg: "#17849a", ...night }, alt: "Two children on a windy beach fly a colourful kite, next to a large ball of tangled kite strings",
    shots: ["Red strings still cross", "Half of them are free", "Two crossings left", "The knot was an owl kite"], video: true,
    seoTitle: "Knotbreeze: free untangle puzzle game with kites", seoDescription: "Drag the pins until no strings cross and set the kites free. 105 untangle puzzles, a new knot every day, no move limit. Free to play in your browser.",
    tags: ["knotbreeze", "untangle"],
  },
  {
    id: "marginfox", name: "Marginfox", genre: "Cryptogram", url: "https://marginfox.pages.dev/", released: "2026-12-23",
    line: "A little fox steals letters from the library. Crack the code to get them back.",
    headline: "Every night, letters go missing from the library.",
    story: "A little fox keeps taking letters out of the library's books. Follow it through nine short animated scenes, crack the coded lines, and find out why it does it.",
    how: ["Every letter has been swapped for another one.", "Tap a gap and pick the letter you think it is. It fills in everywhere that code appears.", "Start with short words. THE and AND are the easiest way in."],
    facts: [["Puzzles", "223 after the story"], ["Every day", "A new line"], ["Source", "Real lines from 16 classic books"], ["Timer", "None"]],
    faq: [
      { q: "What is a cryptogram?", a: "A sentence in a secret code where each letter always stands for the same other letter. You solve it by spotting short words, repeated letters and patterns." },
      { q: "Where do the lines come from?", a: "From 16 classic books such as Alice's Adventures in Wonderland, Sherlock Holmes and Pride and Prejudice. Each line was checked against the full text at Project Gutenberg." },
    ],
    tools: [
      { kind: "solve", name: "Cryptogram solver", text: "Paste a coded quote and get the most likely answer in seconds.", path: "cryptogram-solver/" },
      { kind: "make", name: "Cryptogram maker", text: "Write a message, get it in code, and send it as a puzzle.", path: "cryptogram-maker/" },
      { kind: "print", name: "Printable cryptograms", text: "Easy, medium or hard, large print, with answers.", path: "printable-cryptograms/" },
      { kind: "print", name: "Cryptograms from classic books", text: "Worksheets from 16 books, from Alice to Sherlock Holmes.", path: "books/" },
      { kind: "print", name: "Christmas cryptograms", text: "Nine for the family table, from A Christmas Carol and Little Women.", path: "christmas-cryptograms/" },
      { kind: "learn", name: "How to solve cryptograms", text: "Six steps that work, with letter counts from real books.", path: "how-to-solve-cryptograms/" },
    ],
    look: { bg: "#27306f", ...night }, alt: "A library in the snow at night with lit windows and a full moon",
    shots: ["The film begins at the library", "Cracking the first line", "Your shelf: Alice's Adventures in Wonderland"], video: false,
    seoTitle: "Marginfox: a free cryptogram game with a story", seoDescription: "Crack coded lines and follow a letter-stealing fox through a short film. 223 cryptograms from classic books and a new one every day. Free in your browser.",
    tags: ["marginfox", "cryptogram"],
  },
  {
    id: "alibilane", name: "Alibi Lane", genre: "Detective logic", url: "https://alibilane.pages.dev/", released: "2026-12-23",
    line: "Things vanish at number 9. Work out who was in which room, and when.",
    headline: "Who was where when the lights went out?",
    story: "Things keep vanishing at number 9. Read what people saw, put everyone in the right room at each hour, then press play and watch what really happened that evening.",
    how: ["Read the clues. Each one is about a person, a room or an hour.", "Tap a person, then the room they were in.", "When every clue has its tick, press play and watch the evening."],
    facts: [["Cases", "8 in the story, 120 more in 6 houses"], ["Every day", "One case, the same for everybody"], ["Fair", "Exactly one answer, no guessing"], ["Offline", "Works after the first visit"]],
    faq: [
      { q: "Is it like a logic grid puzzle?", a: "Yes, but you fill a doll's house instead of a table. You see people stand in rooms, which makes the clues much easier to picture." },
      { q: "What if I get stuck?", a: "Press the light bulb. It shows the next step you can work out and explains why it must be true." },
    ],
    tools: [
      { kind: "print", name: "Printable logic puzzles", text: "Classic grids and \"who was where\" cases in four levels, with answers.", path: "printable-logic-puzzles/" },
      { kind: "make", name: "Blank logic grids", text: "A full worked example, then a grid with your own words to print.", path: "logic-grid-puzzles/" },
      { kind: "learn", name: "How to play Alibi Lane", text: "What the clues mean, and tips for the hard cases.", path: "how-to-play/" },
    ],
    look: { bg: "#3a2170", ...night }, alt: "A doll's house cut open at night, with a cook, a lady in purple and other people in its rooms",
    shots: ["Every clue gets a tick when it fits", "The Corner House has eight cases", "The red kite vanished at 8"], video: false,
    seoTitle: "Alibi Lane: free detective logic puzzle game online", seoDescription: "Read the clues, put everyone in the right room and watch what really happened. 128 detective logic puzzles, one answer each, a new daily case. Free, no account.",
    tags: ["alibilane", "logic-puzzle"],
  },
];

export const toolUrl = (g: WebGame, path: string) => g.url + path;
export const getWebGame = (id: string) => WEB_GAMES.find((g) => g.id === id) ?? null;
