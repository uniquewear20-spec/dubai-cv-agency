// lib/agent/interview/voice-ticket.ts — server only. A line of the interview travels with a signature, so that the voice
// route says only what an interviewer really said in a checked session, and nobody can use it as a free speaking service.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { IvLang } from "./types";
import type { WhoId } from "./people";

const key = () => process.env.TRIAL_SECRET || process.env.PAYPAL_CLIENT_SECRET || process.env.SMTP_PASS || "";
export const ticketFor = (who: WhoId, lang: IvLang, text: string): string => createHmac("sha256", key()).update(`iv-voice:${who}:${lang}:${text}`).digest("base64url").slice(0, 22);
export function ticketFits(who: WhoId, lang: IvLang, text: string, ticket: string): boolean {
  const a = Buffer.from(ticketFor(who, lang, text)), b = Buffer.from(ticket);
  return a.length === b.length && timingSafeEqual(a, b);
}
