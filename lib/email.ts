// lib/email.ts — server only. Sends every email the site sends (contact form, orders, briefs,
// agent applications), always from the Zenith address.
//
// Two ways out:
//   Resend       when RESEND_API_KEY is set (Vercel's Resend integration sets it). Mail leaves through Resend's servers
//                from the verified domain zenithdubaicv.com. No mailbox password is involved, and it isn't affected by
//                Microsoft switching off password logins for sending from the end of January 2027.
//   The mailbox  otherwise, by SMTP:
//     SMTP_USER   e.g. info@zenithdubaicv.com
//     SMTP_PASS   the mailbox password (stored as a secret in Vercel, never in code)
//     SMTP_HOST / SMTP_PORT / SMTP_SECURE  optional. The default is Microsoft 365
//                 (smtp.office365.com, 587, STARTTLS): zenithdubaicv.com's mail is hosted there
//                 (MX zenithdubaicv-com.mail.protection.outlook.com, checked 22 Oct 2026). The mailbox
//                 needs SMTP AUTH turned on (GoDaddy: Email & Office Dashboard → the mailbox →
//                 SMTP Authentication). GoDaddy's own SMTP (smtpout.secureserver.net) only works for
//                 GoDaddy Workspace mailboxes.
// Both:
//   SMTP_FROM   optional sender address (defaults to SMTP_USER, then to the site's address)
//   CONTACT_TO  where order and contact notifications go (defaults to the sender address)

import nodemailer from "nodemailer";
import type Mail from "nodemailer/lib/mailer";
import { CONTACT_EMAIL } from "@/lib/site";

export type Attachment = Mail.Attachment;

const resendKey = (): string | null => process.env.RESEND_API_KEY?.trim() || null;

export function emailConfigured(): boolean {
  return Boolean(resendKey() || (process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()));
}

const DOMAIN = CONTACT_EMAIL.split("@")[1];

/** The address mail is sent from. Resend only sends from the verified domain. */
export function fromAddress(): string {
  const set = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER?.trim() || CONTACT_EMAIL;
  return resendKey() && !set.toLowerCase().endsWith(`@${DOMAIN}`) ? CONTACT_EMAIL : set;
}

export function adminAddress(): string | null {
  return process.env.CONTACT_TO?.trim() || (emailConfigured() ? fromAddress() : null);
}

/** Escapes text before it goes into an HTML email. */
export function esc(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const DEFAULT_HOST = "smtp.office365.com";

/** Where mail is sent from. No secrets: safe to show in a status check. */
export function smtpServer(): { host: string; port: number; secure: boolean } {
  const host = process.env.SMTP_HOST?.trim() || DEFAULT_HOST;
  const port = Number(process.env.SMTP_PORT) || (host === DEFAULT_HOST ? 587 : 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return { host, port, secure };
}

let transport: nodemailer.Transporter | null = null;
function getTransport(): nodemailer.Transporter {
  if (!transport) {
    const { host, port, secure } = smtpServer();
    transport = nodemailer.createTransport({
      host,
      port,
      secure,
      // Port 587: refuse to send the password unless the server upgrades to TLS (STARTTLS).
      // Only a local test mail sink is exempt.
      requireTLS: !secure && !/^(localhost|127\.0\.0\.1|::1)$/.test(host),
      auth: { user: process.env.SMTP_USER!.trim(), pass: process.env.SMTP_PASS!.trim() },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transport;
}

// ── Resend ───────────────────────────────────────────────────────────────────

// Local tests only: a stand-in for Resend. Never active on Vercel.
const RESEND_API = (!process.env.VERCEL && process.env.RESEND_API_BASE_TEST?.trim()) || "https://api.resend.com";

/** Resend's refusal, in the shape a mail server's error has, so logs and checks read the same. */
class ResendError extends Error {
  constructor(readonly responseCode: number, readonly code: string, readonly response: string) {
    super(`Resend ${responseCode} ${code}: ${response}`);
    this.name = "ResendError";
  }
}

async function resend(path: string, init: { method: "GET" | "POST"; body?: unknown; once?: string }): Promise<Record<string, unknown>> {
  const res = await fetch(`${RESEND_API}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${resendKey()!}`,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.once ? { "Idempotency-Key": init.once } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) throw new ResendError(res.status, String(data.name ?? "error"), String(data.message ?? res.statusText));
  return data;
}

/** Sends one message. Tries again when Resend asks to wait or can't be reached; the same key makes sure it goes out once. */
async function sendWithResend(message: Record<string, unknown>): Promise<string> {
  const once = crypto.randomUUID();
  for (let attempt = 1; ; attempt++) {
    try {
      const { id } = await resend("/emails", { method: "POST", body: message, once });
      return String(id ?? "");
    } catch (err) {
      const status = err instanceof ResendError ? err.responseCode : 0;
      if (attempt === 3 || (status && status !== 429 && status < 500)) throw err;
      await new Promise(done => setTimeout(done, 1100 * attempt));
    }
  }
}

/** What became of a message Resend took: "sent", "delivered", "bounced"… Null when Resend can't say. */
export async function mailEvent(id: string): Promise<string | null> {
  if (!resendKey() || !id) return null;
  const mail = await resend(`/emails/${encodeURIComponent(id)}`, { method: "GET" }).catch(() => null);
  return typeof mail?.last_event === "string" ? mail.last_event : null;
}

/** What the receiving server did with one message, asked again until it answers or `wait` milliseconds have passed.
 *  Null through the mailbox, where only our own server's word exists. */
export async function mailOutcome(id: string, wait = 0): Promise<"delivered" | "refused" | "waiting" | null> {
  if (!resendKey()) return null;
  const until = Date.now() + wait;
  for (let pause = 600; ; pause = Math.min(pause * 1.6, 3000)) {
    const event = await mailEvent(id);
    if (event && /^(delivered|opened|clicked|complained)$/.test(event)) return "delivered";
    if (event && /^(bounced|failed|suppressed|canceled)$/.test(event)) return "refused";
    if (Date.now() + pause > until) return "waiting";
    await new Promise(done => setTimeout(done, pause));
  }
}

async function checkResend(): Promise<EmailCheck> {
  const base = { server: "Resend", checkedAt: new Date().toISOString() };
  try {
    const { data } = await resend("/domains", { method: "GET" });
    const domain = (Array.isArray(data) ? data : []).find((d: { name?: string }) => d.name === DOMAIN) as { status?: string } | undefined;
    if (domain?.status === "verified") return { ...base, ok: true };
    return { ...base, ok: false, problem: "domain", code: domain?.status ?? "missing", detail: `${DOMAIN} is ${domain ? `"${domain.status}"` : "not set up"} at Resend.` };
  } catch (err) {
    const e = err as Partial<ResendError>;
    // A key that may only send can't read the list of domains. It is still a valid key.
    if (e.code === "restricted_api_key") return { ...base, ok: true, detail: "The key may only send, so the domain can't be checked here." };
    const problem = e.responseCode === 401 || e.responseCode === 403 ? "auth" : e.responseCode ? "other" : "connection";
    console.error(`[email] Resend check failed: ${emailErrorCode(err)} ${serverDetail(err) ?? ""}`);
    return { ...base, ok: false, problem, code: emailErrorCode(err), detail: serverDetail(err) };
  }
}

/** A short, secret-free description of a mail error for logs and the status check, e.g. "EAUTH 535 5.7.139". */
export function emailErrorCode(err: unknown): string {
  const e = (err ?? {}) as { code?: string; responseCode?: number; response?: string };
  const enhanced = typeof e.response === "string" ? e.response.match(/^\d{3}[ -](\d\.\d{1,3}\.\d{1,3})/)?.[1] : undefined;
  return [e.code, e.responseCode, enhanced].filter(Boolean).join(" ") || (err instanceof Error ? err.name : "unknown");
}

export interface EmailCheck {
  ok: boolean;
  server: string;
  /** "auth": the server refused the login (password, or SMTP AUTH switched off for the mailbox). "domain": Resend hasn't verified it. */
  problem?: "not-configured" | "auth" | "domain" | "connection" | "other";
  code?: string;
  /** The server's own explanation, with any email address removed. */
  detail?: string;
  checkedAt: string;
}

/** The mail server's reply text, safe to show: addresses removed, one line, short. */
function serverDetail(err: unknown): string | undefined {
  const r = (err as { response?: unknown })?.response;
  if (typeof r !== "string" || !r.trim()) return undefined;
  return r.replace(/[^\s@<>"]+@[^\s@<>"]+/g, "[address]").replace(/\s+/g, " ").trim().slice(0, 200);
}

let lastCheck: { at: number; result: EmailCheck } | null = null;
const CHECK_TTL = 15 * 60_000;

/** Checks that mail can be sent, without sending anything. Cached for 15 minutes per server instance once it works. */
export async function checkEmail(): Promise<EmailCheck> {
  if (lastCheck && Date.now() - lastCheck.at < CHECK_TTL) return lastCheck.result;
  if (resendKey()) {
    const result = await checkResend();
    if (result.ok) lastCheck = { at: Date.now(), result };
    return result;
  }
  const { host, port } = smtpServer();
  const server = `${host}:${port}`;
  let result: EmailCheck;
  if (!emailConfigured()) {
    result = { ok: false, server, problem: "not-configured", checkedAt: new Date().toISOString() };
  } else {
    // Kept in the server log only: compared with the address in a "new sign-in" alert, it proves whether the alert was ours.
    const from = await fetch("https://checkip.amazonaws.com", { signal: AbortSignal.timeout(2500) }).then(r => r.text()).then(t => t.trim().slice(0, 45)).catch(() => "unknown");
    console.log(`[email] signing in to ${server} from ${from}`);
    try {
      await getTransport().verify();
      result = { ok: true, server, checkedAt: new Date().toISOString() };
    } catch (err) {
      const code = emailErrorCode(err);
      const problem = /EAUTH|\b53\d\b/.test(code) ? "auth" : /ECONNECTION|ETIMEDOUT|ESOCKET|EDNS|ECONNREFUSED|ENOTFOUND|ETLS/.test(code) ? "connection" : "other";
      console.error(`[email] check failed (${server}): ${code} ${serverDetail(err) ?? ""}`);
      result = { ok: false, server, problem, code, detail: serverDetail(err), checkedAt: new Date().toISOString() };
    }
  }
  lastCheck = { at: Date.now(), result };
  return result;
}

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  bcc?: string;
  /** Display name for the sender; the address is always the Zenith mailbox. */
  fromName?: string;
  attachments?: Attachment[];
}): Promise<{ id: string }> {
  if (!emailConfigured()) throw new Error("Email is not configured: RESEND_API_KEY, or SMTP_USER and SMTP_PASS.");
  const name = (opts.fromName ?? "Zenith Dubai CV").replace(/["\r\n<>]/g, "").slice(0, 80);
  const from = `"${name}" <${fromAddress()}>`;
  const subject = opts.subject.replace(/[\r\n]+/g, " ").slice(0, 200);
  if (resendKey()) {
    const id = await sendWithResend({
      from, to: opts.to, subject, text: opts.text,
      ...(opts.html ? { html: opts.html } : {}),
      ...(opts.bcc ? { bcc: opts.bcc } : {}),
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      ...(opts.attachments?.length ? {
        attachments: opts.attachments.map(a => ({
          filename: String(a.filename ?? "file"),
          content: Buffer.from(a.content as Buffer | string).toString("base64"),
          ...(a.contentType ? { content_type: a.contentType } : {}),
        })),
      } : {}),
    });
    console.log(`[email] Resend took ${id}`); // the id only, to look a mail up at Resend
    return { id };
  }
  const sent = await getTransport().sendMail({
    from,
    to: opts.to,
    bcc: opts.bcc,
    replyTo: opts.replyTo,
    subject,
    text: opts.text,
    html: opts.html,
    attachments: opts.attachments,
  });
  return { id: String(sent.messageId ?? "") };
}

/** A plain, readable HTML layout for transactional emails. Body lines are escaped here. Gmail drops what stands on <html> and <body>, so the reading direction is on the card itself. */
export function htmlEmail(opts: { title: string; lines: string[]; rows?: [string, string][]; cta?: { label: string; href: string }; footer?: string; rtl?: boolean }): string {
  const dir = opts.rtl ? "rtl" : "ltr";
  const align = opts.rtl ? "right" : "left";
  const rows = (opts.rows ?? [])
    .map(([k, v]) => `<tr><td style="padding:6px 0;color:#7a6d63;font-size:13px;width:150px;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#1a1410;font-size:14px">${esc(v)}</td></tr>`)
    .join("");
  const cta = opts.cta
    ? `<p style="margin:24px 0"><a href="${esc(opts.cta.href)}" style="display:inline-block;background:#c8a96e;color:#1a1410;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px">${esc(opts.cta.label)}</a></p>`
    : "";
  return `<!doctype html><html dir="${dir}"><body style="margin:0;background:#f7f3ee;padding:24px;font-family:Arial,Helvetica,sans-serif">
<div dir="${dir}" style="direction:${dir};max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e6dccd;border-radius:14px;padding:28px;text-align:${align}">
<p style="margin:0 0 6px;color:#7d5f22;font-size:13px;font-weight:600">Zenith Dubai CV</p>
<h1 style="margin:0 0 16px;color:#1a1410;font-size:22px;line-height:1.3;font-family:Georgia,serif;font-weight:normal">${esc(opts.title)}</h1>
${opts.lines.map(l => `<p style="margin:0 0 12px;color:#3d332b;font-size:15px;line-height:1.6">${esc(l)}</p>`).join("")}
${rows ? `<table style="width:100%;border-collapse:collapse;margin:8px 0 4px">${rows}</table>` : ""}
${cta}
${opts.footer ? `<p style="margin:20px 0 0;padding-top:14px;border-top:1px solid #eee6da;color:#7a6d63;font-size:12.5px;line-height:1.6">${esc(opts.footer)}</p>` : ""}
</div></body></html>`;
}
