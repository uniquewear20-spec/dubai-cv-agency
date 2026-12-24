"use client";
// components/agent/Kit.tsx — one application's kit: written by the AI (or built from the free template), shown as the
// CV and letter the employer will read, edited in place, traced back to the CV line by line, downloaded as Word files.

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Copy, Download } from "lucide-react";
import { cvDocx, fileName, hasCv, letterDocx } from "@/lib/agent/docx";
import { download } from "@/lib/agent/links";
import { langLabel } from "@/lib/agent/languages";
import { templateDraft } from "@/lib/agent/template";
import type { Application, Draft, TailoredRole } from "@/lib/agent/types";
import { useAgent, type Lang } from "./context";
import { Notice, fmtDate } from "./parts";

const H = {
  en: { summary: "Profile", experience: "Experience", skills: "Skills", education: "Education and certificates", languages: "Languages" },
  fr: { summary: "Profil", experience: "Expérience professionnelle", skills: "Compétences", education: "Formation et certifications", languages: "Langues" },
  ar: { summary: "نبذة مهنية", experience: "الخبرة المهنية", skills: "المهارات", education: "التعليم والشهادات", languages: "اللغات" },
} as const;

const HOLE = /\[[^\]\n]{2,80}\]/g;
/** What the AI left in brackets for the customer to complete. */
export const holesIn = (d: Draft | null): string[] =>
  d ? [...new Set([d.coverLetter, d.tailoredSummary].join("\n").match(HOLE) ?? [])] : [];

function Area({ value, onChange, label, rows }: { value: string; onChange: (v: string) => void; label: string; rows?: number }) {
  return <textarea className="za-edit" aria-label={label} value={value} rows={rows ?? Math.max(1, Math.ceil(value.length / 85))} onChange={e => onChange(e.target.value)} dir="auto" />;
}

export function CvSheet({ d, edit, sources, onChange }: { d: Draft; edit: boolean; sources: boolean; onChange: (d: Draft) => void }) {
  const { profile: p, k, lang } = useAgent();
  const h = H[d.lang];
  const setRole = (i: number, r: TailoredRole) => onChange({ ...d, experience: d.experience!.map((x, n) => (n === i ? r : x)) });
  const contact = [p.location, p.phone, p.email].filter(Boolean);
  return (
    <article className="za-paper" lang={d.lang} dir={d.lang === "ar" ? "rtl" : "ltr"}>
      <header>
        <p className="za-paper-name">{p.name || "—"}</p>
        {p.headline && <p className="za-paper-role">{p.headline}</p>}
        {contact.length > 0 && <p className="za-paper-contact">{contact.map(c => <span key={c} dir="auto">{c}</span>)}</p>}
      </header>
      <h4>{h.summary}</h4>
      {edit ? <Area label={h.summary} value={d.tailoredSummary} onChange={v => onChange({ ...d, tailoredSummary: v })} /> : <p>{d.tailoredSummary}</p>}
      <h4>{h.experience}</h4>
      {d.experience?.map((r, i) => (
        <section key={i}>
          <p className="za-paper-job"><strong>{r.title}</strong>{r.employer && <span>{r.employer}</span>}{r.dates && <time>{r.dates}</time>}</p>
          <ul>
            {r.bullets.map((b, n) => (
              <li key={n}>
                {edit ? <Area label={`${r.title} ${n + 1}`} value={b.text} onChange={v => setRole(i, { ...r, bullets: r.bullets.map((x, m) => (m === n ? { ...x, text: v } : x)).filter((x, m) => x.text || m === n) })} /> : b.text}
                {sources && !edit && <span className="za-paper-src" lang="" dir="auto"><b>{k.kit.from}</b> {b.evidence}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {Boolean(d.skills?.length) && <><h4>{h.skills}</h4>{edit ? <Area label={h.skills} value={d.skills!.join(", ")} onChange={v => onChange({ ...d, skills: v.split(/\s*[,،]\s*/) })} /> : <p>{d.skills!.join(d.lang === "ar" ? "، " : ", ")}</p>}</>}
      {Boolean(d.education?.length) && <><h4>{h.education}</h4>{d.education!.map(e => <p key={e}>{e}</p>)}</>}
      {p.languages.length > 0 && <><h4>{h.languages}</h4><p>{p.languages.map(l => langLabel(l, d.lang)).join(lang === "ar" ? "، " : ", ")}</p></>}
    </article>
  );
}

export function LetterSheet({ d, edit, onChange }: { d: Draft; edit: boolean; onChange: (d: Draft) => void }) {
  const { profile: p, k } = useAgent();
  return (
    <article className="za-paper za-paper-letter" lang={d.lang} dir={d.lang === "ar" ? "rtl" : "ltr"}>
      <header><p className="za-paper-name">{p.name || "—"}</p>{(p.phone || p.email) && <p className="za-paper-contact">{[p.phone, p.email].filter(Boolean).map(c => <span key={c} dir="ltr">{c}</span>)}</p>}</header>
      {edit ? <Area label={k.kit.tabs.letter} rows={16} value={d.coverLetter} onChange={v => onChange({ ...d, coverLetter: v })} />
        : d.coverLetter.split(/\n+/).filter(Boolean).map((t, i) => <p key={i}>{t.split(/(\[[^\]\n]{2,80}\])/).map((x, n) => (n % 2 ? <mark key={n}>{x}</mark> : x))}</p>)}
    </article>
  );
}

/** What only the customer can say, one field each. */
function Holes({ d, onChange }: { d: Draft; onChange: (d: Draft) => void }) {
  const { k } = useAgent();
  const holes = holesIn(d);
  const [vals, setVals] = useState<Record<string, string>>({});
  const id = useId();
  if (!holes.length) return null;
  const put = (from: string, to: string) => onChange({ ...d, coverLetter: d.coverLetter.split(from).join(to), tailoredSummary: d.tailoredSummary.split(from).join(to) });
  // The sentence around the bracket goes; the rest of the paragraph stays.
  const drop = (hole: string) => {
    const cut = (t: string) => t.split("\n").map(line => line.split(/(?<=[.!?؟])\s+/).filter(s => !s.includes(hole)).join(" ")).join("\n").replace(/\n{3,}/g, "\n\n");
    onChange({ ...d, coverLetter: cut(d.coverLetter), tailoredSummary: cut(d.tailoredSummary) });
  };
  return (
    <div className="za-holes">
      <h3 className="za-h3">{k.holes.h}</h3>
      <p className="za-hint">{k.holes.body}</p>
      {holes.map((hole, i) => (
        <form key={hole} onSubmit={e => { e.preventDefault(); const v = (vals[hole] ?? "").trim(); if (v) put(hole, v); }}>
          <label htmlFor={`${id}-${i}`} dir="auto">{hole.slice(1, -1)}</label>
          <div className="za-inline">
            <input id={`${id}-${i}`} className="za-input" dir="auto" value={vals[hole] ?? ""} onChange={e => setVals(v => ({ ...v, [hole]: e.target.value.slice(0, 300) }))} />
            <button type="submit" className="z-btn z-btn-quiet z-btn-small" disabled={!(vals[hole] ?? "").trim()}>{k.holes.fill}</button>
            <button type="button" className="za-textlink" onClick={() => drop(hole)}>{k.holes.drop}</button>
          </div>
        </form>
      ))}
    </div>
  );
}

export default function Kit({ app }: { app: Application }) {
  const { t, k, lang, profile, status, account, canWrite, writeKit, withConsent, upsertApp, go } = useAgent();
  const d = app.draft;
  const [tab, setTab] = useState<"cv" | "letter" | "match">(hasCv(d) ? "cv" : "letter");
  const [inLang, setInLang] = useState<Lang>(d?.lang ?? lang);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [note, setNote] = useState<{ tone: "ok" | "error" | "info"; text: string } | null>(null);
  const [work, setWork] = useState<Draft | null>(null);
  const [sources, setSources] = useState(false);
  const [copied, setCopied] = useState(false);
  const id = useId();
  const cvReady = profile.cvText.trim().length >= 200;
  const sent = Boolean(app.submittedAt);
  const shown = work ?? d;
  const made = app.versions?.length ?? 0;
  const free = made > 0 && made % (account?.versions ?? 3) !== 0;

  // The writing takes up to a minute: say what is happening.
  useEffect(() => {
    if (!busy) return;
    const h = window.setInterval(() => setStep(s => Math.min(s + 1, k.kit.writing.length - 1)), 9000);
    return () => window.clearInterval(h);
  }, [busy, k.kit.writing.length]);

  const save = async (next: Draft) => {
    const wasApproved = Boolean(app.approvedAt);
    await upsertApp({ ...app, draft: next, approvedAt: null, status: app.status === "saved" || app.status === "approved" ? "prepared" : app.status,
      history: app.status === "saved" ? [...app.history, { at: new Date().toISOString(), status: "prepared" }] : app.history });
    if (wasApproved) setNote({ tone: "info", text: k.approve.changed });
  };
  const write = async () => {
    setBusy(true); setStep(0); setNote(null); setWork(null);
    const r = await writeKit(app, inLang);
    setBusy(false);
    if (!r.ok) { setNote({ tone: "error", text: r.error }); return; }
    setTab(hasCv(r.app.draft) ? "cv" : "letter");
    setNote({ tone: "ok", text: [r.charged ? k.kit.charged(r.account.applications.left) : k.kit.notCharged, r.dropped ? k.kit.dropped(r.dropped) : ""].filter(Boolean).join(" ") });
  };
  const names = profile.languages.map(l => langLabel(l, d?.lang ?? lang));

  return (
    <section className="za-panel za-kit" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="za-h2">{k.kit.h}</h2>
      <p className="za-body-text">{k.kit.intro}</p>

      {!cvReady ? (
        <Notice tone="warn">{t.ws.needCv} <button type="button" className="za-textlink" onClick={() => go("profile")}>{t.app.tabs.profile}</button></Notice>
      ) : !sent && (
        <div className="za-kit-start">
          <div className="za-field-inline">
            <label htmlFor={`${id}-l`}>{k.kit.lang}</label>
            <select id={`${id}-l`} className="za-select" value={inLang} onChange={e => setInLang(e.target.value as Lang)} disabled={busy}>
              <option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option>
            </select>
          </div>
          <button type="button" className={`z-btn ${made ? "z-btn-quiet" : "z-btn-primary"}`} disabled={busy || !canWrite && !(free && account?.active && status?.ai)} onClick={() => withConsent(() => void write())}>
            {busy ? k.kit.writing[step] : made ? k.kit.again : k.kit.prepare}
          </button>
          {!made && <button type="button" className="z-btn z-btn-quiet" disabled={busy} onClick={() => { setNote(null); void save(templateDraft(app.job, profile, inLang)); setTab("letter"); }}>{k.kit.template}</button>}
          <p className="za-hint">
            {!account?.applications.total ? <>{k.kit.needPlan} <Link href="/pricing/" className="za-textlink">{k.plan.see}</Link> {k.kit.templateHint}</>
              : !account.active ? k.err.ended : status && !status.ai ? k.kit.aiOff : free ? k.kit.free : account.applications.left ? k.kit.cost(account.applications.left) : k.err["used-up"]}
          </p>
        </div>
      )}
      {busy && <div className="za-progress" role="status"><p>{k.kit.writing[step]}</p><progress /></div>}
      {note && <Notice tone={note.tone}>{note.text}</Notice>}

      {shown && !busy && (
        <>
          <div className="za-kit-bar">
            <div className="za-seg" role="group" aria-label={k.kit.h}>
              {(["cv", "letter", "match"] as const).map(x => (x === "cv" && !hasCv(shown) ? null : <button key={x} type="button" aria-pressed={tab === x} onClick={() => setTab(x)}>{k.kit.tabs[x]}</button>))}
            </div>
            {made > 1 && !sent && !work && (
              <select className="za-select" aria-label={k.kit.again} value={Math.max(0, app.versions!.findIndex(v => v.createdAt === d?.createdAt))} onChange={e => void save(app.versions![Number(e.target.value)])}>
                {app.versions!.map((v, i) => <option key={v.createdAt} value={i}>{k.version(made - i, fmtDate(v.createdAt, lang))}</option>)}
              </select>
            )}
            {tab !== "match" && !sent && (work
              ? <button type="button" className="z-btn z-btn-primary z-btn-small" onClick={async () => { await save({ ...work, skills: work.skills?.filter(Boolean), experience: work.experience?.map(r => ({ ...r, bullets: r.bullets.filter(b => b.text.trim()) })) }); setWork(null); }}>{k.kit.save}</button>
              : <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => setWork(d)}>{k.edit}</button>)}
            {work && <button type="button" className="za-textlink" onClick={() => setWork(null)}>{t.common.cancel}</button>}
          </div>

          {shown.warnings.map(w => <Notice key={w.kind} tone="warn">{w.kind === "figures" ? t.ws.figures : t.ws.skills} <strong dir="auto">{w.items.join(", ")}</strong></Notice>)}
          {!hasCv(shown) && <p className="za-hint">{k.kit.noCv}</p>}

          {tab === "cv" && hasCv(shown) && (
            <>
              <CvSheet d={shown} edit={Boolean(work)} sources={sources} onChange={setWork} />
              {!work && <label className="za-check"><input type="checkbox" checked={sources} onChange={e => setSources(e.target.checked)} /> <span>{k.sources}</span></label>}
            </>
          )}
          {tab === "letter" && <LetterSheet d={shown} edit={Boolean(work)} onChange={setWork} />}
          {tab === "match" && (
            <div className="za-kit-match">
              <p className="za-body-text">{shown.fitSummary}</p>
              {shown.highlights.length > 0 && <><h3 className="za-h3">{t.ws.highlights}</h3><ul className="za-highlights">{shown.highlights.map((h, i) => (
                <li key={i}><p dir="auto">{h.text}</p>{h.why && <p className="za-evidence"><span>{t.ws.why}</span> {h.why}</p>}{h.evidence !== h.text && <p className="za-evidence" dir="auto"><span>{k.kit.from}</span> {h.evidence}</p>}</li>))}</ul></>}
              <h3 className="za-h3">{t.ws.gaps}</h3>
              {shown.gaps.length ? <ul className="za-bullets">{shown.gaps.map(g => <li key={g} dir="auto">{g}</li>)}</ul> : <p className="za-muted">{t.ws.gapsNone}</p>}
              {shown.keywords.length > 0 && <><h3 className="za-h3">{t.ws.keywords}</h3><ul className="za-chips">{shown.keywords.map(x => <li key={x} className="za-chip za-chip-static">{x}</li>)}</ul></>}
            </div>
          )}
          {!work && !sent && <Holes key={shown.createdAt} d={shown} onChange={x => void save(x)} />}

          {!work && (
            <div className="za-actions">
              {hasCv(shown) && <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => download(cvDocx(shown, profile, names), fileName(profile, "CV", app.job))}><Download size={15} aria-hidden /> {k.kit.getCv}</button>}
              <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => download(letterDocx(shown, profile, app.job), fileName(profile, shown.lang === "fr" ? "Lettre" : "Letter", app.job))}><Download size={15} aria-hidden /> {k.kit.getLetter}</button>
              <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={async () => { try { await navigator.clipboard.writeText(shown.coverLetter); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ } }}><Copy size={15} aria-hidden /> {copied ? k.kit.copied : k.kit.copyLetter}</button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
