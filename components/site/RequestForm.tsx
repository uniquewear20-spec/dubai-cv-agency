"use client";
// components/site/RequestForm.tsx — asking us something, or asking for a portfolio website. The request goes to the
// Zenith inbox by email. If it can't be sent, nothing typed is lost: the same text opens in WhatsApp or in the visitor's
// own email.

import { useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { L, type L10n } from "@/lib/offer/l10n";
import { CONTACT_EMAIL, waLink } from "@/lib/site";
import { arrive } from "./arrive";
import { useSite } from "./SiteShell";

export interface FormField { id: string; label: L10n; kind: "text" | "area" | "select" | "url"; required?: boolean; options?: { v: string; name: L10n }[]; hint?: L10n; value?: string }

const T = {
  name: L("Your name", "Votre nom", "اسمك"), email: L("Email", "E-mail", "البريد الإلكتروني"), phone: L("WhatsApp number (optional)", "Numéro WhatsApp (facultatif)", "رقم واتساب (اختياري)"),
  required: L("required", "obligatoire", "مطلوب"),
  send: L("Send", "Envoyer", "أرسل"), sending: L("Sending…", "Envoi…", "جارٍ الإرسال…"),
  sent: L("Your request is with us.", "Votre demande est bien arrivée.", "وصلنا طلبك."), sentB: L("We reply to {email}, usually within one working day.", "Nous répondons à {email}, en général sous un jour ouvré.", "نردّ على {email} خلال يوم عمل واحد عادةً."),
  need: L("Fill in the fields marked as required.", "Remplissez les champs obligatoires.", "أكمل الحقول المطلوبة."), badEmail: L("Enter a valid email address.", "Saisissez une adresse e-mail valide.", "أدخل بريداً صحيحاً."),
  fail: L("It wasn't sent. Your text is safe: send it another way.", "L'envoi n'a pas abouti. Votre texte est conservé : envoyez-le autrement.", "لم يُرسل. نصك محفوظ، أرسله بطريقة أخرى."),
  wa: L("Send it on WhatsApp", "L'envoyer sur WhatsApp", "أرسله عبر واتساب"), mail: L("Send it by email", "L'envoyer par e-mail", "أرسله بالبريد"),
};
const okEmail = (v: string) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v.trim());

export default function RequestForm({ subject, fields, action }: { subject: string; fields: FormField[]; action?: L10n }) {
  const { t, lang } = useSite();
  const uid = useId(), trap = useRef<HTMLInputElement>(null);
  const [v, setV] = useState<Record<string, string>>(() => Object.fromEntries(fields.map(f => [f.id, f.value ?? ""])));
  const [who, setWho] = useState({ name: "", email: "", phone: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<L10n | null>(null);
  const busy = state === "sending";
  const text = () => [`Name: ${who.name}`, `Email: ${who.email}`, who.phone && `WhatsApp: ${who.phone}`, ...fields.filter(f => v[f.id]).map(f => `${f.label.en}: ${f.options?.find(o => o.v === v[f.id])?.name.en ?? v[f.id]}`), `Site language: ${lang.toUpperCase()}`].filter(Boolean).join("\n");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!who.name.trim() || fields.some(f => f.required && !v[f.id].trim())) return setError(T.need);
    if (!okEmail(who.email)) return setError(T.badEmail);
    setError(null); setState("sending");
    const fd = new FormData();
    fd.set("senderEmail", who.email.trim()); fd.set("subject", subject.slice(0, 160)); fd.set("message", text().slice(0, 5000)); fd.set("website", trap.current?.value ?? "");
    try {
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
    } catch { setState("error"); setError(T.fail); }
  }

  if (state === "sent") return <div className="rf-done" role="status" tabIndex={-1} ref={arrive}><style href="zenith-request" precedence="medium">{CSS}</style><CheckCircle size={26} aria-hidden="true" /><p className="z-h3">{t(T.sent)}</p><p className="z-body">{t(T.sentB, { email: who.email.trim() })}</p></div>;
  const req = <span className="rf-req">({t(T.required)})</span>;
  const base = (id: "name" | "email" | "phone") => ({ id: `${uid}-${id}`, value: who[id], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setWho(w => ({ ...w, [id]: e.target.value })), disabled: busy });
  return (
    <form className="rf" onSubmit={submit} noValidate>
      <style href="zenith-request" precedence="medium">{CSS}</style>
      {fields.map(f => {
        const id = `${uid}-${f.id}`, common = { id, value: v[f.id], disabled: busy, "aria-describedby": f.hint ? `${id}-h` : undefined };
        const put = (e: { target: { value: string } }) => setV(x => ({ ...x, [f.id]: e.target.value }));
        return (
          <div key={f.id} className={f.kind === "area" ? "rf-wide" : undefined}>
            <label htmlFor={id}>{t(f.label)} {f.required && req}</label>
            {f.kind === "area" ? <textarea rows={4} maxLength={3000} dir="auto" {...common} onChange={put} />
              : f.kind === "select" ? <select {...common} onChange={put}>{f.options!.map(o => <option key={o.v} value={o.v}>{t(o.name)}</option>)}</select>
              : <input type="text" maxLength={300} dir={f.kind === "url" ? "ltr" : "auto"} inputMode={f.kind === "url" ? "url" : undefined} {...common} onChange={put} />}
            {f.hint && <p id={`${id}-h`} className="z-micro">{t(f.hint)}</p>}
          </div>);
      })}
      <div><label htmlFor={`${uid}-name`}>{t(T.name)} {req}</label><input autoComplete="name" maxLength={120} dir="auto" {...base("name")} /></div>
      <div><label htmlFor={`${uid}-email`}>{t(T.email)} {req}</label><input type="email" autoComplete="email" maxLength={160} dir="ltr" {...base("email")} /></div>
      <div><label htmlFor={`${uid}-phone`}>{t(T.phone)}</label><input type="tel" autoComplete="tel" maxLength={40} dir="ltr" {...base("phone")} /></div>
      <div className="z-sr" aria-hidden="true"><label htmlFor={`${uid}-w`}>Website</label><input id={`${uid}-w`} ref={trap} name="website" tabIndex={-1} autoComplete="off" /></div>
      {error && (
        <div className="rf-err rf-wide" role="alert"><AlertCircle size={17} aria-hidden="true" /><div><p>{t(error)}</p>
          {state === "error" && <p className="rf-other"><a className="z-link" href={waLink(`${subject}\n${text()}`)} target="_blank" rel="noopener noreferrer">{t(T.wa)}</a><a className="z-link" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text())}`}>{t(T.mail)}</a></p>}</div></div>)}
      <p className="rf-wide"><button type="submit" className="z-btn z-btn-primary" disabled={busy} aria-busy={busy}>{busy ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" />{t(T.sending)}</> : t(action ?? T.send)}</button></p>
    </form>
  );
}

const CSS = `
.rf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px}
.rf-wide{grid-column:1/-1}
.rf label{display:block;margin-bottom:7px;font-size:15px;font-weight:500;color:var(--z-fg)}
.rf-req{font-weight:400;font-size:13px;color:var(--z-fg-3)}
.rf input,.rf select,.rf textarea{width:100%;min-height:50px;padding:11px 14px;border-radius:10px;border:1px solid var(--z-rule-strong);background:var(--z-surface);color:var(--z-fg);font:inherit;font-size:16px;line-height:1.45}
.rf textarea{resize:vertical}
.rf input:focus,.rf select:focus,.rf textarea:focus{outline:2px solid var(--z-focus);outline-offset:1px}
.rf .z-micro{margin-top:6px}
.rf-err{display:flex;gap:10px;padding:14px 16px;border-radius:10px;border:1px solid color-mix(in srgb,var(--z-error) 45%,transparent);color:var(--z-error);font-size:15px;line-height:1.5}
.rf-err svg{flex:none;margin-top:3px}
.rf-other{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:6px}
.rf-done:focus{outline:none}
.rf-done{display:grid;gap:10px;justify-items:start;padding:28px;border-radius:14px;background:var(--z-surface-2)}
.rf-done svg{color:var(--z-gold-text)}
@media (max-width:639px){.rf{grid-template-columns:minmax(0,1fr)}}
`;
