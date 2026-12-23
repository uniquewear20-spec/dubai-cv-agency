// app/api/agent/reach/route.ts — preview only, temporary: how many real listings publish an address to apply to.
// It counts; it returns no listing, no address and no personal data. Answers 404 on the live site.
import { searchJobs } from "@/lib/agent/sources";
import { fail, ok } from "@/lib/agent/http";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SETS: [string, string[], boolean][] = [
  ["Restaurant Manager", ["AE", "SA", "QA"], false], ["Waiter", ["AE", "SA", "QA"], false], ["Chef", ["AE", "SA", "QA"], false], ["Front Office Manager", ["AE", "QA"], false],
  ["Accountant", ["AE", "SA"], false], ["Marketing Manager", ["AE", "SA"], false], ["HR Manager", ["AE", "SA"], false], ["Project Manager", ["AE", "SA"], false],
  ["Nurse", ["AE", "SA"], false], ["Sales Executive", ["AE", "SA"], false], ["Software Engineer", ["AE", "SA"], false], ["Customer Service Representative", ["AE", "SA"], false],
  ["Marketing Manager", ["GB", "FR", "DE"], true], ["Software Engineer", ["GB", "FR", "DE"], true], ["Receptionist", ["MA", "FR"], true], ["Project Manager", ["CA", "GB"], true],
];

export async function GET(req: Request) {
  if (process.env.VERCEL_ENV === "production") return fail("Not found.", 404);
  const page = Number(new URL(req.url).searchParams.get("page") ?? 0) || 0;
  const rows = await Promise.all(SETS.slice(page * 4, page * 4 + 4).map(async ([role, countries, remote]) => {
    try {
      const { jobs } = await searchJobs({ roles: [role], keywords: [], countries, remote, onsite: true, related: false });
      const by: Record<string, [number, number]> = {};
      for (const j of jobs) { const b = (by[j.source] ??= [0, 0]); b[0]++; if (j.applyEmail) b[1]++; }
      return { role, countries: countries.join(" "), listings: jobs.length, withEmail: jobs.filter(j => j.applyEmail).length, by };
    } catch (e) { return { role, countries: countries.join(" "), error: e instanceof Error ? e.message : "failed" }; }
  }));
  return ok({ page, rows });
}
