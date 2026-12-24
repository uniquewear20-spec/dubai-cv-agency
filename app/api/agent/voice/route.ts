// app/api/agent/voice/route.ts — says one line of an interview in the interviewer's own voice. Only lines the coach
// signed (lib/agent/interview/voice-ticket.ts). Lines that never change are ready-made sound files instead
// (public/coach/voice); this is for the ones that carry the candidate's role, employer or own words. Nothing is stored.
//
//   POST { who, lang, text, ticket } → sound: mono, 22.05 kHz, 8-bit µ-law
//   GET                              → whether the voice works on this server, and how fast (a few times a day)

import type { NextRequest } from "next/server";
import { fail, ok, readJson } from "@/lib/agent/http";
import { allow, clientIp, takeDaily, takeVoice } from "@/lib/agent/limits";
import { PEOPLE, WHO_IDS, type WhoId } from "@/lib/agent/interview/people";
import { spoken } from "@/lib/agent/interview/spoken";
import { ticketFits } from "@/lib/agent/interview/voice-ticket";
import { PACKED_RATE, RATE, packed, speak, warm } from "@/lib/agent/interview/voice-engine";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  if (!allow("iv-voice", clientIp(req.headers), 160, 10 * 60_000)) return fail("busy", 429);
  const b = await readJson<{ who?: unknown; lang?: unknown; text?: unknown; ticket?: unknown }>(req, 6000);
  const who = (WHO_IDS as unknown[]).includes(b?.who) ? (b!.who as WhoId) : null;
  const lang = b?.lang === "en" || b?.lang === "fr" || b?.lang === "ar" ? b.lang : null;
  const text = typeof b?.text === "string" ? b.text.trim() : "";
  if (!who || !lang || !text || text.length > 420 || typeof b?.ticket !== "string" || !ticketFits(who, lang, text, b.ticket)) return fail("invalid");
  const from = Date.now();
  try {
    await warm();
    // The free server time this may use in a month is capped, so that the voice can never stop the rest of the site.
    if (!(await takeVoice(Math.ceil(text.length / 14 * 0.6)))) return fail("voice-rest", 503);
    const wav = await speak(spoken(text, lang), lang, PEOPLE[who].voice, PEOPLE[who].speed);
    return new Response(packed(wav) as BodyInit, {
      headers: { "Content-Type": "application/octet-stream", "X-Rate": String(PACKED_RATE), "X-Made-In": String(Date.now() - from), "Cache-Control": "private, max-age=86400" },
    });
  } catch (err) {
    console.error("[agent/voice] failed:", err instanceof Error ? err.message : "unknown");
    return fail("unavailable", 502);
  }
}

export async function GET() {
  if (!(await takeDaily("voice-check", 30).catch(() => true))) return fail("busy", 429);
  const t0 = Date.now();
  try {
    await warm();
    const loadMs = Date.now() - t0;
    const t1 = Date.now();
    const wav = await speak(spoken("In your role as Restaurant Manager, what was the achievement you are proudest of?", "en"), "en", PEOPLE.sofia.voice);
    let peak = 0;
    for (const v of wav) peak = Math.max(peak, Math.abs(v));
    return ok({ ok: wav.length > RATE && peak > 0.05, loadMs, madeMs: Date.now() - t1, seconds: Math.round((wav.length / RATE) * 100) / 100, peak: Math.round(peak * 100) / 100, memoryMb: Math.round(process.memoryUsage().rss / 1e6) });
  } catch (err) {
    return ok({ ok: false, problem: err instanceof Error ? err.message.slice(0, 300) : "unknown" });
  }
}
