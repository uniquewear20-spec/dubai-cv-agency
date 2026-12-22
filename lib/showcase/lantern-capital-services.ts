// LANTERN CAPITAL: a page for each service, built round the one sheet of paper the family would keep. The families, the
// sums and the rules are invented, and nothing here is financial or legal advice.

export type Sheet = { title: string; date: string; lead: string; rows: [string, string][]; foot: string };
export type ServicePage = { id: "governance" | "investments" | "reporting" | "succession"; name: string; line: string; sheet: Sheet; gets: [string, string, string][]; with: string };

export const SERVICE_PAGES: ServicePage[] = [
  { id: "governance", name: "Family governance", line: "Most families never argue about money. They argue about who was asked.",
    sheet: { title: "The family charter", date: "Page one of six", lead: "We write this while we agree, so that it helps us when we don't.",
      rows: [["The family", "Everyone descended from our grandparents, and whoever they marry."], ["What we own together", "The business, the house in the mountains and the fund. The rest is each person's own."], ["Who decides", "Small things, one of us. Large things, the council. The house, all of us."], ["The council", "Five seats, two meetings a year, minutes within a week."], ["The young ones", "Sit in from eighteen. Vote from twenty-five."], ["When we disagree", "Sleep on it. Then the oldest and the youngest speak first."]], foot: "Signed by everyone over eighteen, in blue ink." },
    gets: [["Conversations", "With each adult alone, then all together. What is said alone stays there.", "Weeks 1 to 4"], ["A first draft", "Six pages in plain language, with the hard questions left open and marked.", "Week 6"], ["The weekend", "Two days away from home to settle those questions.", "Week 10"], ["The council", "We run the first two meetings. After that you do.", "Within the year"]], with: "Your lawyers turn the parts that must be binding into agreements." },
  { id: "investments", name: "Investment management", line: "One plan, whichever bank it sits in.",
    sheet: { title: "The plan on a page", date: "Agreed in January, read again every January", lead: "This money is for the grandchildren's education, and for sleeping at night.",
      rows: [["We need from it", "Three per cent a year, paid quarterly."], ["We can wait", "Twelve years before we touch the capital."], ["We will hold", "Between 40 and 60 parts in a hundred in shares, the rest in bonds, property and cash."], ["We will not hold", "Anything we cannot explain to each other at dinner."], ["If it falls by a fifth", "We read this page before we ring anyone."], ["Who checks", "The partners each month. The family each quarter."]], foot: "No product of ours is on this page, because we have none." },
    gets: [["The list", "Every account, fund and fee you have today, with what each really costs.", "Weeks 1 to 3"], ["The plan", "One page, like this one, in the family's own words.", "Week 5"], ["The move", "Slowly, over months, and only what needs to move.", "Months 2 to 6"], ["The watch", "We rebalance when the plan says so and not when the news does.", "Every quarter"]], with: "Your money stays in your name, at your own banks and custodians." },
  { id: "reporting", name: "Reporting", line: "If it takes more than a page, it isn't finished.",
    sheet: { title: "The third quarter", date: "To the end of September", lead: "You own a little more than in June, and owe a little less. One thing needs you.",
      rows: [["All together", "AED 51.5 million, up 0.9 since June."], ["What grew", "The share funds and the flat in London."], ["What shrank", "The Gulf shares, by a little. We would leave them."], ["What came in", "Rent, coupons and dividends: 412,000."], ["What it cost", "All fees, everywhere: 61,000."], ["What needs you", "The deposit in Dubai ends on 14 October. Renew, or move half?"]], foot: "The meeting takes forty minutes. Questions take as long as they take." },
    gets: [["The gathering", "Statements from every bank, builder and tenant, once, with your permission.", "Weeks 1 to 4"], ["The first page", "Usually the first time anyone has seen it all in one place.", "Week 6"], ["The quarter", "The page, and a meeting to go through it.", "Every quarter"], ["The archive", "Every page we have written, and the papers behind it.", "Always"]], with: "Your auditors see the same numbers you do, on the same day." },
  { id: "succession", name: "Succession and estates", line: "The best time was ten years ago. The next best is a Tuesday.",
    sheet: { title: "If something happens", date: "Kept in the blue folder, second drawer", lead: "Read this first. Nothing on it is urgent except the first line.",
      rows: [["The first day", "Call Noor. She knows who else to call. Nobody signs anything."], ["The first week", "The will, the certificates and the passports are behind this page."], ["The first month", "The business runs without a decision until the council meets."], ["The bills", "Paid from the house account. Two of you can sign."], ["The first year", "Hold everything. Sell nothing you would miss."], ["The letter", "In the envelope. Not a legal document. Read it together."]], foot: "Checked every January, and whenever a child is born." },
    gets: [["The look", "What exists already, where it is and whether it still says what you want.", "Weeks 1 to 3"], ["The gaps", "A short list in order, with who does what.", "Week 4"], ["The papers", "Drafted by your lawyers in each country you own something in.", "Months 2 to 4"], ["The folder", "This page, the papers behind it, and a morning to show the family where it is.", "Month 5"]], with: "Wills and trusts are drafted by lawyers in each place. We make sure they agree with each other." },
];

export const FAMILY = [
  { id: "g1", name: "Grandmother", tier: 0 }, { id: "g2", name: "Grandfather", tier: 0 },
  { id: "p1", name: "Eldest son", tier: 1 }, { id: "p2", name: "Daughter", tier: 1 }, { id: "p3", name: "Youngest son", tier: 1 },
  { id: "c1", name: "Granddaughter, 31", tier: 2 }, { id: "c2", name: "Grandson, 28", tier: 2 }, { id: "c3", name: "Granddaughter, 26", tier: 2 }, { id: "o", name: "Someone from outside", tier: 3 },
] as const;
export const KINDS = [
  { id: "invest", name: "Invest in something new", kin: false }, { id: "sell", name: "Sell a property", kin: false }, { id: "lend", name: "Lend to a relative", kin: true }, { id: "hire", name: "Hire a relative", kin: true },
] as const;
export const TIERS = [
  { who: ["g1"], t: "One of the two founders", d: "Decided the same day, and written down." },
  { who: ["g1", "g2"], t: "Both founders", d: "Either can say no, and doesn't have to say why." },
  { who: ["g1", "g2", "p1", "p2", "p3"], t: "The council, three of five", d: "At the next meeting, or by a call within ten days." },
  { who: ["g1", "g2", "p1", "p2", "p3", "c1", "c2", "c3"], t: "Everyone over twenty-five, six of eight", d: "In one room, with the papers sent two weeks before." },
];
export function decide(kind: string, amount: number) {
  const k = KINDS.find((x) => x.id === kind)!, base = amount < 250_000 ? 0 : amount < 2_000_000 ? 1 : amount < 10_000_000 ? 2 : 3;
  const tier = Math.min(3, base + (k.kin ? 1 : 0));
  return { tier, who: [...TIERS[tier].who, ...(kind === "hire" ? ["o"] : [])] as string[], why: kind === "hire" ? "Because it is family, it goes one level up, and someone from outside does the interview." : k.kin ? "Because it is family, it goes one level up." : "" };
}

export const HOLDINGS = [
  { n: "Current accounts", v: 2.1, bank: "In Dubai", kind: "Cash", place: "UAE" }, { n: "Fixed deposit", v: 3, bank: "In Dubai", kind: "Cash", place: "UAE" }, { n: "Dollar account", v: 1.2, bank: "In Geneva", kind: "Cash", place: "Europe" },
  { n: "Treasury bonds", v: 6.4, bank: "In Geneva", kind: "Bonds", place: "America" }, { n: "Sukuk fund", v: 3.1, bank: "In Dubai", kind: "Bonds", place: "UAE" },
  { n: "World share fund", v: 8.6, bank: "In London", kind: "Shares", place: "America" }, { n: "Gulf shares", v: 2.7, bank: "In Dubai", kind: "Shares", place: "UAE" }, { n: "Asia share fund", v: 2.4, bank: "In Geneva", kind: "Shares", place: "Asia" }, { n: "Private fund", v: 1.8, bank: "In London", kind: "Shares", place: "America" },
  { n: "Villa in Jumeirah", v: 9.5, bank: "Held directly", kind: "Property and business", place: "UAE" }, { n: "Flat in London", v: 4.8, bank: "Held directly", kind: "Property and business", place: "Europe" }, { n: "The factory", v: 5.9, bank: "Held directly", kind: "Property and business", place: "UAE" },
] as const;
export const VIEWS = [
  { id: "bank", name: "Where it is kept", groups: ["In Dubai", "In Geneva", "In London", "Held directly"], say: "Four places send four different letters. This is what most families see." },
  { id: "kind", name: "What it is", groups: ["Cash", "Bonds", "Shares", "Property and business"], say: "The same twelve things. Now it shows that two fifths of it can't be sold in a month." },
  { id: "place", name: "Where it earns", groups: ["UAE", "Europe", "America", "Asia"], say: "And that half of it depends on one country." },
] as const;

export const READY = [
  "A will for what we own in the UAE", "A will for what we own abroad", "Guardians named for the children", "A list of every account, and who can sign", "A power of attorney, registered",
  "Someone who can run the business on Monday", "The insurance, and where the policy is", "The passwords, in a sealed envelope", "A letter to the family", "Two people who know where the folder is",
];
export const READY_SAY = ["The first month would be about finding paper.", "The first month would be about finding paper.", "The first weeks would be hard, and slow.", "The hardest parts are done. The gaps are small, and known.", "Your family could think about each other, and not about forms."];
