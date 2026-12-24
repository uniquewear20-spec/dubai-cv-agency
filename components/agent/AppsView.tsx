"use client";
// components/agent/AppsView.tsx — the tracker: every application under the stage it has reached, the ones that need
// something from the customer first.

import { useAgent } from "./context";
import { fmtDate } from "./parts";
import type { AppStatus } from "@/lib/agent/types";

const GROUPS: { id: string; statuses: AppStatus[] }[] = [
  { id: "prepared", statuses: ["prepared"] }, { id: "approved", statuses: ["approved"] }, { id: "submitted", statuses: ["submitted"] },
  { id: "interview", statuses: ["interview"] }, { id: "offer", statuses: ["offer"] }, { id: "saved", statuses: ["saved"] }, { id: "closed", statuses: ["rejected", "withdrawn"] },
];

export default function AppsView() {
  const { t, k, lang, apps, go } = useAgent();
  const label = (id: string) => (id === "closed" ? t.apps.closed : id === "prepared" ? k.status.toApprove : id === "approved" ? k.status.toApply : t.apps.status[id as AppStatus]);
  const groups = GROUPS.map(g => ({ ...g, list: apps.filter(a => g.statuses.includes(a.status)) }));

  return (
    <div className="za-stack">
      <header>
        <h1 className="za-h1">{t.apps.h}</h1>
        <p className="za-lede">{t.apps.intro}</p>
      </header>
      {apps.length === 0 ? <p className="za-panel za-muted">{t.apps.none}</p> : (
        <>
          <nav className="za-pipe za-pipe-links" aria-label={k.pipeline.h}>
            {groups.map(g => <a key={g.id} href={`#za-g-${g.id}`} data-empty={!g.list.length} onClick={e => { e.preventDefault(); document.getElementById(`za-g-${g.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}><b>{g.list.length}</b><span>{label(g.id)}</span></a>)}
          </nav>
          {groups.filter(g => g.list.length).map(g => (
            <section key={g.id} id={`za-g-${g.id}`} className="za-group" aria-labelledby={`za-gh-${g.id}`}>
              <h2 id={`za-gh-${g.id}`} className="za-h2">{label(g.id)}</h2>
              <ul className="za-apps">
                {g.list.map(a => (
                  <li key={a.jobId}>
                    <button type="button" className="za-app" onClick={() => go("apps", a.jobId)}>
                      <span className="za-app-main"><strong dir="auto">{a.job.title}</strong><span dir="auto">{a.job.company}{a.job.location ? `, ${a.job.location}` : ""}</span></span>
                      <span className="za-app-side">
                        {g.id === "closed" && <span className="za-status" data-s={a.status}>{a.closed ? k.apply.closed : t.apps.status[a.status]}</span>}
                        <span className="za-app-dates">
                          {a.submittedAt ? (a.channel === "zenith email" ? k.apply.sent(fmtDate(a.submittedAt, lang)) : k.apply.done(fmtDate(a.submittedAt, lang))) : a.sending ? k.apply.onWay : a.refused ? k.apply.notTaken : a.approvedAt ? k.approve.done(fmtDate(a.approvedAt, lang)) : t.apps.added(fmtDate(a.createdAt, lang))}
                          {a.followUpOn && (a.status === "submitted" || a.status === "interview") ? `. ${t.apps.followOn(fmtDate(a.followUpOn, lang))}` : ""}
                        </span>
                      </span>
                      <span className="za-app-score" aria-label={`${t.ws.match}: ${a.score}`}>{a.score}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
