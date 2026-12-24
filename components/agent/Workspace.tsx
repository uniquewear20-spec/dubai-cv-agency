"use client";
// components/agent/Workspace.tsx — one application from start to finish: prepare the kit, approve it, apply, follow up.

import { useId, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarPlus, Check, ExternalLink, Mic, ScanSearch, Trash2 } from "lucide-react";
import { UI as XRAY_UI } from "@/lib/xray/copy";
import { IV_COPY } from "@/lib/agent/interview/copy";
import { useAgent } from "./context";
import Kit from "./Kit";
import Apply, { Approve } from "./Apply";
import { Modal, ReasonList, ScoreMeter, fmtDate } from "./parts";
import { candidateSkills, daysSince, scoreJob } from "@/lib/agent/score";
import { addDays, download, icsFile } from "@/lib/agent/links";
import type { Application, AppStatus } from "@/lib/agent/types";

const STATUSES: AppStatus[] = ["saved", "prepared", "approved", "submitted", "interview", "offer", "rejected", "withdrawn"];

export default function Workspace({ app }: { app: Application }) {
  const { t, k, lang, profile, go, practise, upsertApp, removeApp, countryLabel } = useAgent();
  const job = app.job;
  const match = useMemo(() => scoreJob(job, profile, candidateSkills(profile)), [job, profile]);
  const days = daysSince(job.postedAt);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;

  const setStatus = async (status: AppStatus, extra: Partial<Application> = {}) => {
    const now = new Date().toISOString();
    const submitted = status === "submitted" && !app.submittedAt;
    await upsertApp({
      ...app,
      ...extra,
      status,
      score: match.score,
      submittedAt: submitted ? now : app.submittedAt,
      followUpOn: submitted && !app.followUpOn ? addDays(7) : extra.followUpOn !== undefined ? extra.followUpOn : app.followUpOn,
      history: status !== app.status ? [...app.history, { at: now, status }] : app.history,
    });
  };

  // Prepare, approve, apply, follow up: where this application stands.
  const at = app.submittedAt ? 3 : app.approvedAt ? 2 : app.draft ? 1 : 0;

  return (
    <div className="za-stack">
      <button type="button" className="za-textlink za-back" onClick={() => go("apps")}><Back size={16} aria-hidden /> {t.ws.back}</button>

      <header className="za-ws-head">
        <div>
          <h1 className="za-h1 za-h1-job">{job.title}</h1>
          <p className="za-meta">
            <span>{job.company}</span>
            {job.location && <span>{job.location}</span>}
            <span className="z-tag">{job.remote ? t.jobs.remote : t.jobs.onsite}</span>
            {days !== null && <span>{t.jobs.posted(days)}</span>}
            {job.salary && <span dir="ltr">{job.salary}</span>}
            <span className="za-status" data-s={app.status}>{t.apps.status[app.status]}</span>
          </p>
          <div className="za-actions za-ws-links">
            <a className="z-btn z-btn-quiet z-btn-small" href={job.url} target="_blank" rel="noopener noreferrer">{t.ws.viewListing} <ExternalLink size={14} aria-hidden /></a>
            <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => practise(app.jobId)}><Mic size={14} aria-hidden /> {IV_COPY[lang].entry.forJob}</button>
            <a className="z-btn z-btn-quiet z-btn-small" href={`#xray=${encodeURIComponent(app.jobId)}`}><ScanSearch size={14} aria-hidden /> {XRAY_UI[lang].agent.forJob}</a>
          </div>
        </div>
        <ScoreMeter match={match} label={t.jobs.label(match.score)} />
      </header>

      <ol className="za-stages">
        {k.stages.map((s, i) => <li key={s} data-done={i < at} aria-current={i === at ? "step" : undefined}><span aria-hidden>{i < at ? <Check size={14} /> : i + 1}</span>{s}</li>)}
      </ol>

      <details className="za-why za-panel">
        <summary>{t.jobs.why}</summary>
        <ReasonList reasons={match.reasons} text={r => t.reason(r, countryLabel)} />
      </details>

      <div className="za-ws-grid">
        <Kit app={app} />
        <div className="za-stack za-ws-side">
          <Approve app={app} setStatus={setStatus} />
          <Apply app={app} setStatus={setStatus} />
          <TrackPanel app={app} setStatus={setStatus} onDelete={() => setConfirmDelete(true)} />
        </div>
      </div>

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title={t.ws.remove} closeLabel={t.common.close}>
        <p className="za-body-text">{t.ws.removeConfirm}</p>
        <div className="za-actions">
          <button type="button" className="z-btn z-btn-quiet" onClick={() => setConfirmDelete(false)}>{t.common.cancel}</button>
          <button type="button" className="z-btn z-btn-primary" onClick={async () => { await removeApp(app.jobId); go("apps"); }}>{t.ws.remove}</button>
        </div>
      </Modal>
    </div>
  );
}

// ── Tracking ─────────────────────────────────────────────────────────────────

function TrackPanel({ app, setStatus, onDelete }: { app: Application; setStatus: (s: AppStatus, extra?: Partial<Application>) => Promise<void>; onDelete: () => void }) {
  const { t, lang, upsertApp } = useAgent();
  const [notes, setNotes] = useState(app.notes);
  const id = useId();
  return (
    <section className="za-panel" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="za-h2">{t.ws.trackH}</h2>
      <div className="za-field">
        <label htmlFor={`${id}-s`}>{t.ws.status}</label>
        <select id={`${id}-s`} className="za-select" value={app.status} onChange={e => void setStatus(e.target.value as AppStatus)}>
          {STATUSES.map(s => <option key={s} value={s}>{t.apps.status[s]}</option>)}
        </select>
      </div>
      <div className="za-field">
        <label htmlFor={`${id}-f`}>{t.ws.followUp}</label>
        <div className="za-inline">
          <input id={`${id}-f`} type="date" className="za-input" value={app.followUpOn ?? ""} onChange={e => void upsertApp({ ...app, followUpOn: e.target.value || null })} dir="ltr" />
          <button
            type="button"
            className="za-icon-btn"
            disabled={!app.followUpOn}
            aria-label={t.ws.ics}
            title={t.ws.ics}
            onClick={() => app.followUpOn && download(icsFile({ uid: `follow-${app.jobId}`, date: app.followUpOn, title: t.ws.calTitle(app.job.title, app.job.company), body: t.ws.calBody(app.job.url), url: app.job.url }), "follow-up.ics")}
          >
            <CalendarPlus size={18} aria-hidden />
          </button>
        </div>
      </div>
      <div className="za-field">
        <label htmlFor={`${id}-n`}>{t.ws.notes}</label>
        <textarea id={`${id}-n`} className="za-textarea za-textarea-sm" value={notes} onChange={e => setNotes(e.target.value.slice(0, 4000))} onBlur={() => notes !== app.notes && void upsertApp({ ...app, notes })} dir="auto" />
      </div>
      <h3 className="za-h3">{t.ws.history}</h3>
      <ol className="za-history">
        {app.history.map((h, i) => <li key={i}><span>{t.apps.status[h.status]}</span> <time dateTime={h.at}>{fmtDate(h.at, lang)}</time></li>)}
      </ol>
      <button type="button" className="za-textlink za-danger" onClick={onDelete}><Trash2 size={15} aria-hidden /> {t.ws.remove}</button>
    </section>
  );
}
