"use client";

// The time in Dubai, for opening hours and delivery cut-offs. Null on the server and for the first paint, so the
// page renders the same everywhere and fills in the moment it is running in a browser.

import { useSyncExternalStore } from "react";

export type DubaiNow = { day: number; min: number; key: string };
let cached: DubaiNow | null = null;
const read = (): DubaiNow => {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "0";
  const min = (Number(g("hour")) % 24) * 60 + Number(g("minute"));
  const key = `${g("year")}-${g("month")}-${g("day")}`;
  if (cached && cached.min === min && cached.key === key) return cached;
  cached = { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")), min, key };
  return cached;
};
const sub = (cb: () => void) => {
  const t = setInterval(cb, 20_000);
  return () => clearInterval(t);
};
export const useDubaiNow = () => useSyncExternalStore<DubaiNow | null>(sub, read, () => null);
