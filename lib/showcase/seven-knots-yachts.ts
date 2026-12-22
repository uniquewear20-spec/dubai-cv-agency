// What SEVEN KNOTS' yacht pages add: deck plans to scale, draft and what is on board. Invented for the concept.
import { DETAILS, DOING, IMG, type YachtId } from "./seven-knots";

export type Room = { id: string; name: string; /** metres from the bow, then metres from the centre line */ x: [number, number]; y?: [number, number]; kind: "bed" | "twin" | "sofa" | "table" | "sun" | "helm" | "galley" | "engine" | "toys" | "platform" | "crew"; text: string; img?: string };
export type Deck = { id: string; name: string; from: number; to: number; rooms: Room[] };
export type Yacht = { beam: number; draft: number; top: number; built: string; water: string; decks: Deck[]; first: string; aboard: string[] };

export const MORE: Record<YachtId, Yacht> = {
  lulu: {
    beam: 7.6,
    draft: 2.3,
    top: 16,
    built: "Steel hull, teak decks",
    water: "9,000 litres",
    first: "aft",
    decks: [
      {
        id: "fly", name: "Flybridge", from: 12, to: 32,
        rooms: [
          { id: "helm", name: "Upper helm", x: [12, 16], kind: "helm", text: "The captain drives from here in good weather. Children may take the wheel at anchor.", img: DETAILS[1] },
          { id: "fly", name: "The long sofa", x: [16, 25], kind: "sofa", text: "Seats eighteen around two tables, under an awning until the sun is low enough to fold it back.", img: DOING[3] },
          { id: "sun", name: "Sunbeds", x: [25, 32], kind: "sun", text: "Six of them at the back, out of the wind.", img: IMG.deck },
        ],
      },
      {
        id: "main", name: "Main deck", from: 0, to: 40,
        rooms: [
          { id: "fore", name: "Foredeck", x: [3, 10], kind: "sun", text: "The quiet end. Two wide sunbeds, and the best place to look for turtles.", img: DETAILS[0] },
          { id: "owner", name: "Owner's cabin", x: [10, 17], kind: "bed", text: "The full width of the yacht, with a window on each side and its own bathroom.", img: DETAILS[3] },
          { id: "galley", name: "Galley", x: [17, 20.5], kind: "galley", text: "Lulu's chef works here. Tell us on the form what you like and what you can't eat.", img: DETAILS[2] },
          { id: "saloon", name: "Saloon", x: [20.5, 30], kind: "sofa", text: "White leather, teak and glass on three sides. Cool in August, open to the wind in January.", img: IMG.salon },
          { id: "aft", name: "Aft deck", x: [30, 36.6], kind: "table", text: "The long table, in the shade. Lunch for ten sitting down, or eighteen with plates on their knees.", img: DOING[1] },
          { id: "swim", name: "Swim platform", x: [38.2, 40], kind: "platform", text: "Teak, the width of the stern, and level with the water at anchor.", img: DOING[0] },
        ],
      },
      {
        id: "lower", name: "Lower deck", from: 4, to: 37,
        rooms: [
          { id: "crew", name: "Crew", x: [5, 11], kind: "crew", text: "Seven people look after eighteen guests. They sleep on board when you do." },
          { id: "twin-p", name: "Twin cabin, port", x: [11, 16.5], y: [-4, 0], kind: "twin", text: "Two single beds that push together, and a bathroom with a proper shower.", img: DETAILS[3] },
          { id: "twin-s", name: "Twin cabin, starboard", x: [11, 16.5], y: [0, 4], kind: "twin", text: "The mirror of the other one, and just as quiet.", img: DETAILS[3] },
          { id: "vip", name: "Guest cabin", x: [16.5, 23], kind: "bed", text: "The widest part of the hull, so the largest bed after the owner's.", img: DETAILS[3] },
          { id: "engine", name: "Engines", x: [23, 31], kind: "engine", text: "Two diesels. They are off by midnight, and so is the generator." },
          { id: "toys", name: "Tender and toys", x: [31, 36.6], kind: "toys", text: "The tender, the jet ski, four paddleboards and snorkels in every size.", img: DOING[2] },
        ],
      },
    ],
    aboard: ["Four paddleboards and two kayaks", "Snorkels, fins and life jackets in every size", "Towels, sun cream and a dry bag each", "Water, juice, fruit and coffee all day"],
  },
  dana: {
    beam: 5.8,
    draft: 1.2,
    top: 24,
    built: "Fibreglass hull, teak decks",
    water: "2,400 litres",
    first: "swim",
    decks: [
      {
        id: "fly", name: "Flybridge", from: 7, to: 17,
        rooms: [
          { id: "helm", name: "Upper helm", x: [7, 9.6], kind: "helm", text: "Two seats, so someone can sit next to the captain and ask questions.", img: DETAILS[1] },
          { id: "fly", name: "Sofa and sunbed", x: [9.6, 17], kind: "sofa", text: "Seats eight. The back folds flat into one large sunbed.", img: DOING[3] },
        ],
      },
      {
        id: "main", name: "Main deck", from: 0, to: 24,
        rooms: [
          { id: "fore", name: "Foredeck", x: [2, 6.4], kind: "sun", text: "One wide sunbed right over the bow.", img: DETAILS[0] },
          { id: "saloon", name: "Saloon", x: [6.4, 14.2], kind: "sofa", text: "The kitchen, the sofa and the helm in one bright room. The doors at the back slide away.", img: DETAILS[2] },
          { id: "aft", name: "Aft deck", x: [14.2, 20.4], kind: "table", text: "A table for eight in the shade of the flybridge.", img: DOING[1] },
          { id: "swim", name: "Swim platform", x: [22, 24], kind: "platform", text: "It lowers into the water, so children and grandparents can walk in.", img: DOING[0] },
        ],
      },
      {
        id: "lower", name: "Lower deck", from: 2, to: 20,
        rooms: [
          { id: "bow", name: "Bow cabin", x: [2.4, 7.2], kind: "bed", text: "A double under a skylight you can open to the stars.", img: DETAILS[3] },
          { id: "owner", name: "Main cabin", x: [7.2, 12.4], kind: "bed", text: "The full width of the hull, with a sofa under each window.", img: DETAILS[3] },
          { id: "twin", name: "Twin cabin", x: [12.4, 15.2], kind: "twin", text: "Two singles. It is where the children always want to be.", img: DETAILS[3] },
          { id: "engine", name: "Engines and crew", x: [15.2, 20.4], kind: "engine", text: "Two diesels, and a cabin for the four who sail her." },
        ],
      },
    ],
    aboard: ["Two paddleboards", "Snorkels, fins and life jackets in every size", "Towels, sun cream and a dry bag each", "Water, juice, fruit and coffee all day"],
  },
};
/** Metres of water we like to keep under the keel. */
export const CLEAR = 0.6;
/** The seabed off the sandbank drops one metre in every this many. */
export const SLOPE = 28;
