"use client";
// components/agent/NextStep.tsx — the way through the agent, in order, with the one thing to do now.

import { Check } from "lucide-react";
import { useAgent, type View } from "./context";

export default function NextStep() {
  const { k, profile, apps, search, go } = useAgent();
  const has = (...s: string[]) => apps.some(a => s.includes(a.status));
  const toSend = apps.find(a => a.status === "approved" && !a.sending);
  const done = [
    profile.cvText.trim().length >= 200,
    profile.roles.length > 0 && (profile.countries.length > 0 || profile.remoteOk),
    Boolean(search),
    apps.some(a => a.draft),
    apps.some(a => a.approvedAt) || has("approved", "submitted", "interview", "offer"),
    has("submitted", "interview", "offer", "rejected"),
  ];
  // What waits comes first: an application to approve, then one to send, then the next step never done.
  const waiting = has("prepared") ? 4 : toSend ? 5 : -1;
  const next = done.indexOf(false);
  const at = waiting >= 0 && (next < 0 || next >= 3) ? waiting : next < 0 ? 5 : next;
  const where: (() => void)[] = [
    () => go("profile"), () => go("profile"), () => go("jobs"), () => go("jobs"),
    () => { const a = apps.find(x => x.status === "prepared"); go("apps", a?.jobId); },
    () => { if (toSend) go("apps", toSend.jobId); else go("apps" as View); },
  ];
  return (
    <section className="za-next" aria-label={k.steps.h}>
      <ol>
        {k.steps.list.map(([title], i) => (
          <li key={title} data-done={done[i]} aria-current={i === at ? "step" : undefined}>
            <span className="za-next-mark" aria-hidden>{done[i] ? <Check size={13} /> : null}</span>
            <span>{title}{done[i] && <span className="z-sr"> ({k.steps.done})</span>}</span>
          </li>
        ))}
      </ol>
      <div className="za-next-now">
        <div>
          <h2 className="za-h2">{k.steps.list[at][0]}</h2>
          <p className="za-body-text">{k.steps.list[at][1]}</p>
        </div>
        <button type="button" className="z-btn z-btn-primary" onClick={where[at]}>{k.steps.go[at]}</button>
      </div>
    </section>
  );
}
