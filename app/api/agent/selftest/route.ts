// TEMPORARY, preview only. Runs the agent's real chain for an invented candidate: live search, ranking, the AI reading,
// one written application, and returns what came out so it can be read. Delete before publishing.
import type { NextRequest } from "next/server";
import { aiModel, checkDraft, costOf, draftWithRetry, shortlist } from "@/lib/agent/claude";
import { parseCv } from "@/lib/agent/cvparse";
import { fail, ok } from "@/lib/agent/http";
import { allow } from "@/lib/agent/limits";
import { pseudonymise } from "@/lib/agent/privacy";
import { scoreJob } from "@/lib/agent/score";
import { searchJobs } from "@/lib/agent/sources";
import { redactContacts } from "@/lib/agent/text";
import type { Job, Profile, TailorRequest } from "@/lib/agent/types";
import { sendPaidOrderEmails, sendPaymentStatusEmails, type OrderFacts } from "@/lib/checkout/orders";
import { mailEvent, mailOutcome, sendMail } from "@/lib/email";
import { PLANS } from "@/lib/offer/plans";

export const maxDuration = 300;
const SARA = `Sara Haddad
Restaurant Manager | Fine Dining and All-Day Dining | Dubai, UAE
sara.haddad@example.com | +971 50 000 0000 | linkedin.com/in/sara-haddad-example

PROFESSIONAL SUMMARY
Restaurant manager with 9 years in Dubai hospitality, from supervisor to running a 140-seat fine-dining room. Known for steady teams, clean cost control and guests who come back.

EXPERIENCE
Restaurant Manager, Ocean Grill DIFC, Jan 2021 - Present
- Lead a team of 32 across two dining rooms serving about 260 covers a night
- Increased revenue by 18% in 2023 through menu engineering and upselling training
- Cut food cost from 31% to 27% with weekly stock counts and supplier renegotiation
- Rebuilt the rota around bookings, reducing overtime by 22 hours a week
Assistant Restaurant Manager, Palm Terrace Hotel, Mar 2017 - Dec 2020
- Ran breakfast and dinner service in a 180-seat all-day dining restaurant
- Trained 45 new starters and wrote the service manual still used by the outlet
- Handled guest complaints and brought the review score from 4.2 to 4.6
Restaurant Supervisor, Casa Verde, Jun 2015 - Feb 2017
- Supervised a floor team of 12 and closed the tills every evening

EDUCATION
BA Hospitality Management, Example University, 2015

SKILLS
Revenue management, Menu engineering, Cost control, Rota planning, Micros POS, Opera, HACCP, Upselling, Staff training, Excel

LANGUAGES
Arabic (native), English (fluent), French (intermediate)`;
const KARIM = `Karim Belhaj
Comptable senior | Dubaï, Émirats arabes unis
karim.belhaj@example.com | +971 50 000 0001

PROFIL
Comptable avec 8 ans d'expérience en comptabilité générale, clôtures mensuelles et TVA aux Émirats.

EXPÉRIENCE PROFESSIONNELLE
Comptable senior, Gulf Marine Trading LLC, Févr. 2020 - Présent
- Prépare les clôtures mensuelles de 4 sociétés en 6 jours ouvrés
- Dépose les déclarations de TVA trimestrielles sans pénalité depuis 2020
- A réduit les créances de plus de 90 jours de 1,2 million à 340 000 AED
- Encadre 2 comptables juniors
Comptable, Atlas Distribution, Sept. 2016 - Janv. 2020
- Tenait la comptabilité fournisseurs, environ 450 factures par mois
- A migré la comptabilité de Sage vers Oracle NetSuite

FORMATION
Licence en comptabilité et finance, Université Exemple, 2016

COMPÉTENCES
Comptabilité générale, TVA, Rapprochements bancaires, Oracle NetSuite, Sage, Excel, IFRS, Audit

LANGUES
Français (langue maternelle), Arabe (courant), Anglais (courant)`;
const PEOPLE = { sara: { cv: SARA, role: "Restaurant Manager", countries: ["AE", "SA", "QA"] }, karim: { cv: KARIM, role: "Accountant", countries: ["AE", "SA", "QA"] } };

/** Invented listings, for pictures of the agent that show no real employer. */
const DEMO: [string, string, string][] = [
  ["Restaurant Manager", "Marina Table Group", "Lead a fine-dining restaurant in Dubai: revenue management, menu engineering, team of 40, HACCP and cost control. Upselling and Micros POS experience required. A HACCP Level 3 certificate is an advantage. English is required, French is a plus. You will report to the director of operations, plan the rota, run weekly stock counts and coach the floor team."],
  ["Restaurant Manager", "Harbour Hotels", "Run an all-day dining outlet in a five-star hotel. Guest experience, budgeting, P&L management, team of 25, HACCP. Opera and Micros POS. You will own the budget and the guest score of the outlet and work with the executive chef on the menu."],
  ["Assistant Restaurant Manager", "Casa Lena", "Support the manager of a busy Italian restaurant: floor service, upselling training, stock counts and supplier orders. Two years in a similar position. Shifts include weekends, and service charge is shared with the team."],
  ["Fine Dining Restaurant Manager", "Pearl & Palm", "Opening team for a new fine dining room of 90 covers. Menu engineering, cost control, recruitment and training. Experience of an opening is welcome. You will build the team, write the service sequence and run the soft opening."],
  ["Restaurant Operations Manager", "Souk Kitchens", "Oversee four casual restaurants: revenue, food cost, rota and hygiene. Strong Excel. Reports to the CEO. You will visit every site each week, present the figures and lead four restaurant managers."],
];

export async function GET(req: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview" && process.env.NODE_ENV !== "development") return fail("Not found.", 404);
  // ?mail=<id>,<id>: what became of mails this server sent, as the sending service tells it
  const ids = new URL(req.url).searchParams.get("mail");
  if (ids) return ok({ mail: Object.fromEntries(await Promise.all(ids.split(",").slice(0, 30).map(async id => [id, await mailEvent(id)] as const))) });
  // ?outcome=1: one mail to an address that takes everything and one to an address that refuses everything (the sending
  // service's own test addresses), and how long each answer took to come back
  if (new URL(req.url).searchParams.has("outcome")) {
    if (!allow("selftest-outcome", "all", 6, 60 * 60_000)) return fail("Enough for now.", 429);
    const rows = [];
    for (const to of ["delivered+zenith@resend.dev", "bounced+zenith@resend.dev"]) {
      const t = Date.now(), { id } = await sendMail({ to, fromName: "Sara Haddad via Zenith", subject: "TEST: Application for Restaurant Manager", text: "A test of how the AI job agent learns what became of an application." });
      const sent = Date.now() - t, outcome = await mailOutcome(id, 30_000);
      rows.push({ to, id, sentAfter: sent, outcome, answerAfter: Date.now() - t - sent });
    }
    return ok({ rows });
  }
  if (!allow("selftest", "all", 6, 60 * 60_000)) return fail("Enough for now.", 429);
  const q = new URL(req.url).searchParams, lang = (["fr", "ar"].includes(q.get("lang") ?? "") ? q.get("lang") : "en") as TailorRequest["lang"];
  const token = req.headers.get("x-vercel-oidc-token") ?? undefined, t0 = Date.now(), times: Record<string, number> = {};
  const mark = (k: string) => { times[k] = Date.now() - t0; };
  const who = PEOPLE[q.get("who") === "karim" ? "karim" : "sara"], f = parseCv(who.cv);
  const profile: Profile = {
    name: f.name?.value ?? "", email: "", phone: "", headline: f.headline?.value ?? "", roles: [who.role], countries: who.countries, remoteOk: q.has("remote"), onsiteOk: true, relatedTitles: true,
    salaryMin: null, salaryCurrency: "AED", salaryPeriod: "month", languages: f.languages?.value.map(l => l.name) ?? [], skills: f.skills?.value ?? [], excludeCompanies: [],
    cvText: who.cv, cvFileName: null, experience: f.jobs?.value, yearsExperience: f.years?.value ?? null, education: f.education?.value, certifications: f.certifications?.value, updatedAt: null,
  };
  try {
    const found = q.has("demo") ? { jobs: DEMO.map(([title, company, description], i) => ({ id: `demo-${i}`, title, company, source: "himalayas", location: "United Arab Emirates", description, url: "https://example.com", applyEmail: null, postedAt: new Date().toISOString(), remote: false, salary: null, salaryRange: null, tags: [] })) as Job[] } : await searchJobs({ roles: profile.roles, countries: who.countries as never, remote: q.has("remote"), onsite: true, keywords: [], related: true });
    mark("search");
    const ranked = found.jobs.map(j => ({ j, m: scoreJob(j, profile) })).sort((a, b) => b.m.score - a.m.score).slice(0, 12);
    if (!ranked.length) return ok({ jobs: 0, times });
    const pseudo = pseudonymise(redactContacts(who.cv), profile.name);
    const verdicts = await shortlist(pseudo.text, lang, ranked.map(({ j }) => ({ title: j.title, company: j.company, location: j.location, description: j.description })), token);
    mark("reading"); const readingModel = aiModel();
    const best = q.has("demo") ? { n: 1 } : verdicts.find(v => v.verdict === "strong") ?? verdicts[0], job = ranked[(best?.n ?? 1) - 1].j;
    const request: TailorRequest = { access: { kind: "paypal", proof: "SELFTEST" }, lang, profile: { name: pseudo.name, headline: profile.headline, roles: profile.roles, languages: profile.languages, skills: profile.skills }, cvText: pseudo.text, job: { title: job.title, company: job.company, location: job.location, description: job.description, url: job.url } };
    const { draft, dropped } = await draftWithRetry(request, token);
    mark("writing");
    return ok({
      candidate: { name: profile.name, headline: profile.headline, years: profile.yearsExperience, languages: profile.languages, skills: profile.skills, jobs: profile.experience?.length }, times, model: aiModel(), readingModel, worstCost: costOf(9000, 6000, aiModel()), found: found.jobs.length, withAddress: found.jobs.filter(j => j.applyEmail).length,
      reading: verdicts.map(v => ({ ...v, title: ranked[v.n - 1].j.title, company: ranked[v.n - 1].j.company, place: ranked[v.n - 1].j.location, rank: ranked[v.n - 1].m.score })),
      job: { title: job.title, company: job.company, location: job.location, url: job.url, description: job.description.slice(0, 1800) },
      dropped, warnings: checkDraft(draft, pseudo.text, job.description, profile.skills, profile.languages), draft: pseudo.restore(draft),
    });
  } catch (err) {
    mark("failed");
    return ok({ error: err instanceof Error ? err.message : String(err), times, model: aiModel() });
  }
}

/** Sends the order emails of an invented, clearly marked test order: { to, what: ["paid-en", "declined-fr", "pending-ar", "apply"] }. */
export async function POST(req: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview" && process.env.NODE_ENV !== "development") return fail("Not found.", 404);
  if (!allow("selftest-mail", "all", 12, 60 * 60_000)) return fail("Enough for now.", 429);
  const { to, what } = (await req.json().catch(() => ({}))) as { to?: string; what?: string[] };
  if (!to || !/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(to) || !Array.isArray(what)) return fail("invalid");
  for (const w of what.slice(0, 8)) {
    const [kind, l] = w.split("-"), lang = (l === "fr" || l === "ar" ? l : "en") as OrderFacts["lang"];
    const order: OrderFacts = {
      orderId: "TESTORDER0000001", ref: `ZN-TEST-${lang.toUpperCase()}`, lang, label: "TEST ORDER, nothing was paid: Career Automation", tier: "executive", items: [],
      amountUsd: "122.26", amountAed: 449, captureId: "TEST", captureStatus: "TEST", payerEmail: to, payerName: "Test Customer", ebook: true, plan: PLANS.executive, brief: true,
    };
    if (kind === "paid") await sendPaidOrderEmails(order, "confirmation page");
    else if (kind === "declined" || kind === "pending") await sendPaymentStatusEmails(order, kind, "test");
    else if (kind === "apply") await sendMail({ to, replyTo: to, fromName: "Sara Haddad via Zenith", subject: "TEST: Application for Restaurant Manager", text: "This is a test of the email the AI job agent sends to an employer. The candidate and the job are invented.\n\nDear team,\n\nI am applying for the Restaurant Manager position. My CV is attached.\n\nSara Haddad", attachments: [{ filename: "Sara Haddad CV.txt", content: Buffer.from(SARA), contentType: "text/plain" }] });
  }
  return ok({ done: what.slice(0, 8) });
}
