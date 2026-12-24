"use client";
// components/agent/Apply.tsx — approving the kit, then applying: by email from Zenith when the listing gives an address,
// otherwise on the employer's own site with everything ready to paste. An application becomes "submitted" only when the
// employer's mail server took the email or when the customer says they applied.

import { useId, useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail, Send } from "lucide-react";
import { cvDocx, fileName, hasCv, letterDocx } from "@/lib/agent/docx";
import { download, mailto } from "@/lib/agent/links";
import { daysSince } from "@/lib/agent/score";
import { langLabel } from "@/lib/agent/languages";
import type { Application, AppStatus, Usage } from "@/lib/agent/types";
import { useAgent } from "./context";
import { holesIn } from "./Kit";
import { Modal, Notice, fmtDate } from "./parts";

const EMAIL = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[A-Za-z]{2,24}$/;
type SetStatus = (s: AppStatus, extra?: Partial<Application>) => Promise<void>;

export function Approve({ app, setStatus }: { app: Application; setStatus: SetStatus }) {
  const { k, t, lang } = useAgent();
  const holes = holesIn(app.draft), d = app.draft, id = useId();
  if (app.submittedAt) return null;
  return (
    <section className="za-panel za-approval" data-on={Boolean(app.approvedAt)} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="za-h2">{k.approve.h}</h2>
      {app.approvedAt ? <Notice tone="ok">{k.approve.done(fmtDate(app.approvedAt, lang))}</Notice> : (
        <>
          <p className="za-body-text">{d ? k.approve.body : k.approve.first}</p>
          {d && holes.length > 0 && <Notice tone="warn">{k.holes.h}: <span dir="auto">{holes.map(h => h.slice(1, -1)).join(", ")}</span></Notice>}
          {d && d.warnings.length > 0 && <p className="za-hint">{k.kit.check}: {d.warnings.map(w => (w.kind === "figures" ? t.ws.figures : t.ws.skills)).join(" ")} <strong dir="auto">{d.warnings.flatMap(w => w.items).join(", ")}</strong></p>}
          <button type="button" className="z-btn z-btn-primary z-btn-block" disabled={!d || holes.length > 0} onClick={() => void setStatus("approved", { approvedAt: new Date().toISOString() })}><Check size={17} aria-hidden /> {k.approve.cta}</button>
        </>
      )}
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  const { k } = useAgent();
  const [done, setDone] = useState(false);
  return (
    <li>
      <span><small>{label}</small><span dir="auto">{value}</span></span>
      <button type="button" className="za-icon-btn" aria-label={`${k.apply.copy}: ${label}`} onClick={async () => { try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); } catch { /* clipboard blocked */ } }}>
        {done ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      </button>
    </li>
  );
}

export default function Apply({ app, setStatus }: { app: Application; setStatus: SetStatus }) {
  const { t, k, lang, profile: p, access, account, status, sends, setSends, returnApp } = useAgent();
  const [to, setTo] = useState(app.job.applyEmail ?? "");
  const [review, setReview] = useState(false);
  const [closing, setClosing] = useState(false);
  const [back, setBack] = useState<boolean | null>(null);
  const id = useId();
  const d = app.draft, approved = Boolean(app.approvedAt), ready = !d || approved;
  // While an email is on its way the other ways to apply would only send a second application. They come back after a day.
  const onWay = Boolean(app.sending) && daysSince(app.sending!.at) === 0;
  const subject = t.ws.subjectLine(app.job.title, p.name);
  const canSend = Boolean(access && account?.active && account.applications.total > 0 && status?.email);
  const names = p.languages.map(l => langLabel(l, d?.lang ?? lang));
  const f = k.apply.fields;
  const fields = ([[f.name, p.name], [f.email, p.email], [f.phone, p.phone], [f.location, p.location ?? ""], [f.headline, p.headline],
    [f.years, p.yearsExperience ? String(p.yearsExperience) : ""], [f.languages, names.join(", ")], [f.skills, (d?.skills?.length ? d.skills : p.skills).join(", ")]] as [string, string][]).filter(([, v]) => v);

  if (app.submittedAt) {
    return (
      <section className="za-panel" aria-labelledby={`${id}-h`}>
        <h2 id={`${id}-h`} className="za-h2">{k.apply.h}</h2>
        <Notice tone="ok">{app.channel === "zenith email" ? k.apply.sent(fmtDate(app.submittedAt, lang)) : k.apply.done(fmtDate(app.submittedAt, lang))}</Notice>
      </section>
    );
  }
  if (app.closed) {
    return (
      <section className="za-panel" aria-labelledby={`${id}-h`}>
        <h2 id={`${id}-h`} className="za-h2">{k.apply.closed}</h2>
        {back !== null && <Notice tone={back ? "ok" : "info"}>{back ? k.apply.back : k.apply.noBack}</Notice>}
      </section>
    );
  }

  return (
    <section className="za-panel za-applying" data-ready={ready} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="za-h2">{k.apply.h}</h2>
      {!ready && <p className="za-body-text">{k.apply.wait}</p>}
      {app.sending && <Notice tone="info">{k.apply.way(app.sending.to)}</Notice>}
      {app.refused && !app.sending && <Notice tone="error">{k.apply.refused(app.refused)}</Notice>}

      {ready && app.job.applyEmail && !app.sending && app.refused !== app.job.applyEmail && (
        <div className="za-apply-opt">
          <h3 className="za-h3">{k.apply.mailH}</h3>
          <p className="za-hint">{k.apply.mailBody(app.job.applyEmail)}</p>
          <button type="button" className="z-btn z-btn-primary z-btn-small" disabled={!canSend || !d} onClick={() => setReview(true)}><Send size={15} aria-hidden /> {t.ws.zSend}</button>
          {!canSend && <p className="za-hint">{!account?.applications.total ? k.kit.needPlan : !account.active ? k.err.ended : t.ws.zOff}</p>}
          {canSend && sends && <p className="za-hint">{t.ws.sendsLeft(sends)}</p>}
        </div>
      )}

      {ready && !onWay && (
        <div className="za-apply-opt">
          <h3 className="za-h3">{k.apply.siteH}</h3>
          <p className="za-hint">{k.apply.siteBody}</p>
          <ol className="za-do">
            {d && <li><span>{k.apply.s1}</span>
              <span className="za-actions">
                {hasCv(d) && <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => download(cvDocx(d, p, names), fileName(p, "CV", app.job))}><Download size={15} aria-hidden /> {k.kit.getCv}</button>}
                <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => download(letterDocx(d, p, app.job), fileName(p, d.lang === "fr" ? "Lettre" : "Letter", app.job))}><Download size={15} aria-hidden /> {k.kit.getLetter}</button>
              </span></li>}
            <li><span>{k.apply.s2}</span><span className="za-actions"><a className="z-btn z-btn-primary z-btn-small" href={app.job.url} target="_blank" rel="noopener noreferrer">{k.apply.open} <ExternalLink size={14} aria-hidden /></a></span></li>
            {fields.length > 0 && <li><details><summary>{k.apply.s3}</summary><ul className="za-fields">{fields.map(([l, v]) => <Field key={l} label={l} value={v} />)}</ul></details></li>}
            <li><span>{k.apply.s4}</span><span className="za-actions"><button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => void setStatus("submitted", { channel: "employer site" })}><Check size={15} aria-hidden /> {k.apply.did}</button></span></li>
          </ol>
        </div>
      )}

      {ready && !app.sending && (!app.job.applyEmail || app.refused === app.job.applyEmail) && (
        <details className="za-apply-opt za-by-mail">
          <summary>{t.ws.viaEmail}</summary>
          <p className="za-hint">{t.ws.viaEmailNone}</p>
          <div className="za-field">
            <label htmlFor={`${id}-to`}>{t.ws.employerEmail}</label>
            <input id={`${id}-to`} type="email" className="za-input" value={to} onChange={e => setTo(e.target.value.trim())} dir="ltr" />
          </div>
          <div className="za-actions">
            <a className={`z-btn z-btn-quiet z-btn-small${EMAIL.test(to) && d ? "" : " za-disabled"}`} href={EMAIL.test(to) && d ? mailto(to, subject, d.coverLetter) : undefined} aria-disabled={!(EMAIL.test(to) && d)}><Mail size={15} aria-hidden /> {t.ws.openMail}</a>
            <button type="button" className="z-btn z-btn-quiet z-btn-small" disabled={!canSend || !d || !EMAIL.test(to) || to === app.refused} onClick={() => setReview(true)}><Send size={15} aria-hidden /> {t.ws.zSend}</button>
          </div>
        </details>
      )}

      <p className="za-hint za-honest">{k.apply.honest}</p>
      {!onWay && <button type="button" className="za-textlink" onClick={() => setClosing(true)}>{k.apply.closed}</button>}

      <Modal open={closing} onClose={() => setClosing(false)} title={k.apply.closed} closeLabel={t.common.close}>
        <p className="za-body-text">{app.versions?.length ? k.apply.closedAsk : t.apps.status.withdrawn}</p>
        <div className="za-actions">
          <button type="button" className="z-btn z-btn-primary" onClick={async () => { setClosing(false); setBack(await returnApp(app)); }}>{t.common.confirm}</button>
          <button type="button" className="z-btn z-btn-quiet" onClick={() => setClosing(false)}>{t.common.cancel}</button>
        </div>
      </Modal>
      <Modal open={review} onClose={() => setReview(false)} title={t.ws.reviewH} closeLabel={t.common.close} wide>
        {d && <SendReview app={app} to={to} subject={subject} onSent={async (u, waiting) => {
          setSends(u); setReview(false);
          if (waiting) await setStatus(app.status, { sending: { id: waiting, to, at: new Date().toISOString() }, refused: null });
          else await setStatus("submitted", { channel: "zenith email", refused: null });
        }} onRefused={async () => { setReview(false); await setStatus(app.status, { refused: to }); }} />}
      </Modal>
    </section>
  );
}

function SendReview({ app, to, subject: first, onSent, onRefused }: { app: Application; to: string; subject: string; onSent: (u: Usage, waiting?: string) => Promise<void>; onRefused: () => Promise<void> }) {
  const { t, k, lang, profile: p, access } = useAgent();
  const d = app.draft!;
  const [subject, setSubject] = useState(first);
  const [body, setBody] = useState(d.coverLetter);
  // The tailored CV goes with it unless the customer picks another file.
  const [cv, setCv] = useState<File | null>(() => (hasCv(d) ? new File([cvDocx(d, p, p.languages.map(l => langLabel(l, d.lang)))], fileName(p, "CV", app.job), { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }) : null));
  const [approved, setApproved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const emailOk = EMAIL.test(p.email);

  const send = async () => {
    if (!access || !approved) return;
    setBusy(true);
    setError(null);
    const fd = new FormData();
    for (const [key, v] of Object.entries({ kind: access.kind, proof: access.proof, to, subject, body, name: p.name, email: p.email, lang, approve: "yes" })) fd.set(key, v);
    if (cv) fd.set("cv", cv);
    try {
      const res = await fetch("/api/agent/send/", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        const code = String(data?.error);
        if (code === "refused") return await onRefused();
        setError(k.err[code] ?? t.access.err[code] ?? data?.error ?? t.common.error);
        return;
      }
      await onSent(data.usage, typeof data.waiting === "string" ? data.waiting : undefined);
    } catch {
      setError(t.common.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="za-stack-sm">
      <dl className="za-review">
        <div><dt>{t.ws.to}</dt><dd dir="ltr">{to}</dd></div>
        <div><dt>{t.ws.from}</dt><dd>{t.ws.fromValue(p.name)}</dd></div>
        <div><dt>{t.ws.replyTo}</dt><dd dir="ltr">{p.email || "—"}</dd></div>
        {cv && <div><dt>{t.ws.attach}</dt><dd dir="ltr">{cv.name}</dd></div>}
      </dl>
      {!emailOk && <Notice tone="warn">{t.ws.needEmail}</Notice>}
      <div className="za-field">
        <label htmlFor={`${id}-s`}>{t.ws.subject}</label>
        <input id={`${id}-s`} className="za-input" value={subject} onChange={e => setSubject(e.target.value.slice(0, 200))} dir="auto" />
      </div>
      <div className="za-field">
        <label htmlFor={`${id}-b`}>{t.ws.body}</label>
        <textarea id={`${id}-b`} className="za-textarea za-letter" value={body} onChange={e => setBody(e.target.value.slice(0, 8000))} dir="auto" />
        {body.includes("[") && <p className="za-hint">{t.ws.brackets}</p>}
      </div>
      <div className="za-field">
        <label htmlFor={`${id}-f`}>{t.ws.attach}</label>
        <input id={`${id}-f`} type="file" className="za-input" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={e => { if (e.target.files?.[0]) setCv(e.target.files[0]); }} />
        <p className="za-hint">{t.ws.attachHint}</p>
      </div>
      <label className="za-check za-approve">
        <input type="checkbox" checked={approved} onChange={e => setApproved(e.target.checked)} />
        <span>{t.ws.approve(to)}</span>
      </label>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="za-actions">
        <button type="button" className="z-btn z-btn-primary" disabled={!approved || busy || !emailOk || body.trim().length < 50 || body.includes("[")} onClick={() => void send()}><Send size={16} aria-hidden /> {busy ? t.ws.sending : t.ws.send}</button>
      </div>
    </div>
  );
}
