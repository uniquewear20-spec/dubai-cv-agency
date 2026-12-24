// lib/agent/limits.ts — server only. Counts emails sent for customers, AI spending and request rates. What a package
// allows is written in lib/offer/plans.ts; how much of it is used is kept by lib/agent/account.ts.
//
// Counts live in Redis when one is connected (Vercel KV / Upstash: KV_REST_API_URL + KV_REST_API_TOKEN,
// or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN). Without it, each server instance counts
// on its own, which is best-effort only.

import { PER_DAY } from "@/lib/offer/plans";
import type { Usage } from "./types";

const num = (name: string, fallback: number) => {
  const v = Number(process.env[name]);
  return Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback;
};

function redisConfig(): { url: string; token: string } | null {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL)?.trim();
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)?.trim();
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export const sharedLimits = (): boolean => redisConfig() !== null;

// The preview and the live site share one store (the free plan has one database), so everything the preview writes
// carries a prefix of its own: a test never touches a customer's account, the counts or the spending of the live site.
const SPACE = process.env.VERCEL_ENV === "preview" ? "preview:" : "";

/** Runs commands in one round trip. The second word of every command is its key. */
export async function redis(cmds: (string | number)[][]): Promise<unknown[]> {
  const cfg = redisConfig()!;
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds.map(([op, key, ...rest]) => [op, `${SPACE}${key}`, ...rest])),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  const failed = out.find(r => r.error);
  if (failed) throw new Error(`Redis: ${failed.error}`);
  return out.map(r => r.result);
}

/** Writes, reads and deletes a value, to know that the store really works and how fast it answers. */
export async function checkStore(): Promise<{ ok: boolean; ms: number; problem?: string }> {
  const from = Date.now();
  if (!redisConfig()) return { ok: false, ms: 0, problem: "not-connected" };
  try {
    const k = `zcheck:${crypto.randomUUID()}`;
    const [, read, gone] = await redis([["SET", k, "works", "EX", 60], ["GET", k], ["DEL", k]]);
    return { ok: read === "works" && Number(gone) === 1, ms: Date.now() - from };
  } catch (err) {
    return { ok: false, ms: Date.now() - from, problem: err instanceof Error ? err.message.slice(0, 120) : "unknown" };
  }
}

const memory = new Map<string, { n: number; exp: number }>();
function memIncr(k: string, by: number, ttl: number): number {
  const now = Date.now();
  const cur = memory.get(k);
  const entry = cur && cur.exp > now ? cur : { n: 0, exp: now + ttl * 1000 };
  entry.n = Math.max(0, entry.n + by);
  memory.set(k, entry);
  return entry.n;
}

async function incr(k: string, by: number, ttl: number): Promise<number> {
  if (!redisConfig()) return memIncr(k, by, ttl);
  const out = await redis([["SET", k, "0", "EX", ttl, "NX"], ["INCRBY", k, by]]);
  return Number(out[1]);
}

// ── Emails sent for a customer, per UTC day ──────────────────────────────────

const sendsKey = (key: string) => `zagent:sends:${key}:${new Date().toISOString().slice(0, 10)}`;
const sendsUsage = (used: number): Usage => ({ used: Math.min(used, PER_DAY), limit: PER_DAY, period: "day" });

/** Takes one email from today's allowance. */
export async function takeSend(key: string): Promise<{ ok: boolean; usage: Usage }> {
  const used = await incr(sendsKey(key), 1, 2 * 86400);
  if (used <= PER_DAY) return { ok: true, usage: sendsUsage(used) };
  await incr(sendsKey(key), -1, 2 * 86400);
  return { ok: false, usage: sendsUsage(PER_DAY) };
}
export const giveBackSend = (key: string): Promise<unknown> => incr(sendsKey(key), -1, 2 * 86400).catch(() => undefined);
export const sendsToday = async (key: string): Promise<Usage> => sendsUsage(await incr(sendsKey(key), 0, 2 * 86400));

// ── Site-wide AI ceiling ─────────────────────────────────────────────────────
//   AGENT_AI_DRAFTS_SITE_PER_DAY   AI drafts per UTC day for the whole site, all customers together
//                                  (0 switches AI drafting off). Left out: 150, and 20 more for every
//                                  customer who writes that day, so that nobody's ten applications a day
//                                  are stopped by somebody else's.

/** Customers who had something written today and this month. */
const writersKey = (span: "day" | "month") => `zagent:ai-writers:${span}:${new Date().toISOString().slice(0, span === "day" ? 10 : 7)}`;
export async function noteWriter(key: string): Promise<void> {
  await Promise.all((["day", "month"] as const).map(async span => {
    const ttl = span === "day" ? 2 * 86400 : 40 * 86400;
    if (await firstTime(`${writersKey(span)}:${key}`, ttl)) await incr(writersKey(span), 1, ttl);
  })).catch(() => undefined);
}
async function writers(): Promise<{ day: number; month: number }> {
  const [day, month] = await Promise.all([incr(writersKey("day"), 0, 2 * 86400), incr(writersKey("month"), 0, 40 * 86400)]);
  return { day, month };
}

const siteKey = () => `zagent:site-drafts:${new Date().toISOString().slice(0, 10)}`;

/** Takes one AI draft from today's site-wide ceiling. False when the ceiling is reached. */
export async function takeSiteDraft(): Promise<boolean> {
  const fixed = process.env.AGENT_AI_DRAFTS_SITE_PER_DAY?.trim();
  const cap = fixed ? num("AGENT_AI_DRAFTS_SITE_PER_DAY", 150) : 150 + 2 * PER_DAY * (await writers()).day;
  const used = await incr(siteKey(), 1, 2 * 86400);
  if (used > cap) {
    await incr(siteKey(), -1, 2 * 86400);
    return false;
  }
  return true;
}

export async function giveBackSiteDraft(): Promise<void> {
  await incr(siteKey(), -1, 2 * 86400).catch(() => undefined);
}

// ── AI spending caps, in US dollars ─────────────────────────────────────────
//   AGENT_AI_DAILY_BUDGET_USD     most the site may spend on AI per UTC day        (0 = AI paused)
//   AGENT_AI_MONTHLY_BUDGET_USD   most it may spend per calendar month (UTC)       (0 = AI paused)
// Left out, the caps grow with the customers who are writing: US$2 a day and US$1.50 more for each of them, US$20 a
// month and US$10 more for each. One customer's work is far below that, so a promise that was paid for is never
// stopped by the site's own cap, while a fault still is.
// Spending is counted from the token counts Anthropic returns with every answer, at the prices set
// in lib/agent/claude.ts, in millionths of a dollar. A call is refused before it is made when the
// most it could cost would take today's or this month's total past its cap. With Redis these totals
// are shared by every server; without it each server instance counts alone, so the monthly spend
// limit set in the Anthropic Console stays the hard backstop.

const dollars = (name: string, fallback: number) => {
  const v = Number(process.env[name]);
  return process.env[name]?.trim() && Number.isFinite(v) && v >= 0 ? v : fallback;
};
const dayCostKey = () => `zagent:ai-micros:day:${new Date().toISOString().slice(0, 10)}`;
const monthCostKey = () => `zagent:ai-micros:month:${new Date().toISOString().slice(0, 7)}`;

export interface AiSpend { dayUsd: number; monthUsd: number; dayCapUsd: number; monthCapUsd: number }

/** What AI drafting has cost today and this month, and the caps. */
export async function aiSpend(): Promise<AiSpend> {
  const [day, month, w] = await Promise.all([incr(dayCostKey(), 0, 2 * 86400), incr(monthCostKey(), 0, 40 * 86400), writers()]);
  return {
    dayUsd: day / 1e6, monthUsd: month / 1e6,
    dayCapUsd: dollars("AGENT_AI_DAILY_BUDGET_USD", 2 + 1.5 * w.day), monthCapUsd: dollars("AGENT_AI_MONTHLY_BUDGET_USD", 20 + 10 * w.month),
  };
}

/** Whether a call that could cost up to `maxUsd` still fits under both caps. */
export async function aiBudgetAllows(maxUsd: number): Promise<boolean> {
  const s = await aiSpend();
  return s.dayCapUsd > 0 && s.monthCapUsd > 0 && s.dayUsd + maxUsd <= s.dayCapUsd && s.monthUsd + maxUsd <= s.monthCapUsd;
}

/** Adds what one AI answer cost to today's and this month's totals; returns the new totals. */
export async function recordAiCost(usd: number): Promise<AiSpend> {
  const micros = Math.max(0, Math.ceil(usd * 1e6));
  await Promise.all([incr(dayCostKey(), micros, 2 * 86400), incr(monthCostKey(), micros, 40 * 86400)]);
  return aiSpend();
}

// ── Request rate limits (per IP, per instance) ───────────────────────────────

const hits = new Map<string, number[]>();

/** True when this caller made fewer than `max` calls to `bucket` in the last `windowMs`. */
export function allow(bucket: string, ip: string, max: number, windowMs: number): boolean {
  const k = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(k) ?? []).filter(t => now - t < windowMs);
  if (recent.length >= max) { hits.set(k, recent); return false; }
  recent.push(now);
  hits.set(k, recent);
  if (hits.size > 5000) for (const [key, ts] of hits) if (!ts.some(t => now - t < windowMs)) hits.delete(key);
  return true;
}

export function clientIp(headers: Headers): string {
  return headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

// ── Once-only markers (payment emails, webhook events) ───────────────────────

const seen = new Map<string, number>();

/**
 * Whether `key` is new: marks it and returns true the first time, false afterwards (for `ttl`
 * seconds). Shared across server instances when Redis is connected; per instance otherwise.
 */
export async function firstTime(key: string, ttl: number): Promise<boolean> {
  if (redisConfig()) {
    try {
      const out = await redis([["SET", `zonce:${key}`, "1", "EX", ttl, "NX"]]);
      return out[0] === "OK";
    } catch (err) {
      console.error("[limits] once-only marker failed, using this instance's memory:", err instanceof Error ? err.message : err);
    }
  }
  const now = Date.now();
  for (const [k, exp] of seen) if (exp < now) seen.delete(k);
  if (seen.has(key)) return false;
  seen.set(key, now + ttl * 1000);
  return true;
}

/** Forgets a mark set by firstTime. */
export async function unmark(key: string): Promise<void> {
  seen.delete(key);
  if (redisConfig()) await redis([["DEL", `zonce:${key}`]]).catch(() => undefined);
}

/** Whether `key` was marked by firstTime (without marking it). */
export async function wasMarked(key: string): Promise<boolean> {
  if (redisConfig()) {
    try {
      const out = await redis([["EXISTS", `zonce:${key}`]]);
      return Number(out[0]) === 1;
    } catch { /* fall back to memory */ }
  }
  const exp = seen.get(key);
  return exp !== undefined && exp > Date.now();
}

// ── Daily call allowances for keyed job sources ──────────────────────────────
// Free API keys (Jooble, Adzuna) have small quotas. Each call takes one unit of today's allowance
// for that source; when it is used up the source rests until midnight UTC. Shared across servers
// with Redis, per server instance without it.

/** Takes one call from today's allowance named `name`. False when `max` calls were already made today. */
export async function takeDaily(name: string, max: number): Promise<boolean> {
  const k = `zagent:calls:${name}:${new Date().toISOString().slice(0, 10)}`;
  const used = await incr(k, 1, 2 * 86400);
  if (used > max) { await incr(k, -1, 2 * 86400); return false; }
  return true;
}
/** Puts back a call that came to nothing. */
export const giveBackDaily = (name: string): Promise<unknown> => incr(`zagent:calls:${name}:${new Date().toISOString().slice(0, 10)}`, -1, 2 * 86400).catch(() => undefined);

// ── The interviewers' voice ──────────────────────────────────────────────────
// Lines made on the server use its processor time, of which the free plan has four hours a month for the whole site.
//   COACH_VOICE_SECONDS_PER_MONTH   most the voice may use (default 9000, two and a half hours; 0 = ready-made lines only)

const voiceKey = () => `zagent:voice-secs:${new Date().toISOString().slice(0, 7)}`;
/** Takes `secs` seconds of this month's processor time for the voice. False when they are used up. */
export async function takeVoice(secs: number): Promise<boolean> {
  const cap = num("COACH_VOICE_SECONDS_PER_MONTH", 9000);
  if (!cap) return false;
  try {
    const used = await incr(voiceKey(), secs, 40 * 86400);
    if (used <= cap) return true;
    await incr(voiceKey(), -secs, 40 * 86400);
    return false;
  } catch { return true; } // the store is out of reach: speak rather than stay silent
}
export const voiceUsed = async (): Promise<{ used: number; cap: number }> => ({ used: await incr(voiceKey(), 0, 40 * 86400).catch(() => 0), cap: num("COACH_VOICE_SECONDS_PER_MONTH", 9000) });
