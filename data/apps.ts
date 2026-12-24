/**
 * Single source of truth for every published app.
 *
 * Drives the home "Featured Apps" grid, the /apps index, each /apps/[slug]
 * landing page, their SoftwareApplication + FAQPage schema and their OG cards.
 * Copy is taken from each app's own Google Play listing — keep it in step when
 * a listing changes.
 */
import type { AppEntry } from "../lib/types";

export const apps: AppEntry[] = [
  /* ─────────────────────────────────────────────────────── Bunny Puzzle ── */
  {
    id: "bunny-puzzle",
    title: "Bunny Queens: Sudoku Puzzle",
    shortName: "Bunny Queens",
    alternateName: "Bunny Puzzle",
    genre: "Logic Puzzle",
    accent: "green",
    packageName: "com.duostrick.buddypuzzle",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.buddypuzzle",
    iconUrl: "/bunny-puzzle-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-24",
    containsAds: true,
    inAppPurchases: true,
    postTags: ["bunny-puzzle", "queens-puzzle"],
    highlight: "A calm daily brain break",
    tagline: "One bunny in every row, column and colour. Like sudoku, but cuter.",

    description:
      "A cosy queens-style logic puzzle. Place one bunny in every row, every column and every colour region — and never let two bunnies touch. Level after level of hand-checked puzzles from 4×4 to 10×10, a fresh Daily Challenge, smart hints and no timer. Plays offline.",

    seoTitle: "Bunny Queens: daily queens puzzle game for Android",
    seoDescription:
      "A cosy queens logic puzzle for Android: one bunny per row, column and colour region. Many levels, a daily challenge, smart hints. Offline, no timer.",
    schemaDescription:
      "Bunny Queens (Bunny Puzzle) is a relaxing queens-style logic puzzle game for Android. Place one bunny in every row, every column and every colour region, with no two bunnies touching — even diagonally. Every puzzle has exactly one solution reachable by pure logic. Includes many levels of puzzles from 4×4 to 10×10, a Daily Challenge with streaks and monthly gifts, Tightrope bonus levels, hints that explain the next logical step, five themed worlds, collectible avatars and frames, and accessibility options. Plays offline with no sign-in.",

    keywords: [
      "bunny puzzle", "queens puzzle", "queens logic puzzle", "queens game android",
      "star battle puzzle", "logic puzzle game android", "sudoku like puzzle",
      "daily logic puzzle", "brain teaser offline", "cosy puzzle game",
      "relaxing puzzle game", "no timer puzzle game", "offline logic game",
      "colour region puzzle", "deduction puzzle android",
    ],

    intro: [
      "Bunny Queens takes the queens puzzle — the one-per-row, one-per-column, one-per-region logic grid that sudoku and star battle fans love — and turns it into something calm. Buddy the bunny keeps you company, there's no timer, and every board has exactly one answer you can reach without guessing.",
      "Start on a friendly 4×4 and work up to 10×10 grids that need real deduction. When you're stuck, a hint explains the next logical step rather than just placing a bunny for you, so you get better as you play.",
    ],

    features: [
      {
        title: "Four rules, one answer",
        body: "The rules fit on a sticky note. Each puzzle is built so pure logic reaches the single solution — no luck, no trial and error.",
        bullets: [
          "One bunny in each row and each column",
          "Exactly one bunny in every colour region",
          "Bunnies never touch, not even diagonally",
          "Auto-mark ✕ clears the squares a bunny rules out",
        ],
      },
      {
        title: "Level after level, plus bonus rounds",
        body: "A steady climb from gentle 4×4 boards to tricky 10×10 grids, with extra modes when you want a twist.",
        bullets: [
          "Logic puzzle levels from 4×4 to 10×10",
          "Tightrope Bonus levels — one life, one Golden Carrot",
          "Weekly events with Carrot Points",
        ],
      },
      {
        title: "A fresh puzzle every day",
        body: "The Daily Challenge gives you one new brain teaser a day, with a calendar to track it.",
        bullets: [
          "Daily Challenge calendar and streaks",
          "Monthly gifts for showing up",
          "A five-minute brain break that fits any day",
        ],
      },
      {
        title: "Help that teaches",
        body: "Hints explain why a square must hold a bunny, so the technique sticks. Helpers get you moving when a board stalls.",
        bullets: [
          "Smart hints that explain the next step",
          "Bunny, Sweep and Undo helpers",
          "A one-minute hands-on tutorial",
        ],
      },
      {
        title: "Cosy, and yours",
        body: "Five worlds to play in — under the sea, a sunny meadow, a starry night, snowy woods or classic paper — with soft music and sounds.",
        bullets: [
          "Collect carrots, coins and gift boxes",
          "75 frames and 56 animal avatars",
          "Large text, reduce motion and left-handed options",
          "Plays offline — no Wi-Fi, no sign-in",
        ],
      },
    ],

    faq: [
      {
        q: "How do you play Bunny Queens?",
        a: "Place one bunny in every row, every column and every colour region of the grid. Two bunnies can never touch, not even diagonally. Each puzzle has exactly one solution, and you can always reach it by logic without guessing.",
      },
      {
        q: "Is Bunny Queens the same as the queens puzzle?",
        a: "It uses the same rules as the popular queens logic puzzle — one per row, one per column, one per colour region, none touching — with bunnies in place of queens, a calm no-timer pace and hints that explain each step.",
      },
      {
        q: "Does Bunny Puzzle work offline?",
        a: "Yes. You can play every puzzle, the Daily Challenge and the bonus levels without Wi-Fi or mobile data, and there's no sign-in.",
      },
      {
        q: "What should I do when I'm stuck?",
        a: "Tap Hint. Instead of just giving away a square, the hint points to the region, row or column that forces the next move and explains why. Helpers like Sweep and Undo are there too, and Auto-mark ✕ clears squares that a placed bunny has ruled out.",
      },
      {
        q: "Is Bunny Puzzle free?",
        a: "Yes, Bunny Puzzle is free to download and play on Google Play. It is supported by ads.",
      },
    ],

    screenshots: [
      { src: "/apps/bunny-puzzle/01.jpg", alt: "Bunny Puzzle home screen with Buddy the bunny and the Daily Challenge" },
      { src: "/apps/bunny-puzzle/02.jpg", alt: "Bunny Puzzle board — one bunny in every row, column and colour region" },
      { src: "/apps/bunny-puzzle/03.jpg", alt: "Bunny Puzzle hint explaining the next logical step" },
      { src: "/apps/bunny-puzzle/04.jpg", alt: "Bunny Puzzle level complete screen with carrots and score" },
      { src: "/apps/bunny-puzzle/05.jpg", alt: "Bunny Puzzle Daily Challenge calendar with streaks and monthly gifts" },
      { src: "/apps/bunny-puzzle/06.jpg", alt: "Bunny Puzzle Tightrope Bonus level for the Golden Carrot" },
      { src: "/apps/bunny-puzzle/07.jpg", alt: "Bunny Puzzle background picker with five themed worlds" },
      { src: "/apps/bunny-puzzle/08.jpg", alt: "Bunny Puzzle profile with collectible animal avatars and frames" },
    ],
  },

  /* ─────────────────────────────────────────────────────────── Arrowello ── */
  {
    id: "arrowello",
    title: "Arrow Escape Puzzle: Arrowello",
    shortName: "Arrowello",
    alternateName: "Arrowello: Arrow Logic Puzzle",
    genre: "Logic Puzzle",
    accent: "blue",
    packageName: "com.duostrick.arrowello",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.arrowello",
    iconUrl: "/arrowello-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-22",
    containsAds: true,
    inAppPurchases: true,
    postTags: ["arrowello", "arrow-puzzle"],
    highlight: "One tap, one escape route",
    tagline: "Slide every arrow off the board without a collision. Calm, clever daily puzzles.",

    description:
      "Every arrow points the way out. Tap one and it slides off the board in that direction — unless another arrow blocks its path, which costs you a heart. Work out a safe order and empty the board. Endless levels, a Daily Challenge, free hints, and it plays offline.",

    seoTitle: "Arrowello: Arrow Puzzle Game for Android (Offline)",
    seoDescription:
      "A calm arrow escape puzzle for Android: tap arrows to slide them off the board without a collision. Endless levels, a Daily Challenge and free hints. Offline.",
    schemaDescription:
      "Arrow Escape Puzzle: Arrowello is a tap-away arrow logic puzzle for Android. Each arrow slides off the board in the direction it points when tapped; if another arrow blocks the path the tap costs a heart, so the player has to find a safe sequence that clears the board. Includes endless generated levels, a Daily Challenge with a star calendar, streaks and achievements, free hints, boards shaped like circles, diamonds and hexagons, dark mode and optional reminders. Plays offline with no account.",

    keywords: [
      "arrow puzzle", "arrow puzzle game", "arrows puzzle escape", "tap away puzzle",
      "arrow logic puzzle", "arrow escape game android", "daily logic puzzle",
      "offline puzzle game", "brain teaser android", "calm puzzle game",
    ],

    intro: [
      "Arrowello is an arrow escape puzzle: every arrow points at its own way out, and your job is to find the order that lets all of them leave. Tap an arrow with a clear path and it slides away. Tap one that is blocked and it turns red and costs a heart.",
      "Levels start as gentle warm-ups and grow into crowded, brain-twisting boards. A new Daily Challenge waits every day, and a free hint is there whenever you are stuck.",
    ],

    features: [
      {
        title: "One rule, lots of thinking",
        body: "Tap an arrow and it slides straight off the board in the direction it points. If another arrow is in the way, that tap costs a heart. Empty the board to win.",
        bullets: [
          "Look for arrows with a clear line to the edge",
          "Clear the blockers first to free the arrows behind them",
          "Plan a safe sequence before you tap",
        ],
      },
      {
        title: "Endless levels and a Daily Challenge",
        body: "Generated levels grow from easy boards to tangled ones, and a new Daily Challenge arrives every day with a calendar of stars to collect.",
      },
      {
        title: "Help when you need it",
        body: "Every board has free hints. Streaks and achievements reward you with extra hints and lives.",
      },
      {
        title: "Made to be calm",
        body: "Colourful rounded arrows, boards shaped like circles, diamonds and hexagons, a choice of arrow sounds and dark mode.",
        bullets: [
          "Gentle daily reminders, only if you want them",
          "No account needed",
          "Plays offline; progress stays on your phone",
        ],
      },
    ],

    faq: [
      {
        q: "How do you play Arrowello?",
        a: "Tap an arrow and it slides off the board in the direction it points. If another arrow blocks its path, it turns red and you lose a heart. Find an order that lets every arrow escape to clear the board.",
      },
      {
        q: "What is the best strategy for arrow puzzles?",
        a: "Start with arrows that already have a clear path to the edge, then look for the arrows that are blocking the most others. Clearing those first opens up the board. Before a risky tap, trace the arrow's path all the way to the edge.",
      },
      {
        q: "Does Arrowello work offline?",
        a: "Yes. Levels and the Daily Challenge play without Wi-Fi or mobile data, there is no account, and your progress stays on your phone.",
      },
      {
        q: "Is Arrowello free?",
        a: "Yes, Arrowello is free to download and play on Google Play. It is supported by ads.",
      },
    ],

    screenshots: [
      { src: "/apps/arrowello/01.jpg", alt: "Arrowello board full of coloured arrows pointing to the edges" },
      { src: "/apps/arrowello/02.jpg", alt: "Arrowello level 23: a circular board packed with bent arrows, three hearts and a hint button" },
      { src: "/apps/arrowello/03.jpg", alt: "Arrowello Daily Challenge calendar with stars" },
      { src: "/apps/arrowello/04.jpg", alt: "Arrowello level complete screen" },
      { src: "/apps/arrowello/05.jpg", alt: "Arrowello achievements and streak rewards" },
      { src: "/apps/arrowello/06.jpg", alt: "Arrowello arrow puzzle in dark mode" },
      { src: "/apps/arrowello/07.jpg", alt: "Arrowello home screen" },
    ],
  },

  /* ───────────────────────────────────────────────────────────── Bambloo ── */
  {
    id: "bambloo",
    title: "Panda Puzzle: Daily Block Game",
    shortName: "Bambloo",
    alternateName: "Bambloo: Block Puzzle",
    genre: "Block Puzzle",
    accent: "green",
    packageName: "com.duostrick.bambloo",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.bambloo",
    iconUrl: "/bambloo-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-24",
    containsAds: true,
    postTags: ["bambloo", "block-puzzle"],
    highlight: "A block puzzle with goals",
    tagline: "Clear lines, collect bamboo and cheer on the panda, one level at a time.",

    description:
      "A calm, cheerful 8×8 block puzzle starring a friendly panda. Drop blocks, fill rows and columns to clear them, and complete each level's goal — collect bamboo, crack the ice or reach the target score. 500 levels, a daily garden puzzle and an endless Classic mode. Nothing to buy, plays offline.",

    seoTitle: "Bambloo: panda block puzzle game for Android, offline",
    seoDescription:
      "An 8×8 block puzzle with a panda: clear rows and columns, beat level goals, play the daily garden or endless Classic. Nothing to buy, works offline.",
    schemaDescription:
      "Bambloo (on Google Play: Panda Puzzle: Daily Block Game) is an 8×8 block puzzle game for Android. Players drag blocks onto the board and fill rows or columns to clear them, with combos for clearing several lines at once. Levels have goals such as collecting bamboo, cracking ice, clearing colours or reaching a target score. Includes hundreds of hand-tuned levels followed by endless levels and Challenge levels, a Daily garden puzzle that is the same for every player, an endless Classic mode, boosters earned by playing and unlockable garden themes. Supported by ads, no purchases, no account; plays offline.",

    keywords: [
      "block puzzle", "block puzzle game", "block puzzle offline",
      "8x8 block puzzle", "block blast style game", "panda puzzle game",
      "line clear puzzle", "relaxing puzzle game", "brain game offline",
    ],

    intro: [
      "Bambloo is a block puzzle with a reason to keep going. Drag blocks onto the 8×8 garden, fill a row or a column to clear it, and help the panda finish each level's goal before the board runs out of room.",
      "When you want a break from goals, Classic mode is the familiar endless high-score game. There is nothing to buy: coins and boosters are earned by playing.",
    ],

    features: [
      {
        title: "Easy to learn",
        body: "Drag blocks onto the board. Fill a full row or column and it clears. Clear several lines at once for a combo.",
        bullets: [
          "8×8 board, no timer and no rush",
          "Big combos for multi-line clears",
          "A little help after a few tries — and it always tells you",
        ],
      },
      {
        title: "Levels with goals",
        body: "Every level asks for something different: collect bamboo, crack the ice, clear the colours or reach a target score. Hundreds of hand-tuned levels come first, then endless levels and Challenge levels.",
      },
      {
        title: "Daily garden and Classic mode",
        body: "A new daily puzzle that is the same for every player, plus an endless Classic mode for relaxed high-score runs.",
      },
      {
        title: "Fair and quiet",
        body: "Bambloo is supported by ads and has nothing to buy.",
        bullets: [
          "Boosters (Hammer, Refresh, Bomb) earned by playing",
          "Unlockable garden themes",
          "At most one optional reminder a day",
          "No account; plays offline",
        ],
      },
    ],

    faq: [
      {
        q: "How do you play Bambloo?",
        a: "Drag the blocks onto the 8×8 board. When a row or a column is completely filled it clears. Each level has a goal, such as collecting bamboo or reaching a score, that you need to complete before the board fills up.",
      },
      {
        q: "Does Bambloo have ads?",
        a: "Yes. Since version 1.1 Bambloo is supported by ads. There are no purchases: coins and boosters are earned by playing.",
      },
      {
        q: "Can I play Bambloo offline?",
        a: "Yes. Levels, the daily garden and Classic mode all work without an internet connection, and there is no sign-in.",
      },
      {
        q: "How do I get a high score in block puzzles?",
        a: "Keep the board open: build along the edges, keep room for the awkward 3×3 square and long 1×5 bar, and set up several lines to clear together for combos instead of clearing single lines the moment you can.",
      },
    ],

    screenshots: [
      { src: "/apps/bambloo/01.jpg", alt: "Bambloo panda welcoming the player to the block puzzle" },
      { src: "/apps/bambloo/02.jpg", alt: "Bambloo 8×8 board clearing full rows and columns" },
      { src: "/apps/bambloo/03.jpg", alt: "Bambloo level won with stars" },
      { src: "/apps/bambloo/04.jpg", alt: "Bambloo reward chests" },
      { src: "/apps/bambloo/05.jpg", alt: "Bambloo level map" },
      { src: "/apps/bambloo/06.jpg", alt: "Bambloo endless Classic mode" },
      { src: "/apps/bambloo/07.jpg", alt: "Bambloo garden themes" },
      { src: "/apps/bambloo/08.jpg", alt: "Bambloo pick your garden screen" },
    ],
  },

  /* ──────────────────────────────────────────────────────────── ZigSnack ── */
  {
    id: "zigsnack",
    title: "Zip Game: Number Path Puzzle",
    shortName: "ZigSnack",
    alternateName: "ZigSnack",
    genre: "Number path",
    accent: "green",
    packageName: "com.duostrick.zigsnack",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.zigsnack",
    iconUrl: "/zigsnack-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-12",
    containsAds: true,
    inAppPurchases: true,
    postTags: ["zigsnack", "zip-puzzle"],
    highlight: "One line through every number",
    tagline: "Connect the numbers in order with one line, and fill every cell.",

    description:
      "Start on 1 and drag one line through 2, 3 and on, without skipping a number, until the whole board is covered. A hungry little snake follows your finger and eats each number on the way. Hundreds of levels, a daily puzzle that is the same for everyone, and it plays offline.",

    seoTitle: "ZigSnack: daily zip puzzle and number path game (Android)",
    seoDescription:
      "Draw one line through the numbers in order and fill every cell. Hundreds of zip puzzles with one solution each, a daily board and streaks. Android, offline.",
    schemaDescription:
      "ZigSnack (on Google Play: Zip Game: Number Path Puzzle) is a one-line logic puzzle for Android. The player starts on 1 and draws a single path through all numbers in order that covers every cell of the grid. Includes hundreds of levels from 4×4 to 9×9 with walls and boss levels, one solution per board, a Daily puzzle that is the same for every player with an archive of the last 30 days, streaks, three hints a day and optional online leaderboards without sign-up. Plays offline.",

    keywords: ["zip puzzle", "zip game", "number path puzzle", "one line puzzle", "connect the numbers", "daily puzzle game", "fill every cell puzzle", "offline logic puzzle"],

    intro: [
      "ZigSnack has one rule: draw a single line through the numbers in order, and leave no cell empty. That sounds easy on a 4×4 board. On a 9×9 board with walls it takes some thought.",
      "Your guide is a hungry little snake that eats each number as you connect it. Took a wrong turn? Tap the snake to go back, or tap 1 to start over.",
    ],

    features: [
      {
        title: "One finger, one line",
        body: "Start on 1 and drag. The line has to visit every number in order and cover the whole grid.",
        bullets: ["You can't skip a number", "The path can't cross a wall", "Every board has exactly one solution"],
      },
      {
        title: "The same Daily for everyone",
        body: "One board a day with one ranked try, so you can compare your time with other players.",
        bullets: ["Streak milestones, and a freeze for one missed day", "The last 30 days stay in the archive"],
      },
      {
        title: "Hundreds of levels",
        body: "A winding jungle map from friendly 4×4 starters to 9×9 boards with walls, with boss levels and easier ones in between.",
      },
      {
        title: "Fair help",
        body: "Three hints a day. If your path has gone wrong, a hint first takes you back to the last correct cell.",
        bullets: ["Leaderboards need no sign-up and can be switched off", "Coins are earned by playing and never sold"],
      },
    ],

    faq: [
      { q: "How do you play a zip puzzle?", a: "Start on 1 and draw one line to 2, 3 and so on in order. The line must pass through every cell of the grid, and it can't cross itself or a wall." },
      { q: "Does ZigSnack work offline?", a: "Yes. Levels and the Daily play without a connection. The leaderboards catch up when you are online again." },
      { q: "Do I need an account for the leaderboards?", a: "No. You get an anonymous player number and choose a name and a picture. You can switch leaderboards off in Settings, and your online name and scores are then deleted." },
      { q: "Is ZigSnack free?", a: "Yes, it is free to download on Google Play. It has ads and optional in-app purchases." },
    ],

    screenshots: [
      { src: "/apps/zigsnack/01.jpg", alt: "ZigSnack board with a blue snake connecting the numbers in order" },
      { src: "/apps/zigsnack/02.jpg", alt: "ZigSnack board completely filled by a green snake" },
      { src: "/apps/zigsnack/03.jpg", alt: "ZigSnack daily puzzle screen with the week's streak" },
      { src: "/apps/zigsnack/04.jpg", alt: "ZigSnack daily result compared with other players" },
      { src: "/apps/zigsnack/05.jpg", alt: "ZigSnack larger board with walls" },
      { src: "/apps/zigsnack/06.jpg", alt: "ZigSnack level finished with three stars" },
      { src: "/apps/zigsnack/07.jpg", alt: "ZigSnack jungle level map" },
    ],
  },
  {
    id: "color-pixel",
    title: "Color Pixel: Gem Sort Puzzle",
    shortName: "Color Pixel",
    alternateName: "Color Pixel",
    genre: "Gem sorting",
    accent: "blue",
    packageName: "com.duostrick.colorpixel",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.colorpixel",
    iconUrl: "/color-pixel-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-25",
    containsAds: false,
    inAppPurchases: false,
    postTags: ["color-pixel", "gem-sort"],
    highlight: "No ads, no timer",
    tagline: "Sort the gems by colour and a pixel picture appears underneath.",

    description:
      "Every level is a pixel picture hidden under mixed-up gems. Tap a group of gems, tap an empty tile of the same colour, and they fly home. When the last one lands, the picture goes into your album. 1,000 levels, 862 pictures, no timer and no ads, and it plays offline.",

    seoTitle: "Color Pixel: gem sort puzzle with pixel art (Android)",
    seoDescription:
      "Sort gems by colour to reveal pixel pictures. 1,000 calm levels and 862 pictures in 39 albums. No ads, no purchases, no timer. Android, offline.",
    schemaDescription:
      "Color Pixel (on Google Play: Color Pixel: Gem Sort Puzzle) is a sorting puzzle for Android. Each level is a pixel-art picture whose tiles are covered by mixed-up gems; the player moves groups of gems onto tiles of their own colour, using a tray to park them, until the picture is complete. Includes 1,000 levels made from 862 pictures in 39 albums, 20 chapters, three boosters, a daily reward and patterns for colour-blind players. No timer, no ads, no in-app purchases and no account. Plays offline.",

    keywords: ["gem sort puzzle", "color sort game", "pixel art puzzle", "jewel sort", "offline puzzle game", "puzzle game without ads", "relaxing puzzle", "sorting game"],

    intro: [
      "Under every board in Color Pixel there is a picture: a fox, a panda, a cook, a bunch of balloons. Mixed-up gems cover it. Put each gem on a tile of its own colour and the picture comes back.",
      "Nothing chases you. There is no timer and you can't fail, so you can stop in the middle of a board and go on tomorrow.",
    ],

    features: [
      {
        title: "Two taps",
        body: "Tap a gem to lift its whole group. Tap an empty tile of that colour, and the gems fly home.",
        bullets: ["No room yet? Park them in the tray", "Hold a gem to see where its colour is still missing"],
      },
      {
        title: "862 pictures to collect",
        body: "Animals, birds, sweets, festivals, vehicles, world wonders and more, sorted into 39 albums.",
        bullets: ["20 chapters of 50 levels, with a chest at the end of each", "Finishing an album pays extra coins"],
      },
      {
        title: "Slowly harder",
        body: "Small boards with a few colours first. Later the boards are up to 36 tiles wide, with closer shades. Pinch to zoom in.",
      },
      {
        title: "No ads and nothing to buy",
        body: "Coins come only from playing. They pay for the three helpers: more tray space, a hint, and a shuffle.",
        bullets: ["No account", "Patterns on the gems for colour-blind players, in Settings"],
      },
    ],

    faq: [
      { q: "How do you play Color Pixel?", a: "Tap a gem to lift its group, then tap an empty tile of the same colour. If there is no free tile yet, put the gems in the tray and use them later. The level is done when every gem lies on its own colour." },
      { q: "Can I lose a level?", a: "No. There is no timer and no fail screen. If you get stuck, a hint puts a whole patch of the picture in place." },
      { q: "Does Color Pixel work offline?", a: "Yes. All 1,000 levels are on your device, and so is your progress." },
      { q: "Is Color Pixel free?", a: "Yes. It has no ads and no in-app purchases." },
    ],

    screenshots: [
      { src: "/apps/color-pixel/01.jpg", alt: "Color Pixel board with a half-sorted fox picture and the gem tray" },
      { src: "/apps/color-pixel/02.jpg", alt: "Color Pixel level finished: a panda picture in a golden frame" },
      { src: "/apps/color-pixel/03.jpg", alt: "Color Pixel board with a cook in a white hat" },
      { src: "/apps/color-pixel/04.jpg", alt: "Color Pixel hint filling in a pig picture" },
      { src: "/apps/color-pixel/05.jpg", alt: "Color Pixel large board with colourful balloons" },
      { src: "/apps/color-pixel/06.jpg", alt: "Color Pixel albums with finished pictures" },
      { src: "/apps/color-pixel/07.jpg", alt: "Color Pixel map of chapters with chests" },
      { src: "/apps/color-pixel/08.jpg", alt: "Color Pixel home screen" },
    ],
  },

  /* ──────────────────────────────────────────────────────────── Mediqora ── */
  {
    id: "mediqora",
    title: "Mediqora: Video & Music Player",
    shortName: "Mediqora",
    genre: "Music & Audio",
    accent: "blue",
    packageName: "com.daymark.mediqora",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.daymark.mediqora",
    iconUrl: "/mediqora-icon.png",
    operatingSystem: "Android 8.0+",
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Music & Audio",
    storeUpdated: "2026-12-16",
    containsAds: true,
    postTags: ["mediqora", "mediqora-android"],
    highlight: "Your shows, sorted into series",
    tagline: "Play local videos & music. Auto-sorted into series. No internet needed.",

    description:
      "An offline video and music player that turns the files on your phone into a real library. Mediqora reads filenames and groups them into series, seasons and episodes, remembers where you stopped, and queues up Up Next. No account, and your files never leave the phone.",

    seoTitle: "Mediqora: Offline Video & Music Player for Android",
    seoDescription:
      "Free offline Android video & music player. Mediqora groups files into series and episodes, resumes where you stopped, and never uploads your files.",
    schemaDescription:
      "Mediqora is a free offline video and music player for Android that turns the files on your phone into a real library. It detects series, seasons and episodes from filenames, resumes every item where you left off, and queues the next episode with Up Next. Picture-in-picture, background playback, subtitle and audio track selection, Material You theming. No account, and your files, history and searches stay on your phone. Free with ads.",

    keywords: [
      "mediqora", "mediqora app", "mediqora video music player",
      "offline video player android", "local media player android",
      "series detection video player", "episode tracking android",
      "resume playback video player", "up next android player",
      "private video player android",
      "music player android offline", "picture in picture video player",
      "material you media player", "sd card video player android",
    ],

    intro: [
      "Most local video players on Android hand you a list of filenames. Mediqora reads them instead — a folder of downloads becomes Show Name → Season 3 → Episode 4, with progress tracked per episode and the next one waiting on the home screen.",
      "It works for movies, TV series, lectures, podcasts and your music collection alike. There is no account, and your files are never uploaded. The app is free and shows ads.",
    ],

    features: [
      {
        title: "A library, not a file browser",
        body: "Drop in a season of episodes and Mediqora parses the filenames to work out the series, the season and the episode number.",
        bullets: [
          "Automatic series and episode detection from filenames",
          "Resume every video and song exactly where you left off",
          "Up Next — the next unwatched episode is one tap away",
          "Autoplay the next episode, or the next file in the folder",
          "Recently added, favorites, and your own collections",
          "Browse by series, video, music, or folder",
          "Fast search across titles, series, folders and artists",
        ],
      },
      {
        title: "A player that gets out of the way",
        body: "Once something is playing the interface should disappear. Mediqora's player is built around gestures and quick controls.",
        bullets: [
          "Swipe to seek, change volume and brightness",
          "Skip 10 seconds forward or back",
          "Playback speed from 0.5× to 2×",
          "Fit, fill or stretch the picture — or pinch to switch",
          "Lock the screen so nothing interrupts playback",
          "Picture-in-picture while you use other apps",
          "Subtitle and audio track selection, with external SRT and VTT files",
          "Volume boost for quiet recordings",
        ],
      },
      {
        title: "Music too",
        body: "The same library and resume logic covers your music, so a long podcast or audiobook chapter picks up exactly where you left it.",
        bullets: [
          "Background playback with lock screen and headset controls",
          "Play queue — add, reorder, play next",
          "Album art, artist and album details",
        ],
      },
      {
        title: "Your files stay yours",
        body: "Your videos, music, watch history and searches stay on your phone and are never uploaded. The app is free because it shows ads, and it sends anonymous usage statistics and crash reports that you can turn off in Settings.",
        bullets: [
          "No account to create",
          "Usage statistics can be switched off",
          "Library, watch history and favorites stay on the phone",
          "Android app backup is switched off",
        ],
      },
      {
        title: "Works with your files",
        body: "Plays the common formats your device supports, including MP4, MKV, WebM, MP3, AAC and FLAC. Open a file from your file manager with “Open with”, or add folders from an SD card using Android's own folder picker.",
      },
    ],

    faq: [
      {
        q: "Why isn't Mediqora grouping my episodes into a series?",
        a: "Mediqora builds series from the information in your filenames, so it needs that information to be present. Keep the season/episode pattern in the name (for example Show.Name.S03E04.1080p.mkv) and keep episodes of the same show together in one folder. Renaming a file down to something like 04.mkv removes the only signal the parser has.",
      },
      {
        q: "What is Up Next?",
        a: "Once Mediqora has grouped a series, Up Next shows the next unwatched episode on the home screen so you can resume a show in one tap. Because progress is tracked per episode, finishing one automatically moves Up Next to the following one. You can also turn on autoplay so the next episode starts on its own.",
      },
      {
        q: "Does Mediqora need an internet connection or an account?",
        a: "Neither. Everything plays offline and there is no account to create. Your files, library, watch history and searches stay on your phone and are never uploaded. Mediqora uses the connection only for ads, anonymous usage statistics and crash reports, and you can turn the statistics off in Settings.",
      },
      {
        q: "How do I add media from an SD card?",
        a: "Use Add folder and pick the location with Android's own folder picker — it works for an SD card or any other location your device exposes. Mediqora only asks for access to the videos and music on your device; it does not ask for contacts, location, camera or microphone.",
      },
      {
        q: "Which video and audio formats does Mediqora play?",
        a: "Mediqora plays the common video and audio formats your device supports, including MP4, MKV, WebM, MP3, AAC and FLAC. You can also open a file from your file manager or any other app using Open with.",
      },
    ],

    screenshots: [
      { src: "/apps/mediqora/01.jpg", alt: "Mediqora home screen with Up Next and recently added media" },
      { src: "/apps/mediqora/02.jpg", alt: "Mediqora library browsing videos and music on the device" },
      { src: "/apps/mediqora/03.jpg", alt: "Mediqora series view showing seasons and episodes detected from filenames" },
      { src: "/apps/mediqora/04.jpg", alt: "Mediqora video player with gesture controls and playback options" },
      { src: "/apps/mediqora/05.jpg", alt: "Mediqora settings with dark, light and Material You theming" },
    ],
  },

  /* ─────────────────────────────────────────────────────────── AV Player ── */
  {
    id: "av-player",
    title: "AV Player: Video & MP3 Player",
    shortName: "AV Player",
    genre: "Media Player",
    accent: "green",
    packageName: "com.duostrick.avplayer",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.avplayer",
    iconUrl: "/avplayer-icon.png",
    operatingSystem: "Android 7.1+",
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Video Player",
    storeUpdated: "2026-11-15",
    containsAds: true,
    postTags: ["av-player", "av-player-android"],
    highlight: "Plays almost any video or song",
    tagline: "All-format video & music player with equalizer & volume boost. Works offline.",

    description:
      "All-format HD video player and offline MP3 music player for Android. Supports MP4, MKV, AVI, FLAC and more. Features hardware-accelerated playback up to 4K, Picture-in-Picture, gesture controls, embedded subtitle and audio track selection, a built-in equalizer and volume booster, and 8 premium themes. Works fully offline.",

    seoTitle: "AV Player: Video Player up to 4K & Offline MP3 Player",
    seoDescription:
      "Free all-format Android video and music player. Plays MP4, MKV, AVI, FLAC up to 4K, with equalizer, volume boost, PiP and gesture controls. Works offline.",
    schemaDescription:
      "AV Player is a free all-format video and offline MP3 music player for Android. It plays MP4, MKV, WEBM, AVI, MOV, 3GP, M4V, TS and FLV video and MP3, FLAC, WAV, AAC, OGG, OPUS and M4A audio with hardware-accelerated decoding, including 4K on devices whose hardware supports it. Features include a built-in equalizer and volume booster, Picture-in-Picture, gesture controls, embedded subtitle and audio track selection, sleep timer, a Bin with 30-day restore, and eight themes. Works fully offline.",

    keywords: [
      "av player", "av player android", "av player app",
      "all format video player android", "4k video player android",
      "mkv player android", "flac player android", "mp3 player android offline",
      "video player with equalizer", "volume booster video player",
      "picture in picture video player android", "gesture video player",
      "embedded subtitle video player android", "offline media player android",
      "amoled video player theme",
    ],

    intro: [
      "AV Player is a fast, all-in-one video and music player for Android. It plays almost any file you throw at it — MP4, MKV, AVI, MOV, FLV, MP3, FLAC, WAV — with hardware-accelerated HD playback (up to 4K where your device supports it), fully offline.",
      "One app replaces your video player, music player, equalizer and volume booster.",
    ],

    features: [
      {
        title: "All-format video playback",
        body: "Hardware-accelerated HD and Full HD playback, and 4K on devices whose hardware supports it.",
        bullets: [
          "MP4, MKV, WEBM, AVI, MOV, 3GP, M4V, TS and FLV",
          "Hardware-accelerated decoding, up to 4K on supported devices",
          "Pinch to zoom and resize",
          "Resume from where you left off, with a frame preview",
        ],
      },
      {
        title: "Volume booster & equalizer",
        body: "Boost volume beyond the system limit when a video or song is too quiet, and shape your sound with a built-in equalizer — for both music and video playback. A real volume boost for movies, not just music.",
      },
      {
        title: "Offline MP3 music player",
        body: "Turn your phone into a high-quality offline music player with fast library browsing.",
        bullets: [
          "MP3, FLAC, WAV, AAC, OGG, OPUS and M4A",
          "Background playback",
          "Lock screen and notification controls",
          "Mini player and queue with shuffle and repeat",
        ],
      },
      {
        title: "Advanced playback controls",
        body: "Everything you need while something is playing, without hunting for tiny buttons.",
        bullets: [
          "Swipe for brightness and volume, double-tap to skip 10 seconds",
          "Picture-in-Picture (PiP) for multitasking",
          "Playback speed from 0.25× to 2×",
          "Embedded subtitle tracks (SRT, SSA/ASS, VTT inside MKV/MP4) and audio track switching",
          "Screen lock, orientation lock and sleep timer",
        ],
      },
      {
        title: "Smart media manager",
        body: "AV Player scans and organises your whole media library.",
        bullets: [
          "Folders shown right on the home screen",
          "Move files to the Bin and restore them within 30 days, or delete permanently",
          "Sort by name, date or size",
          "Quick search across videos, music, folders and playlists",
          "Continue Watching, Continue Listening, New Videos and New Music",
          "Favorites and playlists that mix music and video",
        ],
      },
      {
        title: "Clean, modern interface",
        body: "Minimal, premium design with smooth animations and eight themes — Midnight Glow (the default), Cinematic Dark, Neon Music, Minimal Light, Midnight Blue, AMOLED Black, Sunset Amber and Ocean Deep. Lightweight, with low battery and RAM usage.",
      },
    ],

    faq: [
      {
        q: "How do gesture controls work in AV Player?",
        a: "Swipe up or down on the left half of the screen to adjust brightness. Swipe up or down on the right half to adjust volume. Double-tap the left or right side to skip 10 seconds back or forward. Pinch to zoom. To seek further, drag the progress bar. These gestures work in both portrait and landscape modes.",
      },
      {
        q: "Why won't AV Player play my video file?",
        a: "AV Player supports MP4, MKV, WEBM, AVI, MOV, 3GP, M4V, TS and FLV video formats, and MP3, FLAC, WAV, AAC, OGG, OPUS and M4A audio formats. WMV is not supported. If your file doesn't play, try converting it to MP4 or MKV, and make sure the app has permission to access your storage in Android settings.",
      },
      {
        q: "How do I enable Picture-in-Picture (PiP)?",
        a: "While a video is playing, press your device's Home button, or tap the PiP button in the player's bottom bar. The video shrinks to a floating window you can position anywhere. Android 8.0 (Oreo) or higher is required.",
      },
      {
        q: "Can I get back a file I deleted in AV Player?",
        a: "Yes, if you moved it to the Bin. Deleted files stay in the Bin for 30 days, and you can restore them from there at any time in that window. Files you delete permanently cannot be recovered.",
      },
      {
        q: "Does the volume booster work for video as well as music?",
        a: "Yes. The volume boost and the equalizer both apply to video playback as well as music, which is what you want for quiet movie dialogue — not just for songs.",
      },
    ],

    screenshots: [
      { src: "/apps/av-player/01.jpg", alt: "AV Player home screen showing recent videos and audio in light and dark themes" },
      { src: "/apps/av-player/02.jpg", alt: "AV Player video playback with gesture controls" },
      { src: "/apps/av-player/03.jpg", alt: "AV Player equalizer and volume booster controls" },
    ],
  },

  /* ──────────────────────────────────────────────────────────── Docqora ── */
  {
    id: "docqora",
    title: "Docqora - PDF Tools Offline",
    shortName: "Docqora",
    genre: "PDF Tools",
    accent: "blue",
    packageName: "com.duostrick.docqora",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.docqora",
    iconUrl: "/docqora-icon.png",
    operatingSystem: "Android 8.0+",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Tools",
    storeUpdated: "2026-10-23",
    containsAds: false,
    postTags: ["docqora", "pdf-tools"],
    highlight: "PDF tools that never upload",
    tagline: "Compress, merge, split, protect & convert PDFs offline. 100% private & free",

    description:
      "Every everyday PDF job in one app — compress, merge, split, organise, password-protect, rotate, and convert to and from images. Docqora does it all on your phone: it has no internet permission, so your documents are never uploaded anywhere.",

    seoTitle: "Docqora: Offline PDF Tools — Compress, Merge, Split",
    seoDescription:
      "Compress, merge, split, organise, protect and convert PDFs on Android without uploading them. Docqora works fully offline. Free, no sign-up, no ads.",
    schemaDescription:
      "Docqora is a free offline PDF toolkit for Android. Compress PDFs, merge several files into one, split by page range, organise pages, add or remove a password, rotate pages, convert images to PDF and export PDF pages as JPG or PNG. All processing happens on the device — the app has no internet permission, so documents are never uploaded. No account, no ads, light and dark themes with Material You colours.",

    keywords: [
      "docqora", "offline pdf tools android", "compress pdf offline",
      "merge pdf android", "split pdf android", "pdf password protect android",
      "image to pdf android", "pdf to jpg android", "rotate pdf pages",
      "organise pdf pages", "private pdf app", "pdf tools no upload",
      "free pdf toolkit android", "reduce pdf size android",
    ],

    intro: [
      "Most free PDF tools are websites: you upload a contract, a payslip or an ID scan to someone else's server and hope it gets deleted. Docqora does the same jobs on your phone instead. It doesn't request the internet permission at all, so a file you open in Docqora has no way to leave the device.",
      "Compress a scan so it fits an upload limit, stitch receipts into one file, pull three pages out of a long report, or lock a document with a password — each tool is one tap from the home screen.",
    ],

    features: [
      {
        title: "Compress and convert",
        body: "Shrink large PDFs for email and upload forms, and move between PDFs and images.",
        bullets: [
          "Compress PDF — light, balanced or strong",
          "Image to PDF from JPG, PNG and more",
          "PDF to Image — export pages as JPG or PNG",
        ],
      },
      {
        title: "Merge, split and organise",
        body: "Build exactly the document you need from the pages you have.",
        bullets: [
          "Merge several PDFs into one, in the order you choose",
          "Split by page ranges, every N pages, or one file per page",
          "Reorder, delete, duplicate or insert pages",
          "Rotate sideways or upside-down scans",
        ],
      },
      {
        title: "Protect",
        body: "Add a password to a confidential PDF, or remove one from a file you own.",
      },
      {
        title: "Private by construction",
        body: "Docqora has no internet permission. Processing happens on your phone, nothing is uploaded, and there is no account to create.",
        bullets: [
          "Works without Wi-Fi or mobile data",
          "No sign-up, no login",
          "No ads",
          "Light, dark and Material You themes",
        ],
      },
    ],

    faq: [
      {
        q: "Does Docqora upload my PDFs?",
        a: "No. Docqora does not request the internet permission, so it cannot upload anything. Every tool — compress, merge, split, protect, convert — runs on your phone.",
      },
      {
        q: "How do I compress a PDF on Android without uploading it?",
        a: "Open Docqora, tap Compress, pick the PDF and choose a strength. The smaller copy is saved on your phone. Because nothing is uploaded, it works the same with no connection at all.",
      },
      {
        q: "Can I merge PDFs in a specific order?",
        a: "Yes. Tap Merge, choose the files, and reorder them before you combine them into a single PDF.",
      },
      {
        q: "Can Docqora remove a password from a PDF?",
        a: "Yes, for files you own and know the password to. Docqora can also add a password to protect a PDF before you share it.",
      },
      {
        q: "Is Docqora free?",
        a: "Yes. Docqora is free on Google Play, with no ads and no sign-up.",
      },
    ],

    screenshots: [
      { src: "/apps/docqora/01.jpg", alt: "Docqora home screen with compress, merge, split, organise, convert and protect tools" },
      { src: "/apps/docqora/02.jpg", alt: "Docqora merging several PDFs into one file" },
      { src: "/apps/docqora/03.jpg", alt: "Docqora split options — by page range, every N pages or one file per page" },
      { src: "/apps/docqora/04.jpg", alt: "Docqora organised PDF saved on the phone, never uploaded" },
      { src: "/apps/docqora/05.jpg", alt: "Docqora in light and dark mode" },
      { src: "/apps/docqora/06.jpg", alt: "Docqora settings for theme, save folder and compression defaults" },
    ],
  },

  /* ─────────────────────────────────────────────────────── ReceiptVault ── */
  {
    id: "receiptvault",
    title: "ReceiptVault: Warranty Tracker",
    shortName: "ReceiptVault",
    genre: "Productivity",
    accent: "green",
    packageName: "com.duostrick.receiptvault",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.receiptvault",
    iconUrl: "/receiptvault-icon.png",
    operatingSystem: "Android",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Productivity",
    storeUpdated: "2026-08-10",
    containsAds: false,
    inAppPurchases: true,
    postTags: ["receiptvault", "warranty-tracker"],
    highlight: "Never miss a warranty again",
    tagline: "Scan receipts, track warranties & bills. OCR + expiry reminders. Offline.",

    description:
      "A warranty tracker and receipt organiser. Snap a bill and on-device OCR fills in the brand, model, date, price and warranty period; ReceiptVault then reminds you 30, 14, 7 and 1 day before the warranty runs out. Works offline, no ads.",

    seoTitle: "ReceiptVault: Warranty Tracker & Receipt Scanner",
    seoDescription:
      "Scan receipts, track warranties and get reminded before they expire. On-device OCR, offline storage and search. ReceiptVault for Android — no ads.",
    schemaDescription:
      "ReceiptVault is a warranty tracker, receipt scanner and bill organiser for Android. Photograph a receipt or warranty card and on-device OCR reads the brand, model, serial number, purchase date, price and warranty period. Reminders fire 30, 14, 7 and 1 day before a warranty, AMC or policy expires. Search every field, filter by active, expiring or expired, and choose from six light and dark themes. Data is stored on the device, with optional encrypted backup.",

    keywords: [
      "receiptvault", "warranty tracker app", "receipt scanner android",
      "warranty reminder app", "bill organiser android", "receipt organizer offline",
      "track appliance warranty", "amc reminder app", "warranty card app",
      "ocr receipt scanner", "expiry reminder app android", "invoice tracker",
    ],

    intro: [
      "The warranty card is in a drawer, the invoice is somewhere in your email, and the fridge has just stopped working. ReceiptVault keeps all of that in one searchable place and tells you before a warranty runs out — while a repair is still free.",
      "Photograph a receipt and on-device text recognition reads the details for you. Add phones, laptops, appliances, vehicle insurance, AMC contracts or document renewals, and let the reminders do the remembering.",
    ],

    features: [
      {
        title: "Snap, and the details fill in",
        body: "On-device OCR reads printed receipts, digital invoices, warranty cards and even handwritten notes — without sending them to a cloud service.",
        bullets: [
          "Brand name and model number",
          "Purchase date and price",
          "Serial number",
          "Warranty period",
        ],
      },
      {
        title: "Reminders before it's too late",
        body: "Reminders fire 30, 14, 7 and 1 day before any warranty, AMC or policy expires — even when the app is closed. Tap one to jump straight to the receipt.",
      },
      {
        title: "Track more than gadgets",
        body: "Anything with a receipt or an expiry date belongs in the vault.",
        bullets: [
          "Electronics — phones, laptops, TVs, earphones",
          "Home appliances — AC, washing machine, fridge, geyser",
          "Vehicle service, insurance and PUC renewals",
          "Health insurance, memberships and document expiries",
          "Online-order invoices",
        ],
      },
      {
        title: "Find any receipt fast",
        body: "Full-text search across product, brand, model, serial number and notes. Filter by active, expiring or expired, and sort by date, price or category.",
      },
      {
        title: "Your data stays with you",
        body: "Receipts are stored on your device and the app works offline. Backup is optional and encrypted.",
        bullets: [
          "No ads",
          "No subscription",
          "Six light and dark themes",
        ],
      },
    ],

    faq: [
      {
        q: "How does ReceiptVault read my receipts?",
        a: "It uses on-device text recognition. Take a photo of a receipt, invoice or warranty card and ReceiptVault fills in the brand, model, serial number, purchase date, price and warranty period for you to confirm.",
      },
      {
        q: "When will ReceiptVault remind me?",
        a: "30, 14, 7 and 1 day before a warranty, AMC or policy expires. Notifications arrive even when the app is closed, and tapping one opens that receipt.",
      },
      {
        q: "Does ReceiptVault work offline?",
        a: "Yes. Your receipts are stored on your device and scanning, search and reminders all work without a connection. Backup is optional.",
      },
      {
        q: "Does ReceiptVault have ads or a subscription?",
        a: "No ads and no subscription. ReceiptVault is free to download; Google Play lists optional in-app purchases.",
      },
    ],

    screenshots: [
      { src: "/apps/receiptvault/01.jpg", alt: "ReceiptVault onboarding — lost receipts cost you money" },
      { src: "/apps/receiptvault/02.jpg", alt: "ReceiptVault home with warranties expiring soon and categories" },
      { src: "/apps/receiptvault/03.jpg", alt: "ReceiptVault warranty reminders 30, 7 and 1 day before expiry" },
      { src: "/apps/receiptvault/04.jpg", alt: "ReceiptVault — private, offline, free to start" },
      { src: "/apps/receiptvault/05.jpg", alt: "ReceiptVault product details with warranty and purchase information" },
      { src: "/apps/receiptvault/06.jpg", alt: "ReceiptVault search with active, expiring and expired filters" },
      { src: "/apps/receiptvault/07.jpg", alt: "ReceiptVault scan receipt, gallery upload or manual entry" },
      { src: "/apps/receiptvault/08.jpg", alt: "ReceiptVault six light and dark themes" },
    ],
  },

  /* ──────────────────────────────────────────────────────── 2048 Offline ── */
  {
    id: "2048-offline",
    title: "2048 Infinity Grid: Offline",
    shortName: "2048 Offline",
    alternateName: "2048 Offline",
    genre: "Puzzle",
    accent: "amber",
    packageName: "com.duostrick.infinitygrid",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.duostrick.infinitygrid",
    iconUrl: "/2048-icon.png",
    operatingSystem: "Android 8.0+",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    storeUpdated: "2026-12-15",
    containsAds: true,
    inAppPurchases: true,
    postTags: ["2048", "2048-puzzle-game", "2048-offline", "2048-infinite-grid"],
    highlight: "2048 that never ends",
    tagline: "Offline 2048 puzzle game! Merge numbers on an infinite grid & train your brain.",

    description:
      "Merge numbers, chase bigger tiles and play 2048 offline on an infinite grid. Most 2048 games stop at the 2048 tile — this one does not. Unlock special powers and new boards, climb a global leaderboard, and play with no wifi needed.",

    seoTitle: "2048 Offline: Infinite Grid 2048 Game for Android",
    seoDescription:
      "Play 2048 offline on an infinite grid. Merge numbers past 2048 to 4096, 8192 and beyond, unlock special powers and climb the leaderboard. No wifi needed.",
    schemaDescription:
      "2048 Infinity Grid is an infinite twist on the classic 2048 tile-merging number puzzle. The grid never ends, so you can merge past 2048 to 4096, 8192, 16384 and beyond. Includes special powers, unlockable boards, daily and lifetime quests, a global leaderboard with friend challenges, and light and dark themes. Plays completely offline with no internet required.",

    keywords: [
      "2048 offline", "2048 merge numbers", "2048 puzzle game offline",
      "2048 infinite grid", "2048 game android", "number puzzle android",
      "tile merging game", "offline puzzle game no wifi", "brain game android",
      "math puzzle game android", "2048 leaderboard", "2048 strategy",
      "free puzzle game android", "logic game offline",
    ],

    intro: [
      "Swipe to merge matching tiles, build 128, 512, 1024, 2048 — and then keep going. There is no fixed ceiling here: reach 4096, 8192, 16384 and beyond for as long as your strategy holds.",
      "The whole game plays offline. No internet and no loading screens.",
    ],

    features: [
      {
        title: "Infinite 2048 gameplay",
        body: "Most 2048 games stop at the 2048 tile. This one does not. The infinite grid keeps the number merge running, so every session becomes a fresh high score chase instead of a finish line.",
      },
      {
        title: "Offline — no wifi needed",
        body: "Play the whole game offline. A proper offline game for flights, commutes, waiting rooms and low-signal days.",
      },
      {
        title: "Brain game & logic training",
        body: "A simple number puzzle with real depth. Every swipe changes the board, so you plan ahead, keep your biggest tile anchored and think two moves deep.",
      },
      {
        title: "Special powers & new boards",
        body: "Unlock new boards and special powers to rescue a crowded grid and push your high score higher. Merge smarter, not just faster.",
      },
      {
        title: "Leaderboard, quests and themes",
        body: "Something to come back for beyond the next run.",
        bullets: [
          "Global leaderboard and friend challenges",
          "Daily quests and long-term lifetime goals",
          "Light and dark themes",
          "Tune appearance, gameplay and data settings",
        ],
      },
      {
        title: "How to play",
        body: "Easy to pick up, hard to put down.",
        bullets: [
          "Swipe up, down, left or right to slide every tile",
          "Two matching numbers merge into one bigger number",
          "Keep your highest tile in a corner",
          "Leave yourself an escape move before the grid fills",
          "Keep merging — the grid never runs out of numbers",
        ],
      },
    ],

    faq: [
      {
        q: "How do I reach a high tile in 2048 Offline?",
        a: "Use the snake pattern strategy: keep your highest tile in one corner and build descending values in rows that snake back and forth. Swipe mostly in two directions — pick a corner and commit. Merge small tiles before they pile up, and never move your highest tile out of its corner.",
      },
      {
        q: "Does the game require an internet connection?",
        a: "No. 2048 Offline works completely without an internet connection, so you can play anywhere. The global leaderboard syncs when you next connect to Wi-Fi or mobile data.",
      },
      {
        q: "What makes this different from other 2048 games?",
        a: "The grid never ends. Classic 2048 is a finite game that stops at the 2048 tile, while the infinite grid keeps expanding — so the run continues as long as your strategy holds, past 4096, 8192 and 16384.",
      },
      {
        q: "What are special powers for?",
        a: "Special powers and unlockable boards let you rescue a crowded grid rather than losing the run outright, which is what lets a good session keep going long enough to reach the higher tiles.",
      },
    ],

    screenshots: [
      { src: "/apps/2048-offline/01.jpg", alt: "2048 Offline infinite grid gameplay with merged number tiles" },
      { src: "/apps/2048-offline/02.jpg", alt: "2048 Offline board showing high-value tiles" },
      { src: "/apps/2048-offline/03.jpg", alt: "2048 Offline special powers to rescue a crowded grid" },
      { src: "/apps/2048-offline/04.jpg", alt: "2048 Offline global leaderboard and friend challenges" },
      { src: "/apps/2048-offline/05.jpg", alt: "2048 Offline daily and lifetime quests" },
      { src: "/apps/2048-offline/06.jpg", alt: "2048 Offline light and dark themes" },
    ],
  },
];

export type AppGroup = "games" | "media" | "tools";

/** Which shelf an app sits on: puzzle games, media players or everyday tools */
export function appGroup(app: AppEntry): AppGroup {
  if (app.applicationCategory === "GameApplication") return "games";
  if (app.applicationCategory === "MultimediaApplication") return "media";
  return "tools";
}

export const APP_GROUPS: { id: AppGroup; title: string; body: string; icon: "puzzle" | "play" | "file"; chip: string }[] = [
  { id: "games", title: "Puzzle games",    body: "Calm, clever logic and number puzzles you can play anywhere — no Wi-Fi, no timer pressure.", icon: "puzzle", chip: "chip-violet" },
  { id: "media", title: "Media players",   body: "Players for the videos and music already on your phone, from 4K films to whole TV series.",  icon: "play",   chip: "chip-pink" },
  { id: "tools", title: "Everyday tools",  body: "Small utilities that handle PDFs and receipts on the device, without uploading your files.",     icon: "file",   chip: "chip-green" },
];

/**
 * Google Play URL for a button on this site. The `referrer` carries UTM tags, which
 * Play Console reports under acquisition by campaign — so installs that start on the
 * website can be counted. Structured data keeps the plain `playStoreUrl`.
 */
export function playStoreLink(app: AppEntry, medium: string, campaign: string = app.id): string {
  const referrer = `utm_source=duostrick_site&utm_medium=${medium}&utm_campaign=${campaign}`;
  return `${app.playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}

/** Games have their page under /games, the other apps under /apps */
export const appHref = (app: AppEntry) => `/${appGroup(app) === "games" ? "games" : "apps"}/${app.id}`;

export function getAllApps(): AppEntry[] {
  return apps;
}

export function getAppById(id: string): AppEntry | null {
  return apps.find((a) => a.id === id) ?? null;
}

/** The app a blog post is about, matched on its tags */
export function getAppForPostTags(tags: string[]): AppEntry | null {
  return apps.find((a) => a.postTags.some((t) => tags.includes(t))) ?? null;
}

export function getAllAppIds(): { slug: string }[] {
  return apps.map((a) => ({ slug: a.id }));
}

export default apps;
