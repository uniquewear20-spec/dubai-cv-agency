// ALIGN: one page for each area of the body. The angles are everyday figures for healthy adults, rounded from published
// studies named in `from`; the checks and the plans are general information, never a diagnosis.

import { CARE, IMG, TOOLS, type AreaId } from "./align";

export type Joint = {
  id: AreaId; name: string; line: string; move: string; verb: string; typical: number; max: number;
  tasks: [string, number][]; from: string; checks: [string, string][]; plan: [string, string, string]; img: string; alt: string;
};

export const JOINTS: Joint[] = [
  { id: "neck", name: "Neck", line: "Checking the blind spot shouldn't take your whole body.", move: "Turn your head", verb: "turns", typical: 75, max: 90,
    tasks: [["Most of an ordinary day", 50], ["Look both ways to cross the road", 54], ["Reverse a car", 68]], from: "Bennett 2002; Cobian 2009",
    checks: [["Your upper back", "When it doesn't turn, the neck does the work for both."], ["The way you sit", "Not whether it is good or bad, but how long you hold it."], ["The nerves to the arm", "Tingling or weakness in a hand changes what we do next."]],
    plan: ["Settle it: gentle turning little and often, and hands-on treatment to let it move.", "Build it: the deep muscles at the front, and the shoulders that hang from it.", "Keep it: a two-minute break you will actually take at your desk."], img: IMG.explain, alt: "A physiotherapist explaining a model of the spine" },
  { id: "shoulder", name: "Shoulder", line: "From the top shelf to a serve, it all starts with lifting your arm.", move: "Lift your arm in front of you", verb: "lifts", typical: 170, max: 180,
    tasks: [["Dress, wash and eat", 108], ["Put a plate on a high shelf", 121], ["Hang from a bar", 180]], from: "Namdari 2012; Gates 2016",
    checks: [["The shoulder blade", "It has to swing out of the way before the arm can go up."], ["Strength at the side", "Turning your arm out against our hand says a lot."], ["The neck", "Pain past the elbow often starts further up."]],
    plan: ["Settle it: find the angle that doesn't hurt and work under it.", "Build it: bands first, then weight, then weight overhead.", "Return: throws, serves and pull-ups, counted like training."], img: TOOLS[0], alt: "Kinesiology tape being applied" },
  { id: "upper", name: "Upper back", line: "It is built to turn. Most days we never ask it to.", move: "Sit, fold your arms and turn", verb: "turns", typical: 45, max: 60,
    tasks: [["Reach across a table", 32], ["Turn as far as most people can", 45]], from: "Gates 2016",
    checks: [["The ribs", "Each one is a joint, and a stiff one hurts when you breathe in."], ["The shoulder blades", "They sit on the upper back and pull on it all day."], ["Your breathing", "Shallow breathing keeps the whole area tight."]],
    plan: ["Settle it: hands-on treatment, and a rolled towel under your back.", "Build it: rowing movements and turning under load.", "Keep it: one thing you do on the hour, standing up."], img: TOOLS[1], alt: "Foam rollers and resistance bands" },
  { id: "lower", name: "Lower back", line: "Backs like to move. Even sore ones.", move: "Bend forwards from the small of your back", verb: "bends", typical: 60, max: 70,
    tasks: [["Sit down and stand up", 36], ["Pick something up with your knees bent", 42], ["Pick it up bending at the waist", 48], ["Put on your socks", 54]], from: "Hsieh and Pringle 1994; Bible 2010",
    checks: [["The hips", "Stiff hips make the back bend for them."], ["The nerves to the leg", "Reflexes, strength and feeling, every time."], ["What makes it better", "Walking, lying or sitting: the answer shapes the plan."]],
    plan: ["Settle it: keep walking, find a position that eases it, and rest less than you think.", "Build it: hips and trunk, then lifting, starting light.", "Return: the lift, the swing or the long drive that set it off, step by step."], img: TOOLS[2], alt: "The model of the spine used to explain what hurts" },
  { id: "elbow", name: "Elbow", line: "Rarely the elbow's fault. Usually the grip, the load or the week.", move: "Bend your elbow", verb: "bends", typical: 145, max: 150,
    tasks: [["Dress, wash and eat", 121], ["Hold a phone to your ear", 130]], from: "Morrey 1981; Gates 2016",
    checks: [["Your grip", "We measure it on both sides, with and without pain."], ["The shoulder", "A weak shoulder passes its work down the arm."], ["The racket or the desk", "Bring the one you use, or a photo of it."]],
    plan: ["Settle it: less of the one movement that hurts, not less of everything.", "Build it: slow lowering with a weight, which tendons like.", "Return: ten minutes on court, then twenty, then a set."], img: CARE[0], alt: "Hands mobilising a stiff joint" },
  { id: "wrist", name: "Wrist and hand", line: "Typing, falling, lifting: hands do all of it before breakfast.", move: "Bend your hand back", verb: "bends back", typical: 65, max: 80,
    tasks: [["Dress, wash and eat", 38], ["Bend as far as most people can", 65]], from: "Gates 2016",
    checks: [["The bones", "A fall onto the hand with pain at the base of the thumb needs an X-ray first."], ["The thumb", "Phones have given it a second job."], ["Where it tingles", "Which fingers go numb tells us which nerve."]],
    plan: ["Settle it: a splint for the worst hours only, and movement in between.", "Build it: grip, then weight through the hand against a wall.", "Return: press-ups, the bar or the climbing wall."], img: CARE[0], alt: "Hands mobilising a stiff joint" },
  { id: "hip", name: "Hip", line: "If you can't tie your laces, start here.", move: "Bring your knee up", verb: "bends", typical: 120, max: 135,
    tasks: [["Get out of a chair", 90], ["Get in and out of bed", 100], ["Tie your laces", 120]], from: "Sah 2023",
    checks: [["Standing on one leg", "How level you stay says more than any machine."], ["The lower back", "It likes to send its pain to the hip."], ["Your running", "Two minutes on the treadmill, filmed from behind."]],
    plan: ["Settle it: shorter steps, fewer hills, and not sleeping on that side.", "Build it: bridges, side steps with a band, then single-leg work.", "Return: walk, jog, run, by the clock and not the distance."], img: CARE[2], alt: "Stretching a leg with a strap" },
  { id: "knee", name: "Knee", line: "It is stuck between the hip and the foot, and takes the blame for both.", move: "Bend your knee", verb: "bends", typical: 140, max: 150,
    tasks: [["Walk on the flat", 70], ["Take the stairs", 90], ["Sit cross-legged", 106], ["Kneel or squat", 127], ["Sit down in the bath", 135]], from: "Rowe 2000; Frontiers in Rehabilitation Sciences 2024",
    checks: [["The hip above", "A weak hip lets the knee fall inwards on every step."], ["The ankle below", "If it won't bend, the knee pays for it on the stairs."], ["Swelling", "A knee that blew up within hours needs a doctor or a scan first."]],
    plan: ["Settle it: keep moving inside what is comfortable, and bring the swelling down.", "Build it: sit-to-stands, step-ups, then weight.", "Return: hops, turns and stops, before a match and not during one."], img: CARE[3], alt: "Compression sleeves on both knees after a hard session" },
  { id: "ankle", name: "Ankle and foot", line: "A sprain is not nothing. Do it properly once.", move: "Keep your heel down and push your knee forwards", verb: "bends", typical: 40, max: 50,
    tasks: [["Come down one step", 23], ["Push your knee over your toes, heel down", 40]], from: "studies of stepping down in healthy adults",
    checks: [["Four steps", "If you couldn't take four steps after the injury, an X-ray comes first."], ["The calf", "Twenty-five heel raises on one leg is a fair test."], ["Your balance", "Eyes shut, one foot. It goes after a sprain and has to be trained back."]],
    plan: ["Settle it: weight on it as soon as you can bear it.", "Build it: heel raises, slowly, and balance while you brush your teeth.", "Return: skipping, then hopping, then changing direction."], img: CARE[1], alt: "Balance work on a cushion" },
];
