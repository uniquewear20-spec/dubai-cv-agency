"use client";
// components/agent/PlanCard.tsx — the customer's plan: AI applications left, how long the agent stays open, what to do
// when either ends. Without a purchase it says what is free and takes an order number or license key.

import { useId, useState } from "react";
import Link from "next/link";
import Ticks from "@/components/site/Ticks";
import { servicePrice } from "@/lib/offer/services";
import { SERVICE_PLANS } from "@/lib/offer/plans";
import { AI_NOTE } from "@/lib/offer/aiNote";
import { useAgent } from "./context";
import { Notice, fmtDate } from "./parts";

export function Unlock({ compact = false }: { compact?: boolean }) {
  const { t, k, verifyAccess } = useAgent();
  const [proof, setProof] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const check = async () => {
    setBusy(true);
    setError(null);
    const err = await verifyAccess(proof);
    setBusy(false);
    if (err) setError(err); else setProof("");
  };
  return (
    <div className="za-unlock">
      <h3 className="za-h3">{k.unlock.h}</h3>
      {!compact && <p className="za-hint" id={`${id}-how`}>{k.unlock.how}</p>}
      <div className="za-field">
        <label htmlFor={id}>{t.access.field}</label>
        <div className="za-inline">
          <input id={id} className="za-input" value={proof} dir="ltr" autoComplete="off" spellCheck={false} aria-describedby={compact ? undefined : `${id}-how`}
            onChange={e => { setProof(e.target.value); setError(null); }}
            onKeyDown={e => { if (e.key === "Enter" && proof.trim()) { e.preventDefault(); void check(); } }} />
          <button type="button" className="z-btn z-btn-quiet z-btn-small" disabled={busy || !proof.trim()} onClick={() => void check()}>{busy ? t.access.checking : t.access.check}</button>
        </div>
      </div>
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}

export function Renew() {
  const { k } = useAgent();
  return (
    <p className="za-renew">
      <Link href="/pricing/?buy=pro-30" className="z-btn z-btn-primary z-btn-small">{k.plan.renew}</Link>
      <span className="za-hint">{k.plan.renewLine(SERVICE_PLANS["pro-30"].applications, `AED ${servicePrice("pro-30")}`)}</span>
    </p>
  );
}

export default function PlanCard() {
  const { t, k, lang, access, account: a, pkg, status, forgetAccess } = useAgent();
  if (!access || !a) {
    return (
      <section className="za-panel za-plan" data-state="none">
        <div>
          <h2 className="za-h2">{k.plan.noneH}</h2>
          <p className="za-body-text">{k.plan.noneBody}</p>
          {status?.aiState && status.aiState !== "ok" && <Notice tone="info">{AI_NOTE.tool[status.aiState][lang]}</Notice>}
          <p><Link href="/pricing/" className="z-btn z-btn-primary z-btn-small">{k.plan.see}</Link></p>
        </div>
        <Unlock />
      </section>
    );
  }
  const { total, used, left } = a.applications;
  const days = Math.max(0, Math.ceil((Date.parse(a.endsAt) - Date.parse(access.verifiedAt)) / 86_400_000));
  const name = access.plan && access.plan !== "package" ? k.plan.service[access.plan] : access.tier ? pkg.name(access.tier) : "";
  const low = a.active && total > 0 && left <= Math.max(2, Math.round(total * 0.1));
  return (
    <section className="za-panel za-plan" data-state={a.active ? "open" : "ended"}>
      <div className="za-plan-top">
        <h2 className="za-h2">{name}</h2>
        <p className="za-muted">{access.ref}{access.test ? ` · ${t.access.test}` : ""}</p>
      </div>
      {total > 0 && (
        <div className="za-plan-count">
          <p className="za-plan-n"><b>{left}</b> <span>{k.plan.ofTotal(total)}</span></p>
          <Ticks total={total} used={used} />
        </div>
      )}
      <dl className="za-plan-facts">
        <div><dt>{a.active ? k.plan.until(fmtDate(a.endsAt, lang)) : k.plan.ended(fmtDate(a.endsAt, lang))}</dt>{a.active && <dd>{k.plan.days(days)}</dd>}</div>
        {total > 0 && a.active && <div><dt>{k.plan.today(a.today.used, a.today.limit)}</dt><dd>{k.plan.rule(a.versions)}</dd></div>}
        {a.coach && <div><dt>{k.plan.coach}</dt></div>}
      </dl>
      {!a.active ? <><p className="za-body-text">{k.plan.endedBody}</p><Renew /></>
        : total > 0 && left === 0 ? <><p className="za-body-text">{k.plan.empty}</p><Renew /></>
        : low ? <Renew /> : null}
      {a.active && total > 0 && status && !status.ai && <Notice tone="warn">{k.kit.aiOff}</Notice>}
      {a.active && total > 0 && status?.ai && status.aiPaused && <Notice tone="warn">{t.ws.aiPaused}</Notice>}
      <p className="za-plan-links">
        {access.tier !== "apex" && <Link href="/pricing/#upgrade" className="za-textlink">{k.plan.upgrade}</Link>}
        <button type="button" className="za-textlink" onClick={() => void forgetAccess()}>{t.access.forget}</button>
      </p>
    </section>
  );
}
