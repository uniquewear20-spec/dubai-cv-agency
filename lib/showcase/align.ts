// ALIGN: a fictional physiotherapy and sports rehabilitation clinic in Al Quoz. A concept website by
// Zenith Dubai. The clinic, physios, prices and diary are invented. The pain finder only suggests which
// appointment to book; it does not diagnose. The warning signs listed are general ones that call for a
// doctor before physiotherapy; 998 is the UAE ambulance number.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261127_014246_15d174ca-6533-43ad-a734-d4ac08f53733"),
  heroTall: hf("hf_20261127_091454_d15a036c-90a3-4148-9d53-15b1fec35d25"),
  calf: hf("hf_20261127_091557_50206169-ed63-4904-b8ee-eed36091690f"),
  explain: hf("hf_20261127_093120_60e0eae9-9a19-4f0e-948f-8c892fc3f7cf"),
  building: hf("hf_20261127_095953_8b348892-d108-40b4-8f91-8d7973c041e6"),
  calm: hf("hf_20261127_100009_d9b780b3-2166-427e-b4b1-620c557e80e9"),
};
export const SPACES = crop("hf_20261127_093132_713b8aec-84d3-4e64-b0be-4436594f48aa", 2720, 1536, [[0, 0, 1343, 751], [1378, 0, 1342, 751], [0, 786, 1343, 750], [1378, 786, 1342, 750]]);
export const TOOLS = crop("hf_20261127_094818_63b0028a-a7d5-48bb-803c-6b0ce9ebe741", 2048, 2048, [[0, 0, 1014, 1014], [1033, 0, 1015, 1014], [0, 1033, 1014, 1015], [1033, 1033, 1015, 1015]]);
export const CARE = crop("hf_20261127_094834_d1415a19-7c8f-42e4-a157-83f59259b073", 1760, 2352, [[0, 0, 871, 1167], [889, 0, 871, 1167], [0, 1185, 871, 1167], [889, 1185, 871, 1167]]);

/** Areas on the body map (viewBox 0 0 200 360, seen from behind). */
export type AreaId = "neck" | "shoulder" | "upper" | "lower" | "elbow" | "wrist" | "hip" | "knee" | "ankle";
export const AREAS: { id: AreaId; name: string; spots: [number, number][]; often: string; who: string }[] = [
  { id: "neck", name: "Neck", spots: [[100, 56]], often: "Desk and phone posture, sleeping awkwardly, whiplash, stress held in the shoulders.", who: "maya" },
  { id: "shoulder", name: "Shoulder", spots: [[64, 76], [136, 76]], often: "Throwing and racket sports, the gym, lifting overhead, and stiffness that creeps in after forty.", who: "omar" },
  { id: "upper", name: "Upper back", spots: [[100, 98]], often: "Long hours at a screen, rowing and swimming, and a weak middle back.", who: "maya" },
  { id: "lower", name: "Lower back", spots: [[100, 150]], often: "Lifting, sitting all day, sudden twists, and the months after pregnancy.", who: "maya" },
  { id: "elbow", name: "Elbow", spots: [[52, 128], [148, 128]], often: "Padel and tennis, the gym, and repeating one movement at work.", who: "omar" },
  { id: "wrist", name: "Wrist and hand", spots: [[44, 186], [156, 186]], often: "Typing, a fall onto the hand, climbing and weights.", who: "omar" },
  { id: "hip", name: "Hip", spots: [[82, 184], [118, 184]], often: "Running, football, long drives and stiffness in the morning.", who: "sara" },
  { id: "knee", name: "Knee", spots: [[84, 252], [116, 252]], often: "Running, football and padel, twisting, and the stairs.", who: "sara" },
  { id: "ankle", name: "Ankle and foot", spots: [[86, 326], [114, 326]], often: "A rolled ankle, more running than last month, and heel pain first thing.", who: "sara" },
];

export const HOW_LONG = [
  { id: "new", name: "Under two weeks" },
  { id: "weeks", name: "Two to six weeks" },
  { id: "long", name: "Longer than six weeks" },
] as const;
export const CAUSE = [
  { id: "sport", name: "Sport or training" },
  { id: "work", name: "Work or posture" },
  { id: "fall", name: "A fall or an accident" },
  { id: "unknown", name: "Not sure" },
] as const;

export const PHYSIOS = {
  maya: { name: "Maya", role: "Physiotherapist, spines and posture", days: [1, 2, 3, 4, 6] },
  omar: { name: "Omar", role: "Sports physiotherapist, shoulders and racket sports", days: [0, 1, 3, 4, 5] },
  sara: { name: "Sara", role: "Sports physiotherapist, runners and knees", days: [0, 2, 3, 5, 6] },
} as const;
export type PhysioId = keyof typeof PHYSIOS;

export const VISITS = {
  sports: { name: "Sports assessment", mins: 60, aed: 450, line: "A full assessment with movement and strength tests, and your first treatment." },
  assess: { name: "First assessment", mins: 45, aed: 380, line: "Questions, a hands-on assessment, an explanation and your first treatment." },
} as const;

export const RED_FLAGS = [
  "Numbness around the groin or buttocks, or a change in your bladder or bowels, with back pain",
  "Weakness that is getting worse in an arm or a leg",
  "Pain after a serious fall or a car accident",
  "Fever, or weight loss you can't explain, with the pain",
  "Pain in the chest, or pain that keeps you awake whatever position you lie in",
];

export const TREATMENTS = [
  { name: "Sports physiotherapy", line: "Assessment, hands-on treatment and a plan that gets you back to your sport, not just out of pain." },
  { name: "Manual therapy", line: "Joint mobilisation and soft-tissue work to settle pain enough for exercise to do its job." },
  { name: "Hydrotherapy", line: "Exercise in a warm pool, for the weeks after surgery or when land is still too much." },
  { name: "Strength and conditioning", line: "Small-group sessions on the gym floor, for when treatment ends and training begins." },
  { name: "Pre- and post-natal care", line: "Back and pelvic pain in pregnancy, and a careful return to exercise after it." },
  { name: "Return to running", line: "A treadmill analysis and a twelve-week plan back to the distance you love." },
];

export const PRICES = [
  { name: "Sports assessment, 60 minutes", aed: 450 },
  { name: "First assessment, 45 minutes", aed: 380 },
  { name: "Follow-up, 30 minutes", aed: 300 },
  { name: "Hydrotherapy, 45 minutes", aed: 320 },
  { name: "Small-group strength, 60 minutes", aed: 120 },
];

export const FIRST = [
  { t: "We talk", d: "What happened, what you do all day, and what you want to get back to." },
  { t: "We assess", d: "How you move, where it is strong and where it isn't, and what makes the pain better or worse." },
  { t: "We explain", d: "What we think is going on, in plain words and with the model if it helps." },
  { t: "We plan", d: "Treatment that day, exercises for home and an honest guess at how many visits it will take." },
];

export const FAQ = [
  { q: "Is ALIGN a real clinic?", a: "No. ALIGN is a concept website designed by Zenith Dubai to show what a clinic's site can do. The clinic, physiotherapists, prices and diary are invented, and the photographs are AI-generated. Requests go to Zenith Dubai, not to a clinic." },
  { q: "Do I need a referral from a doctor?", a: "Not to see a physiotherapist. Some insurers ask for one before they pay, so check your policy, and see a doctor first if any of the warning signs on this page apply to you." },
  { q: "What should I wear?", a: "Something you can move in: shorts for knees and hips, a vest or sports top for shoulders and backs." },
  { q: "How many sessions will I need?", a: "It depends on the problem and on you. We give you our honest estimate at the end of the first visit, and we review it every few sessions." },
];

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
