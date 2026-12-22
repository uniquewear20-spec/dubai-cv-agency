// TERRAZZO & TEAK: a page for each project, with the recipe of its floor. The projects, sizes and times are invented;
// the budgets follow the same illustrative rates as the estimate on the home page.

import { DETAILS, MARINA, MATERIALS, PROCESS } from "./terrazzo-teak";

export type Mix = { binder: string; chips: [string, string, number][]; size: number };
export type Project = {
  id: "marina" | "villa" | "hotel" | "cafe" | "penthouse"; scope: "style" | "refresh" | "full"; m2: number; weeks: number; body: string; mix: Mix; floor: string; days: number;
  changed: [string, string][]; pics: { img: string; alt: string }[];
};
/** Chips are colour, name and how much of the mix they make up. */
export const BINDERS = [{ id: "white", name: "White cement", hex: "#ece5d8" }, { id: "sand", name: "Sand", hex: "#d8c4a1" }, { id: "olive", name: "Olive", hex: "#59603a" }, { id: "rose", name: "Clay", hex: "#b98468" }] as const;
export const SIZES = [{ id: "fine", name: "Fine" }, { id: "mixed", name: "Mixed" }, { id: "palladiana", name: "Large pieces" }] as const;

export const PROJECT_PAGES: Project[] = [
  { id: "marina", scope: "full", m2: 210, weeks: 26, body: "The owners wanted the sea from the kitchen. We took out two walls, laid one floor through every room and gave the books, the television and the bar a single wall of quarter-sawn teak.",
    floor: "One pour, eleven metres long, without a joint until the balcony door.", days: 9, mix: { binder: "white", size: 1, chips: [["#5b6236", "Olive marble", 24], ["#9a5a2b", "Teak-coloured limestone", 18], ["#c9a35a", "Brass", 6], ["#d3c3a6", "Omani beige", 34], ["#fffdf8", "White marble", 18]] },
    changed: [["Gone", "Two walls, a false ceiling and four kinds of floor."], ["Kept", "The owners' dining table, their mother's rugs and every book."], ["Made", "Fourteen metres of teak in one workshop, so the grain runs from the bar to the bedroom door."]],
    pics: [{ img: MARINA[0], alt: "The living room, under the long teak wall" }, { img: MARINA[2], alt: "The kitchen, open to the sea" }, { img: MARINA[1], alt: "The stair" }, { img: MARINA[3], alt: "The guest room" }] },
  { id: "villa", scope: "refresh", m2: 64, weeks: 14, body: "A family of nine who only ever ate in the kitchen, because the dining room was dark. We turned the table to face the garden, opened the third side and lowered the lights until they pooled on the wood.",
    floor: "Green from the garden and pink from the brick outside, so the room doesn't end at the doors.", days: 6, mix: { binder: "white", size: 1, chips: [["#3f5a43", "Green serpentine", 30], ["#cf9f88", "Pink brick", 22], ["#f6f0e4", "Shell", 26], ["#38332c", "Basalt", 10], ["#b98a58", "Honey onyx", 12]] },
    changed: [["Gone", "A wall of cupboards nobody opened."], ["Kept", "The chairs, reupholstered in olive velvet."], ["Made", "A teak table for fourteen, in two halves, so it could come through the door."]],
    pics: [{ img: DETAILS[0], alt: "A brass pull set into teak" }, { img: MATERIALS[1], alt: "Quarter-sawn teak in raking light" }] },
  { id: "hotel", scope: "full", m2: 320, weeks: 34, body: "Eighteen rooms share this lobby, so it has to be a hall at noon, a lounge at six and somewhere to wait for a taxi at four in the morning. The old beams stayed where they were. Everything else was drawn around them.",
    floor: "Laid the old way, in large broken pieces, by a man of sixty-one and his two sons.", days: 21, mix: { binder: "sand", size: 2, chips: [["#b5793a", "Ochre limestone", 28], ["#5a3a24", "Brown marble", 20], ["#efe2c6", "Cream marble", 32], ["#8f8474", "Creek stone", 14], ["#c9a35a", "Brass", 6]] },
    changed: [["Gone", "A reception desk the size of a bus."], ["Kept", "Eleven timber beams and the arches they sit on."], ["Made", "Low seats in teak and rope, light enough for two people to move for a wedding."]],
    pics: [{ img: DETAILS[1], alt: "A curved teak corner" }, { img: PROCESS[2], alt: "Reviewing drawings on site" }] },
  { id: "cafe", scope: "refresh", m2: 95, weeks: 16, body: "The brief was one line: nobody should feel watched while they drink coffee alone. So the counter bends, twelve seats look at the barista or at nothing, and no two people sit face to face.",
    floor: "Not a floor this time. The counter was cast in one piece, upside down, and turned over by eight people.", days: 12, mix: { binder: "olive", size: 0, chips: [["#f4ecdc", "White marble", 34], ["#c9a35a", "Brass", 14], ["#a9b08a", "Sea glass", 20], ["#2c2f20", "Black basalt", 20], ["#d9b9a0", "Pink limestone", 12]] },
    changed: [["Gone", "Six tables for two."], ["Kept", "The roller door, and the oil stain by it."], ["Made", "One bend, 7.4 metres long, polished for twelve days."]],
    pics: [{ img: DETAILS[2], alt: "A terrazzo step" }, { img: MATERIALS[3], alt: "Brushed brass" }] },
  { id: "penthouse", scope: "style", m2: 48, weeks: 8, body: "Fifty-one floors up, with glass on two sides, a bedroom can feel like an airport. We brought the ceiling down in timber, kept the bed low and let linen take the light before it reaches your eyes.",
    floor: "Only the bathroom and one step. Pale enough to walk on barefoot at five in the morning without waking up.", days: 5, mix: { binder: "white", size: 0, chips: [["#c4b8ac", "Oyster", 36], ["#7d8a92", "Blue-grey marble", 18], ["#ffffff", "White marble", 24], ["#b99b7d", "Travertine", 16], ["#c9a35a", "Brass", 6]] },
    changed: [["Gone", "Thirty-two spotlights."], ["Kept", "The view, and the chair he reads in."], ["Made", "A headboard in oak that hides the switches, the sockets and the glass of water."]],
    pics: [{ img: DETAILS[3], alt: "Olive velvet" }, { img: PROCESS[3], alt: "A pendant light being hung from a ladder" }] },
];
