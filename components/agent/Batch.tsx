"use client";
// components/agent/Batch.tsx — from ranked jobs to applications: the AI reads the best matches, the customer ticks the
// ones to go for, and the agent writes them two at a time. Nothing is sent; each one then waits for approval.

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAgent, type Scored } from "./context";
import { Notice } from "./parts";
import { Renew } from "./PlanCard";

const READ = 12, MOST = 5;
const ORDER = { strong: 0, possible: 1, weak: 3 } as const;

export default function Batch() {
  const { k, t, lang, scored, apps, hidden, profile, account, access, status, canWrite, saveJob, writeKit, withConsent, verdicts, readMatches, go } = useAgent();
  const [reading, setReading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [run, setRun] = useState<{ i: number; n: number } | null>(null);
  const [ready, setReady] = useState(0);
  const stop = useRef(false);

  const list = useMemo<Scored[]>(() => {
    const open = new Set(apps.filter(a => a.status !== "saved").map(a => a.jobId));
    const rank = (s: Scored) => { const v = verdicts[s.job.id]; return v ? ORDER[v.verdict] : 2; };
    return scored.filter(s => s.match.score >= 60 && !hidden.includes(s.job.id) && !open.has(s.job.id) && s.job.description.length >= 80)
      .sort((a, b) => rank(a) - rank(b) || b.match.score - a.match.score).slice(0, READ);
  }, [scored, apps, hidden, verdicts]);

  if (!scored.length || !profile.cvText) return null;
  if (!access || !account?.applications.total) {
    return (
      <section className="za-panel za-batch" data-state="none">
        <h2 className="za-h2">{k.batch.h}</h2>
        <p className="za-body-text">{k.batch.body}</p>
        <p><Link href="/pricing/" className="za-textlink">{k.plan.see}</Link></p>
      </section>
    );
  }
  const { left } = account.applications;
  const room = Math.min(left, account.today.limit - account.today.used);
  const isOn = (s: Scored, i: number) => picked[s.job.id] ?? (i < Math.min(3, room) && verdicts[s.job.id]?.verdict !== "weak");
  const chosen = list.filter(isOn).slice(0, Math.max(0, room));

  const read = async () => {
    setReading(true); setError(null); setSaid(null);
    const top = [...list].slice(0, READ).map(s => s.job);
    const err = await readMatches(top);
    setReading(false);
    if (err) setError(err); else setSaid("read");
  };
  const write = async () => {
    stop.current = false;
    setError(null); setReady(0);
    const queue = [...chosen];
    const n = queue.length;
    let started = 0, done = 0;
    setRun({ i: 1, n });
    const worker = async () => {
      while (queue.length && !stop.current) {
        const s = queue.shift()!;
        setRun({ i: ++started, n });
        const app = await saveJob(s);
        const r = await writeKit(app, lang);
        if (r.ok) setReady(++done);
        else { setError(r.error); if (["ended", "used-up", "daily", "ai-budget", "ai-off", "site-limit"].includes(r.code ?? "")) stop.current = true; }
      }
    };
    await Promise.all([worker(), worker()]);
    setRun(null);
    setPicked({});
  };
  const strong = list.filter(s => verdicts[s.job.id]?.verdict === "strong").length;

  return (
    <section className="za-panel za-batch">
      <h2 className="za-h2">{k.batch.h}</h2>
      <p className="za-body-text">{k.batch.body}</p>
      {!account.active || left === 0 ? (
        <><p className="za-body-text">{account.active ? k.plan.empty : k.err.ended}</p><Renew /></>
      ) : list.length === 0 && !ready ? <p className="za-muted">{k.batch.none}</p> : (
        <>
          {list.length > 0 && !run && (
            <div className="za-read">
              <div><h3 className="za-h3">{k.ai.h}</h3><p className="za-hint">{k.ai.body}</p></div>
              <button type="button" className="z-btn z-btn-quiet z-btn-small" disabled={!status?.ai || reading} onClick={() => withConsent(() => void read())}>{reading ? k.ai.reading : k.ai.ask}</button>
            </div>
          )}
          {said && <Notice tone="ok">{k.ai.done(strong)}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}
          {list.length > 0 && (
            <ul className="za-pick">
              {list.map((s, i) => {
                const v = verdicts[s.job.id];
                return (
                  <li key={s.job.id}>
                    <label className="za-check">
                      <input type="checkbox" checked={isOn(s, i)} disabled={Boolean(run)} onChange={e => setPicked(p => ({ ...p, [s.job.id]: e.target.checked }))} />
                      <span><strong dir="auto">{s.job.title}</strong> <span className="za-muted" dir="auto">{s.job.company}, {s.job.location}</span>
                        {v && <span className="za-verdict" data-v={v.verdict}><b>{k.ai.verdict[v.verdict]}.</b> {v.reason}</span>}
                      </span>
                    </label>
                    <span className="za-pick-n" aria-label={`${t.ws.match}: ${s.match.score}`}>{s.match.score}</span>
                  </li>
                );
              })}
            </ul>
          )}
          {run && <div className="za-progress" role="status"><p>{k.batch.run(run.i, run.n)}</p><progress max={run.n} value={ready} /><button type="button" className="za-textlink" onClick={() => { stop.current = true; }}>{k.batch.stop}</button></div>}
          {!run && ready > 0 && <Notice tone="ok">{k.batch.done(ready)} <button type="button" className="za-textlink" onClick={() => go("apps")}>{k.batch.review}</button></Notice>}
          {!run && list.length > 0 && (
            <div className="za-actions">
              <button type="button" className="z-btn z-btn-primary" disabled={!canWrite || chosen.length === 0} onClick={() => withConsent(() => void write())}>{k.batch.cta(Math.min(chosen.length, Math.max(room, 0)))}</button>
              <span className="za-hint">{room <= 0 ? k.err.daily : k.batch.uses(chosen.length, left)}</span>
            </div>
          )}
          {chosen.length > MOST && <p className="za-hint">{k.plan.today(account.today.used, account.today.limit)}</p>}
        </>
      )}
    </section>
  );
}
