"use client";
// components/agent/context.ts — shared state of the agent app, provided by AgentApp.

import { createContext, useContext } from "react";
import type { AgentCopy } from "@/lib/agent/i18n";
import type { KitCopy } from "@/lib/agent/kit-copy";
import type { Access, AccountView, AgentStatus, Application, Job, PackageKey, Profile, SearchQuery, Usage, Verdict } from "@/lib/agent/types";
import type { SavedSearch } from "@/lib/agent/store";
import type { Match } from "@/lib/agent/score";

export type View = "overview" | "profile" | "xray" | "jobs" | "apps" | "interview" | "data";
export type Lang = "en" | "fr" | "ar";

export interface Scored { job: Job; match: Match }

export type KitResult = { ok: true; app: Application; charged: boolean; dropped: number; account: AccountView } | { ok: false; error: string; code?: string };

export interface AgentState {
  lang: Lang;
  t: AgentCopy;
  /** The words of the kit, the plan, approval and sync. */
  k: KitCopy;
  ready: boolean;
  persistent: boolean;
  status: AgentStatus | null;
  profile: Profile;
  saveProfile: (p: Profile) => Promise<void>;
  apps: Application[];
  upsertApp: (a: Application) => Promise<void>;
  removeApp: (jobId: string) => Promise<void>;
  /** Saves a job as an application (status "saved") if it isn't one already. */
  saveJob: (s: Scored) => Promise<Application>;
  search: SavedSearch | null;
  scored: Scored[];
  searching: boolean;
  searchError: string | null;
  /** The search form (titles, countries, city, work, filters), kept in this browser. */
  query: SearchQuery;
  setQuery: (q: SearchQuery) => Promise<void>;
  /** Searches with the form (or the given query); `related` overrides its choice for this search. */
  runSearch: (opts?: { related?: boolean; query?: SearchQuery }) => Promise<void>;
  hidden: string[];
  hideJob: (id: string) => Promise<void>;
  access: Access | null;
  /** The customer's account: applications left, dates. Null without a purchase. */
  account: AccountView | null;
  /** Whether AI applications can be written now: bought, open, some left, and switched on here. */
  canWrite: boolean;
  /** Emails Zenith sent for the customer today. */
  sends: Usage | null;
  setSends: (u: Usage) => void;
  verifyAccess: (proof: string) => Promise<string | null>;
  forgetAccess: () => Promise<void>;
  /** Writes the kit for a saved application, or another version of it, and saves it. */
  writeKit: (app: Application, lang: Lang) => Promise<KitResult>;
  /** Gives an application back: the job closed before the customer applied. */
  returnApp: (app: Application) => Promise<boolean>;
  /** The AI's reading of the best matches, by job. */
  verdicts: Record<string, Verdict>;
  readMatches: (jobs: Job[]) => Promise<string | null>;
  /** Runs `then` once the customer has agreed that the AI reads the CV (asks the first time). */
  withConsent: (then: () => void) => void;
  /** Work kept on all devices: when it was last saved, or null when that is off. */
  synced: string | null;
  syncOn: () => Promise<boolean>;
  syncOff: () => Promise<void>;
  go: (view: View, appId?: string) => void;
  /** Opens the interview coach, set up for a saved job. */
  practise: (jobId: string) => void;
  view: View;
  appId: string | null;
  /** The saved job to practise an interview for (#interview=<jobId>). */
  ivJob: string | null;
  countryLabel: (code: string) => string;
  /** Package names in the current language: one package, and the lists that include the coach and Pro. */
  pkg: { name: (k: PackageKey) => string; coach: string; pro: string };
  reload: () => Promise<void>;
}

export const AgentContext = createContext<AgentState | null>(null);

/** The search form filled from the profile's targets. */
export const queryFromProfile = (p: Profile): SearchQuery => ({
  roles: p.roles, countries: p.countries, city: "", remote: p.remoteOk, onsite: p.onsiteOk, level: "", employment: "", industry: "", related: Boolean(p.relatedTitles),
});

export function useAgent(): AgentState {
  const v = useContext(AgentContext);
  if (!v) throw new Error("useAgent must be used inside AgentApp");
  return v;
}
