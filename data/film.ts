/**
 * The film on the home page: which games are in it, in which order, and what is said about them.
 *
 * TO CHANGE THE TOP GAMES: move, remove or add lines here. Nothing else has to change.
 *  - scene: a scene made for one game ("islemend", "mailferry", "nonoglow", "slumbermoss", "pocket"), or "card",
 *    which works for every game in data/webgames.ts and uses its main picture (public/games/<id>/wide.webp).
 *  - game:  the game's id. It gives the scene its buttons.
 *  - join:  how the camera gets there from the scene before: "sky" (sinks through the same sky), "clouds" (sinks
 *    through the clouds to the place below), "sail" (to the right, while evening falls), "beam" (the lighthouse turns
 *    night into morning; best after "nonoglow") or "eye" (into the open eye; best after "slumbermoss").
 * Four to six scenes is a good length. All games are listed below the film anyway.
 */
export type SceneId = "islemend" | "mailferry" | "nonoglow" | "slumbermoss" | "pocket" | "card";
export type Join = "sky" | "clouds" | "sail" | "beam" | "eye";
export interface FilmScene { scene: SceneId; game?: string; join: Join; title: string; text: string; dark?: boolean }

export const FILM: FilmScene[] = [
  { scene: "islemend", game: "islemend", join: "sky", title: "The storm broke the islands. You mend them.", text: "Swap the tiles until the farm, the castle and the candy factory are whole again. There's a new island every day." },
  { scene: "mailferry", game: "mailferry", join: "clouds", title: "One old letter, and no address left on it.", text: "Play solitaire to cross the lake with Nell, and find out who has been waiting for it." },
  { scene: "nonoglow", game: "nonoglow", join: "sail", dark: true, title: "Every picture you solve switches a light on.", text: "A storm left the town dark. The numbers tell you which squares to light, and you never have to guess." },
  { scene: "slumbermoss", game: "slumbermoss", join: "beam", title: "You thought it was a hill.", text: "Brush off the dust, let the moss grow, and be gentle. Something is asleep under there." },
  { scene: "pocket", join: "eye", title: "Some of them fit in your pocket.", text: "Bunny Queens, Arrowello, Bambloo and ZigSnack are free on Google Play and work without a connection." },
];
