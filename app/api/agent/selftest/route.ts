// TEMPORARY, preview only. Runs the agent's real chain for an invented candidate: live search, ranking, the AI reading,
// one written application, and returns what came out so it can be read. Delete before publishing.
import type { NextRequest } from "next/server";
import { aiModel, checkDraft, costOf, draftWithRetry, shortlist } from "@/lib/agent/claude";
import { fail, ok } from "@/lib/agent/http";
import { allow } from "@/lib/agent/limits";
import { pseudonymise } from "@/lib/agent/privacy";
import { scoreJob } from "@/lib/agent/score";
import { searchJobs } from "@/lib/agent/sources";
import { redactContacts } from "@/lib/agent/text";
import type { Profile, TailorRequest } from "@/lib/agent/types";

export const maxDuration = 300;
const NAME = "Sara Haddad";
const CV = `Sara Haddad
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

export async function GET(req: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview") return fail("Not found.", 404);
  if (!allow("selftest", "all", 6, 60 * 60_000)) return fail("Enough for now.", 429);
  const q = new URL(req.url).searchParams, lang = (["fr", "ar"].includes(q.get("lang") ?? "") ? q.get("lang") : "en") as TailorRequest["lang"];
  const token = req.headers.get("x-vercel-oidc-token") ?? undefined, t0 = Date.now(), times: Record<string, number> = {};
  const mark = (k: string) => { times[k] = Date.now() - t0; };
  const profile = { name: NAME, headline: "Restaurant Manager, fine dining", roles: ["Restaurant Manager"], languages: ["Arabic", "English", "French"], skills: ["Revenue management", "Menu engineering", "Cost control", "HACCP", "Micros POS", "Upselling", "Staff training"], countries: ["AE", "SA", "QA"], remote: false, onsite: true, years: 9 };
  try {
    const found = await searchJobs({ roles: profile.roles, countries: profile.countries, remote: false, onsite: true, keywords: [], related: true });
    mark("search");
    const ranked = found.jobs.map(j => ({ j, m: scoreJob(j, profile as unknown as Profile) })).sort((a, b) => b.m.score - a.m.score).slice(0, 12);
    if (!ranked.length) return ok({ jobs: 0, times });
    const pseudo = pseudonymise(redactContacts(CV), NAME);
    const verdicts = await shortlist(pseudo.text, lang, ranked.map(({ j }) => ({ title: j.title, company: j.company, location: j.location, description: j.description })), token);
    mark("reading"); const readingModel = aiModel();
    const best = verdicts.find(v => v.verdict === "strong") ?? verdicts[0], job = ranked[(best?.n ?? 1) - 1].j;
    const request: TailorRequest = { access: { kind: "paypal", proof: "SELFTEST" }, lang, profile: { name: pseudo.name, headline: profile.headline, roles: profile.roles, languages: profile.languages, skills: profile.skills }, cvText: pseudo.text, job: { title: job.title, company: job.company, location: job.location, description: job.description, url: job.url } };
    const { draft, dropped } = await draftWithRetry(request, token);
    mark("writing");
    return ok({
      times, model: aiModel(), readingModel, worstCost: costOf(9000, 6000, aiModel()), found: found.jobs.length, withAddress: found.jobs.filter(j => j.applyEmail).length,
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
