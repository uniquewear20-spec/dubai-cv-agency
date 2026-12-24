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
import type { Profile, TailorRequest } from "@/lib/agent/types";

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

export async function GET(req: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview" && process.env.NODE_ENV !== "development") return fail("Not found.", 404);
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
    const found = await searchJobs({ roles: profile.roles, countries: who.countries as never, remote: q.has("remote"), onsite: true, keywords: [], related: true });
    mark("search");
    const ranked = found.jobs.map(j => ({ j, m: scoreJob(j, profile) })).sort((a, b) => b.m.score - a.m.score).slice(0, 12);
    if (!ranked.length) return ok({ jobs: 0, times });
    const pseudo = pseudonymise(redactContacts(who.cv), profile.name);
    const verdicts = await shortlist(pseudo.text, lang, ranked.map(({ j }) => ({ title: j.title, company: j.company, location: j.location, description: j.description })), token);
    mark("reading"); const readingModel = aiModel();
    const best = verdicts.find(v => v.verdict === "strong") ?? verdicts[0], job = ranked[(best?.n ?? 1) - 1].j;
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

export async function POST() { return fail("Method not allowed.", 405); }
