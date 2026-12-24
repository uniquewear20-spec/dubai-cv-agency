"use client";
// components/agent/Overview.tsx — the customer's home in the agent: the plan and what is left of it, the one thing to do
// next, applications by stage, what waits for approval or a follow-up, the best matches, and the other tools.

import { useEffect, useState } from "react";
import { CalendarPlus, Check, Mic, ScanSearch } from "lucide-react";
import { UI as XRAY_UI } from "@/lib/xray/copy";
import { IV_COPY } from "@/lib/agent/interview/copy";
import type { IvRecord } from "@/lib/agent/interview/types";
import { addDays, download, icsFile, today } from "@/lib/agent/links";
import { getKV } from "@/lib/agent/store";
import type { AppStatus } from "@/lib/agent/types";
import { useAgent } from "./context";
import NextStep from "./NextStep";
import PlanCard from "./PlanCard";
import SyncPanel from "./SyncPanel";
import { ScoreMeter, fmtDate } from "./parts";

export default function Overview() {
  const { t, k, lang, profile, apps, scored, search, go, upsertApp, hidden, pkg, access } = useAgent();
  const iv = IV_COPY[lang];
  const [lastIv, setLastIv] = useState<IvRecord | null>(null);
  useEffect(() => { void getKV("interviews").then(r => setLastIv(Array.isArray(r) && r[0]?.report ? r[0] : null)); }, []);
  const count = (s: AppStatus) => apps.filter(a => a.status === s).length;
  const due = apps.filter(a => a.followUpOn && a.followUpOn <= today() && (a.status === "submitted" || a.status === "interview")).sort((a, b) => (a.followUpOn ?? "").localeCompare(b.followUpOn ?? ""));
  const waiting = apps.filter(a => a.status === "prepared");
  const best = [...scored].filter(s => !hidden.includes(s.job.id)).sort((a, b) => b.match.score - a.match.score).slice(0, 4);
  const stages: [string, AppStatus][] = [
    [t.overview.kpi.saved, "saved"], [t.overview.kpi.prepared, "prepared"], [t.overview.kpi.approved, "approved"],
    [t.overview.kpi.submitted, "submitted"], [t.overview.kpi.interview, "interview"], [t.overview.kpi.offer, "offer"],
  ];

  return (
    <div className="za-stack">
      <header>
        <h1 className="za-h1">{profile.name ? t.overview.h : t.app.title}</h1>
        <p className="za-lede">{t.app.tagline}</p>
      </header>

      <NextStep />
      <PlanCard />

      {apps.length > 0 && (
        <section aria-labelledby="za-pipe">
          <h2 id="za-pipe" className="za-h2">{k.pipeline.h}</h2>
          <ol className="za-pipe">
            {stages.map(([label, s]) => (
              <li key={s}><button type="button" onClick={() => go("apps")} data-empty={count(s) === 0}><b>{count(s)}</b><span>{label}</span></button></li>
            ))}
          </ol>
        </section>
      )}

      {(waiting.length > 0 || due.length > 0) && (
        <div className="za-split">
          {waiting.length > 0 && (
            <section className="za-panel">
              <h2 className="za-h2">{k.queue.h}</h2>
              <ul className="za-rows">
                {waiting.slice(0, 5).map(a => (
                  <li key={a.jobId} className="za-row"><button type="button" className="za-row-main" onClick={() => go("apps", a.jobId)}><strong dir="auto">{a.job.title}</strong><span dir="auto">{a.job.company}, {a.job.location}</span></button></li>
                ))}
              </ul>
            </section>
          )}
          {due.length > 0 && (
            <section className="za-panel">
              <h2 className="za-h2">{t.overview.followH}</h2>
              <ul className="za-rows">
                {due.map(a => (
                  <li key={a.jobId} className="za-row">
                    <button type="button" className="za-row-main" onClick={() => go("apps", a.jobId)}><strong dir="auto">{a.job.title}</strong><span>{a.job.company}. {t.apps.followOn(fmtDate(a.followUpOn, lang))}</span></button>
                    <div className="za-row-actions">
                      <button type="button" className="za-icon-btn" aria-label={`${t.ws.ics}: ${a.job.title}`} onClick={() => download(icsFile({ uid: `follow-${a.jobId}`, date: a.followUpOn!, title: t.ws.calTitle(a.job.title, a.job.company), body: t.ws.calBody(a.job.url), url: a.job.url }), "follow-up.ics")}><CalendarPlus size={17} aria-hidden /></button>
                      <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => upsertApp({ ...a, followUpOn: addDays(3) })}>{t.overview.snooze}</button>
                      <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => upsertApp({ ...a, followUpOn: null })}><Check size={15} aria-hidden /> {t.overview.done}</button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {best.length > 0 && (
        <section className="za-panel">
          <div className="za-panel-head">
            <h2 className="za-h2">{t.overview.bestH}</h2>
            {search && <p className="za-muted">{t.overview.lastSearch(fmtDate(search.at, lang))}</p>}
          </div>
          <ul className="za-rows">
            {best.map(s => (
              <li key={s.job.id} className="za-row">
                <button type="button" className="za-row-main" onClick={() => go("jobs")}><strong dir="auto">{s.job.title}</strong><span dir="auto">{s.job.company}, {s.job.location}</span></button>
                <ScoreMeter match={s.match} label={t.jobs.label(s.match.score)} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="za-panel" aria-labelledby="za-tools">
        <h2 id="za-tools" className="za-h2">{k.tools.h}</h2>
        <ul className="za-rows">
          <li className="za-row">
            <div className="za-row-main"><strong>{XRAY_UI[lang].agent.title}</strong><span>{XRAY_UI[lang].agent.entry}</span></div>
            <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => go("xray")}><ScanSearch size={15} aria-hidden /> {XRAY_UI[lang].run}</button>
          </li>
          <li className="za-row">
            <div className="za-row-main"><strong>{iv.h}</strong><span>{lastIv?.report.overall != null ? iv.entry.last(lastIv.report.overall.toFixed(1), fmtDate(lastIv.at, lang)) : access?.coach ? iv.entry.body : iv.entry.locked(pkg.coach)}</span></div>
            <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => go("interview")}><Mic size={15} aria-hidden /> {iv.entry.cta}</button>
          </li>
        </ul>
        <SyncPanel />
      </section>
    </div>
  );
}
