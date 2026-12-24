"use client";
// components/agent/AgentApp.tsx — the Zenith AI job agent (/agent). Holds the agent's state, which
// lives in this browser (lib/agent/store.ts), and lays out the sections.

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { fontsFor } from "@/components/site/arabicFonts";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { COPY, nameList } from "@/lib/agent/i18n";
import { KIT } from "@/lib/agent/kit-copy";
import { forgetStored, syncNow } from "@/lib/agent/sync";
import { AI_TIERS, COACH_TIERS } from "@/lib/checkout/catalog";
import { packageName } from "@/lib/packages";
import { allApps, delApp, delKV, getKV, persistent as hasStorage, putApp, setKV, type SavedSearch } from "@/lib/agent/store";
import { askDelivery, settled } from "@/lib/agent/progress";
import { candidateSkills, scoreJob } from "@/lib/agent/score";
import { countriesIn, countryName } from "@/lib/agent/countries";
import type { Access, AccountView, AgentStatus, Application, Draft, Job, PackageKey, Profile, SearchQuery, SearchRequest, SearchResponse, Usage, Verdict } from "@/lib/agent/types";
import XrayView from "./XrayView";
import { AgentContext, queryFromProfile, type AgentState, type KitResult, type Lang, type Scored, type View } from "./context";
import { Modal } from "./parts";
import Overview from "./Overview";
import ProfileView from "./ProfileView";
import JobsView from "./JobsView";
import AppsView from "./AppsView";
import Workspace from "./Workspace";
import DataView from "./DataView";
import InterviewView from "./interview/InterviewView";
import ShareButton from "./ShareButton";

export const EMPTY_PROFILE: Profile = {
  name: "", email: "", phone: "", headline: "", roles: [], countries: [], remoteOk: true, onsiteOk: true,
  salaryMin: null, salaryCurrency: "AED", salaryPeriod: "month", languages: [], skills: [], excludeCompanies: [],
  cvText: "", cvFileName: null, updatedAt: null,
};

const VIEWS: View[] = ["overview", "profile", "xray", "jobs", "apps", "interview", "data"];
const isLang = (v: unknown): v is Lang => v === "en" || v === "fr" || v === "ar";
const PAYPAL_ID = /^[A-Z0-9]{8,32}$/;
const LICENSE = /^[A-Z0-9]{8}-[A-Z0-9]{8}-[A-Z0-9]{8}-[A-Z0-9]{8}$/i;

function parseHash(): { view: View; appId: string | null; ivJob: string | null } {
  const h = decodeURIComponent(window.location.hash.slice(1));
  if (h.startsWith("app=")) return { view: "apps", appId: h.slice(4) || null, ivJob: null };
  if (h.startsWith("interview=")) return { view: "interview", appId: null, ivJob: h.slice(10) || null };
  if (h.startsWith("xray=")) return { view: "xray", appId: null, ivJob: null };
  return { view: (VIEWS as string[]).includes(h) ? (h as View) : "overview", appId: null, ivJob: null };
}

export default function AgentApp() {
  const [lang, setLangState] = useState<Lang>("en");
  const [dark, setDark] = useState(true);
  const [ready, setReady] = useState(false);
  const [persistent, setPersistent] = useState(true);
  const [status, setStatus] = useState<AgentStatus | null>(null);
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [apps, setApps] = useState<Application[]>([]);
  const [search, setSearch] = useState<SavedSearch | null>(null);
  const [storedQuery, setStoredQuery] = useState<SearchQuery | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const [access, setAccess] = useState<Access | null>(null);
  const [sends, setSends] = useState<Usage | null>(null);
  const [consent, setConsent] = useState(false);
  /** What waits for the customer's agreement that the AI reads the CV. */
  const [asking, setAsking] = useState<{ then: () => void } | null>(null);
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>({});
  const [synced, setSynced] = useState<string | null>(null);
  const [view, setView] = useState<View>("overview");
  const [appId, setAppId] = useState<string | null>(null);
  const [ivJob, setIvJob] = useState<string | null>(null);
  const t = COPY[lang];
  const k = KIT[lang];
  const langRef = useRef<Lang>("en");
  useEffect(() => { langRef.current = lang; }, [lang]);

  // Language and theme follow the rest of the site (same storage keys).
  useLayoutEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light");
    try {
      const saved = localStorage.getItem("z-lang");
      if (isLang(saved)) setLangState(saved);
    } catch { /* storage blocked */ }
    const r = parseHash();
    setView(r.view);
    setAppId(r.appId);
    setIvJob(r.ivJob);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${COPY[lang].app.title} · Zenith Dubai CV`;
  }, [lang]);

  useEffect(() => {
    const onHash = () => { const r = parseHash(); setView(r.view); setAppId(r.appId); setIvJob(r.ivJob); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((v: View, id?: string) => {
    const hash = id ? `#app=${encodeURIComponent(id)}` : `#${v}`;
    if (window.location.hash !== hash) window.location.hash = hash;
    setView(v);
    setAppId(id ?? null);
    setIvJob(null);
    window.scrollTo({ top: 0 });
  }, []);

  const practise = useCallback((jobId: string) => {
    const hash = `#interview=${encodeURIComponent(jobId)}`;
    if (window.location.hash !== hash) window.location.hash = hash;
    setView("interview");
    setAppId(null);
    setIvJob(jobId);
    window.scrollTo({ top: 0 });
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("z-lang", l); } catch { /* ignore */ }
  };
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("z-theme", next ? "dark" : "light"); } catch { /* ignore */ }
  };

  const verify = useCallback(async (proofRaw: string, quiet = false): Promise<string | null> => {
    const proof = proofRaw.trim();
    const kind = PAYPAL_ID.test(proof) ? "paypal" : LICENSE.test(proof) ? "gumroad" : null;
    const copy = COPY[langRef.current];
    if (!kind) return copy.access.err.invalid;
    try {
      const res = await fetch("/api/agent/access/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, proof }) });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.tier) {
        const code = String(data?.error ?? "unavailable");
        if (["not-found", "refunded", "not-eligible", "not-paid"].includes(code) && quiet) { await delKV("access"); setAccess(null); setSends(null); }
        return copy.access.err[code] ?? KIT[langRef.current].err[code] ?? data?.error ?? copy.common.error;
      }
      const a: Access = { kind, proof, plan: data.plan ?? null, tier: data.tier, coach: Boolean(data.coach), ref: data.ref, verifiedAt: data.verifiedAt, account: data.account, test: Boolean(data.test) };
      await setKV("access", a);
      setAccess(a);
      setSends(data.sends ?? null);
      return null;
    } catch {
      return copy.access.err.unavailable;
    }
  }, []);

  const load = useCallback(async () => {
    const [p, a, s, h, acc, c, q, sy, vd] = await Promise.all([getKV("profile"), allApps(), getKV("search"), getKV("hidden"), getKV("access"), getKV("ai-consent"), getKV("search-query"), getKV("sync"), getKV("verdicts")]);
    setPersistent(await hasStorage());
    setProfile(p ? { ...EMPTY_PROFILE, ...p } : EMPTY_PROFILE);
    setApps(a);
    setSearch(s ?? null);
    setStoredQuery(q ?? null);
    setHidden(h ?? []);
    setAccess(acc ?? null);
    setConsent(Boolean(c));
    setSynced(sy?.at ?? null);
    setVerdicts(vd ?? {});
    return acc ?? null;
  }, []);

  // First load: stored data, server capabilities, and an access link from the order email.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const acc = await load();
      if (cancelled) return;
      setReady(true);
      fetch("/api/agent/status/").then(r => r.json()).then(s => { if (!cancelled) setStatus(s); }).catch(() => undefined);
      const params = new URLSearchParams(window.location.search);
      const fromLink = params.get("access");
      if (fromLink) {
        window.history.replaceState(null, "", window.location.pathname + window.location.hash);
        await verify(fromLink);
      } else if (acc) {
        await verify(acc.proof, true);
      }
      // Work saved on another device arrives here.
      const [now, on] = await Promise.all([getKV("access"), getKV("sync")]);
      if (now && on && !cancelled) { const r = await syncNow(now); if (r.changed) await load(); else if (r.ok) setSynced(new Date().toISOString()); }
    })();
    return () => { cancelled = true; };
  }, [load, verify]);

  const saveProfile = useCallback(async (p: Profile) => {
    const next = { ...p, updatedAt: new Date().toISOString() };
    await setKV("profile", next);
    setProfile(next);
  }, []);

  const upsertApp = useCallback(async (a: Application) => {
    const next = { ...a, updatedAt: new Date().toISOString() };
    await putApp(next);
    setApps(list => [next, ...list.filter(x => x.jobId !== next.jobId)]);
  }, []);

  // Emails on their way: an application counts as submitted once the employer's mail server has taken it. Asked now, every
  // ten seconds for a few minutes, and again whenever the agent is opened.
  const onTheWay = apps.flatMap(a => (a.sending ? [a.sending.id] : [])).join(" ");
  useEffect(() => {
    if (!onTheWay) return;
    let off = false, timer = 0, n = 0;
    const look = async () => {
      for (const id of onTheWay.split(" ")) {
        const state = await askDelivery(id);
        if (off) return;
        const app = state === "waiting" ? undefined : (await allApps()).find(a => a.sending?.id === id);
        if (app) await upsertApp(settled(app, state));
      }
      if (!off && ++n < 20) timer = window.setTimeout(() => void look(), 10_000);
    };
    void look();
    return () => { off = true; window.clearTimeout(timer); };
  }, [onTheWay, upsertApp]);

  const removeApp = useCallback(async (jobId: string) => {
    await delApp(jobId);
    await setKV("gone", { ...((await getKV("gone")) ?? {}), [jobId]: new Date().toISOString() });
    setApps(list => list.filter(x => x.jobId !== jobId));
  }, []);

  const saveJob = useCallback(async ({ job, match }: Scored): Promise<Application> => {
    const existing = apps.find(a => a.jobId === job.id);
    if (existing) return existing;
    const now = new Date().toISOString();
    const app: Application = {
      jobId: job.id, job, status: "saved", score: match.score, createdAt: now, updatedAt: now,
      submittedAt: null, followUpOn: null, notes: "", draft: null, channel: null, history: [{ at: now, status: "saved" }],
    };
    await upsertApp(app);
    return app;
  }, [apps, upsertApp]);

  // The search form: as last used, or filled from the profile until the candidate changes it.
  const query = useMemo(() => storedQuery ?? queryFromProfile(profile), [storedQuery, profile]);
  const setQuery = useCallback(async (q: SearchQuery) => {
    setStoredQuery(q);
    await setKV("search-query", q);
  }, []);

  const runSearch = useCallback(async (opts: { related?: boolean; query?: SearchQuery } = {}) => {
    const copy = COPY[lang];
    const q = { ...(opts.query ?? query), ...(opts.related !== undefined ? { related: opts.related } : {}) };
    if (!q.roles.length) { setSearchError(copy.jobs.needRole); return; }
    if (!q.remote && !q.onsite) { setSearchError(copy.jobs.needWork); return; }
    setSearching(true);
    setSearchError(null);
    const city = q.city.trim();
    const request: SearchRequest = {
      roles: q.roles, countries: q.countries, remote: q.remote, onsite: q.onsite, keywords: [], related: q.related,
      ...(city ? { city } : {}), ...(q.level ? { level: q.level } : {}), ...(q.employment ? { employment: q.employment } : {}), ...(q.industry ? { industry: q.industry } : {}),
    };
    try {
      const res = await fetch("/api/agent/search/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(request) });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.jobs) {
        setSearchError(res.status === 429 ? copy.jobs.tooMany : res.status >= 500 ? copy.jobs.serverError : copy.jobs.error);
        return;
      }
      const saved: SavedSearch = { request, response: data as SearchResponse, at: new Date().toISOString() };
      await setKV("search", saved);
      setSearch(saved);
    } catch {
      setSearchError(copy.jobs.error);
    } finally {
      setSearching(false);
    }
  }, [lang, query]);

  const hideJob = useCallback(async (id: string) => {
    const next = [...hidden, id].slice(-500);
    await setKV("hidden", next);
    setHidden(next);
  }, [hidden]);

  const forgetAccess = useCallback(async () => {
    await Promise.all([delKV("access"), delKV("sync")]);
    setAccess(null);
    setSends(null);
    setSynced(null);
  }, []);

  const setAccount = useCallback(async (account: AccountView) => {
    const cur = await getKV("access");
    if (!cur) return;
    const next = { ...cur, account, coach: account.coach };
    await setKV("access", next);
    setAccess(next);
  }, []);

  const withConsent = useCallback((then: () => void) => { if (consent) then(); else setAsking({ then }); }, [consent]);

  // One application: the server writes the kit, checks it and counts it; the result is saved here.
  const writeKit = useCallback(async (app: Application, inLang: Lang): Promise<KitResult> => {
    const copy = COPY[langRef.current], words = KIT[langRef.current];
    if (!access) return { ok: false, error: words.kit.needPlan };
    try {
      const { job } = app;
      const res = await fetch("/api/agent/tailor/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access: { kind: access.kind, proof: access.proof },
          lang: inLang,
          profile: { name: profile.name, headline: profile.headline, roles: profile.roles, languages: profile.languages, skills: profile.skills },
          cvText: profile.cvText,
          job: { id: app.jobId, title: job.title, company: job.company, location: job.location, description: job.description, url: job.url },
        }),
      });
      const data = await res.json().catch(() => null);
      if (data?.account) await setAccount(data.account as AccountView);
      if (!res.ok || !data?.draft) {
        const code = String(data?.error ?? "");
        return { ok: false, code, error: words.err[code] ?? copy.access.err[code] ?? data?.error ?? copy.common.error };
      }
      const draft = data.draft as Draft;
      const now = new Date().toISOString();
      const before = app.status === "saved" || app.status === "approved" || app.status === "prepared";
      const next: Application = {
        ...app, draft, approvedAt: null, versions: [draft, ...(app.versions ?? [])].slice(0, 3),
        status: before ? "prepared" : app.status,
        history: app.status === "saved" ? [...app.history, { at: now, status: "prepared" }] : app.history,
      };
      await upsertApp(next);
      return { ok: true, app: next, charged: Boolean(data.charged), dropped: Number(data.dropped) || 0, account: data.account as AccountView };
    } catch {
      return { ok: false, error: copy.common.error };
    }
  }, [access, profile, setAccount, upsertApp]);

  const returnApp = useCallback(async (app: Application): Promise<boolean> => {
    let back = false;
    if (access && app.versions?.length) {
      try {
        const res = await fetch("/api/agent/return/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ access: { kind: access.kind, proof: access.proof }, jobId: app.jobId }) });
        const data = await res.json().catch(() => null);
        if (data?.account) await setAccount(data.account as AccountView);
        back = Boolean(res.ok && data?.ok);
      } catch { /* told to the customer as not given back */ }
    }
    await upsertApp({ ...app, closed: true, status: "withdrawn", history: [...app.history, { at: new Date().toISOString(), status: "withdrawn" }] });
    return back;
  }, [access, setAccount, upsertApp]);

  const readMatches = useCallback(async (jobs: Job[]): Promise<string | null> => {
    const copy = COPY[langRef.current], words = KIT[langRef.current];
    if (!access) return words.kit.needPlan;
    try {
      const res = await fetch("/api/agent/shortlist/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access: { kind: access.kind, proof: access.proof }, lang: langRef.current, name: profile.name, cvText: profile.cvText, jobs: jobs.map(j => ({ id: j.id, title: j.title, company: j.company, location: j.location, description: j.description.slice(0, 3000) })) }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(data?.verdicts)) { const code = String(data?.error ?? ""); return words.err[code] ?? copy.access.err[code] ?? data?.error ?? copy.common.error; }
      const next = { ...verdicts };
      for (const v of data.verdicts as ({ id: string } & Verdict)[]) next[v.id] = { verdict: v.verdict, reason: v.reason };
      setVerdicts(next);
      await setKV("verdicts", next);
      return null;
    } catch {
      return copy.common.error;
    }
  }, [access, profile, verdicts]);

  // Kept on all devices: saved a few seconds after the last change, and on request.
  const syncOn = useCallback(async () => {
    const acc = await getKV("access");
    if (!acc) return false;
    const r = await syncNow(acc);
    if (r.changed) await load();
    if (r.ok) setSynced(new Date().toISOString());
    return r.ok;
  }, [load]);
  const syncOff = useCallback(async () => {
    const acc = await getKV("access");
    if (acc) await forgetStored(acc);
    await delKV("sync");
    setSynced(null);
  }, []);
  const isSynced = synced !== null;
  const firstChange = useRef(true);
  useEffect(() => {
    if (!ready || !isSynced) return;
    if (firstChange.current) { firstChange.current = false; return; }
    const id = window.setTimeout(() => { void syncOn(); }, 4000);
    return () => window.clearTimeout(id);
  }, [apps, profile, hidden, ready, isSynced, syncOn]);

  const skills = useMemo(() => candidateSkills(profile), [profile]);
  const scored = useMemo<Scored[]>(() => {
    if (!search) return [];
    const now = Date.now();
    // Listings are ranked for what was searched (its titles and places), with the profile's skills,
    // languages, salary and excluded employers.
    const r = search.request;
    const asSearched: Profile = {
      ...profile, roles: r.roles, countries: r.countries.length ? r.countries : r.city ? countriesIn(r.city) : [], remoteOk: r.remote, onsiteOk: r.onsite,
    };
    return search.response.jobs
      .map(job => ({ job, match: scoreJob(job, asSearched, skills, now) }))
      .filter(s => !s.match.excluded);
  }, [search, profile, skills]);

  const countryLabel = useCallback((code: string) => countryName(code, lang), [lang]);
  const pkg = useMemo(() => ({
    name: (k: PackageKey) => packageName(k, lang),
    coach: nameList(COACH_TIERS.map(k => packageName(k, lang)), lang),
    pro: nameList(AI_TIERS.map(k => packageName(k, lang)), lang),
  }), [lang]);

  const account = access?.account ?? null;
  const canWrite = Boolean(status?.ai && !status.aiPaused && account?.active && account.applications.left > 0);

  const state: AgentState = {
    lang, t, k, ready, persistent, status, profile, saveProfile, apps, upsertApp, removeApp, saveJob,
    search, scored, searching, searchError, query, setQuery, runSearch, hidden, hideJob, access, account, canWrite, sends, setSends, verifyAccess: verify,
    forgetAccess, writeKit, returnApp, verdicts, readMatches, withConsent, synced, syncOn, syncOff, go, practise, view, appId, ivJob, countryLabel, pkg, reload: async () => { await load(); },
  };

  const counts: Partial<Record<View, number>> = {
    apps: apps.length,
    jobs: search ? scored.filter(s => !hidden.includes(s.job.id)).length : undefined,
  };
  const openApp = appId ? apps.find(a => a.jobId === appId) ?? null : null;

  return (
    <AgentContext.Provider value={state}>
      <div className="zs za" dir={t.dir} lang={lang} style={fontsFor(lang)}>
        <a href="#za-main" className="z-skip">{lang === "fr" ? "Aller au contenu" : lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}</a>
        <header className="za-top">
          <div className="za-top-in">
            <Link href="/" className="za-brand">
              <b className="z-serif">Zenith</b>
              <span>{t.app.title.replace(/^Zenith\s*/, "")}</span>
            </Link>
            <div className="za-tools">
              <ShareButton page={view === "interview" && !openApp ? "coach" : "agent"} lang={lang} compact />
              <div className="za-seg" role="group" aria-label={t.app.language}>
                {(["en", "fr", "ar"] as Lang[]).map(l => (
                  <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} lang={l}>
                    {l === "en" ? "EN" : l === "fr" ? "FR" : "ع"}
                  </button>
                ))}
              </div>
              <button type="button" className="za-icon-btn" onClick={toggleTheme} aria-label={dark ? t.app.themeLight : t.app.themeDark}>
                {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
              </button>
            </div>
          </div>
        </header>

        <div className="za-body">
          <nav className="za-nav" aria-label={t.app.menu}>
            {VIEWS.map(v => (
              <button key={v} type="button" aria-current={view === v && !openApp ? "page" : undefined} onClick={() => go(v)}>
                <span>{t.app.tabs[v]}</span>
                {counts[v] !== undefined && <span className="za-count">{counts[v]}</span>}
              </button>
            ))}
          </nav>

          <main id="za-main" className="za-main" tabIndex={-1}>
            {!persistent && ready && <div className="za-notice" data-tone="warn" role="status">{t.app.noStorage}</div>}
            {!ready ? (
              <p className="za-loading">{t.app.loading}</p>
            ) : openApp ? (
              <Workspace key={openApp.jobId} app={openApp} />
            ) : view === "profile" ? (
              <ProfileView key={profile.updatedAt ?? "new"} />
            ) : view === "xray" ? (
              <XrayView key={typeof window === "undefined" ? "xray" : window.location.hash} />
            ) : view === "jobs" ? (
              <JobsView />
            ) : view === "apps" ? (
              <AppsView />
            ) : view === "interview" ? (
              <InterviewView key={ivJob ?? "coach"} jobId={ivJob} />
            ) : view === "data" ? (
              <DataView />
            ) : (
              <Overview />
            )}
          </main>
        </div>

        <Modal open={asking !== null} onClose={() => setAsking(null)} title={k.consent.h} closeLabel={t.common.close}>
          <p className="za-body-text">{k.consent.body(k.consent.who[status?.aiProvider ?? "workers-ai"])}</p>
          <div className="za-actions">
            <button type="button" className="z-btn z-btn-primary" onClick={async () => {
              const then = asking?.then;
              setAsking(null);
              await setKV("ai-consent", { at: new Date().toISOString() });
              setConsent(true);
              then?.();
            }}>{k.consent.ok}</button>
            <button type="button" className="z-btn z-btn-quiet" onClick={() => setAsking(null)}>{t.common.cancel}</button>
          </div>
        </Modal>

        <footer className="za-foot">
          <p>
            <Link href="/">Zenith Dubai CV</Link> · <Link href="/privacy/">{t.data.policy}</Link> · <Link href="/pricing/">{t.access.packages}</Link>
          </p>
        </footer>
      </div>
    </AgentContext.Provider>
  );
}
