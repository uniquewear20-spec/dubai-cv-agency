// lib/showcase/today.ts — today's date where the business is, not where the visitor is. A booking calendar that asks the
// visitor's own device offers yesterday to someone abroad, and one that asks for the UTC date does so in Dubai until 4 AM.

/** "2026-12-23" */
export const todayIn = (timeZone = "Asia/Dubai") =>
  new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** Minutes past midnight there. */
export function minutesIn(timeZone = "Asia/Dubai") {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return get("hour") * 60 + get("minute");
}
