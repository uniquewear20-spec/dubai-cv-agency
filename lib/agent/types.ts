// lib/agent/types.ts — shared types for the Zenith AI job-application agent (client and server).

export type SourceId = "workable" | "himalayas" | "remotive" | "jobicy" | "arbeitnow" | "adzuna" | "jooble" | "manual";

export interface SalaryRange {
  min: number | null;
  max: number | null;
  currency: string | null; // ISO 4217, e.g. "USD"
  period: "year" | "month" | "day" | "hour" | null;
}

export interface Job {
  /** Stable id: `${source}:${source's own id}` */
  id: string;
  source: SourceId;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  /** The listing's own URL. Every source's terms require linking back to it. */
  url: string;
  /** Plain text (HTML removed), trimmed to a safe length. */
  description: string;
  postedAt: string | null; // ISO date
  salary: string | null;   // as listed, for display
  salaryRange: SalaryRange | null;
  tags: string[];
  /** An application email address published in the listing, if any. */
  applyEmail: string | null;
  /** When the listing's own page was last loaded and still open (sources that allow checking), ISO date. */
  checkedAt?: string | null;
  /** The same job (title and employer) posted for other cities of the same country, shown as one listing. */
  alsoAt?: { location: string; url: string }[];
  /** Contract types the listing states (full-time, part-time, contract, temporary, internship, freelance). */
  employment?: string[];
  /** Found by widening a search that had no exact match (a related or broader title), shown as such. */
  widened?: boolean;
}

export interface SourceReport {
  id: SourceId;
  name: string;
  ok: boolean;
  count: number;
  /** False when the source needs a key that this site doesn't have. */
  configured: boolean;
  /** Not asked this time (for example a Germany-only source on a UAE search). */
  skipped?: boolean;
  /** Listings the source returned that were a different job (a chef listing on a bartender search), not shown. */
  unrelated?: number;
  /** Listings that had closed by the time they were checked, not shown. */
  closed?: number;
  /** Listings shown once because another listing was the same job (same title, employer and city). */
  duplicates?: number;
  /** Listings only open to other countries or regions (a remote job for "USA only" on a UAE search), not shown. */
  elsewhere?: number;
  /** Listings that didn't match the filters (city, level, contract type, field), not shown. */
  filtered?: number;
  note?: string;
  attribution: string;
  home: string;
}

export interface SearchRequest {
  roles: string[];
  countries: string[]; // ISO 3166-1 alpha-2 codes
  remote: boolean;     // include remote jobs
  onsite: boolean;     // include on-site / hybrid jobs
  keywords: string[];
  /** Also search neighbouring titles (head bartender, barback… for "bartender"). */
  related?: boolean;
  /** Only on-site listings in this city (remote listings are kept when remote work is wanted). */
  city?: string;
  /** Only listings at this career level (listings that don't state a level are kept). */
  level?: "entry" | "mid" | "senior" | "manager" | "executive";
  /** Only this contract type (listings that don't state one are kept). */
  employment?: "full-time" | "part-time" | "contract" | "temporary" | "internship" | "freelance";
  /** Only listings in this field (listings whose field isn't clear are kept). */
  industry?: string;
}

/** What the candidate typed in the search form (kept in this browser, separate from the profile). */
export interface SearchQuery {
  roles: string[];
  countries: string[];
  city: string;
  remote: boolean;
  onsite: boolean;
  level: "" | "entry" | "mid" | "senior" | "manager" | "executive";
  employment: "" | "full-time" | "part-time" | "contract" | "temporary" | "internship" | "freelance";
  industry: string;
  related: boolean;
}

/** How one target role was searched: spelling fixed, other titles for the same job, neighbours. */
export interface RoleSearch {
  input: string;
  /** What was searched for (the input with likely typos fixed). */
  role: string;
  corrected: boolean;
  /** The job as the agent understood it, e.g. "Bartender", or null when it isn't a job it knows. */
  job: string | null;
  /** Other titles for the same job that were searched or matched. */
  sameTitles: string[];
  /** Neighbouring jobs the candidate can include. */
  related: string[];
  /** A whole field searched (its name), when the role was a field such as "Healthcare". */
  field?: string | null;
  /** The broader job this one is a kind of ("Doctor" for "Cardiologist"). */
  kindOf?: string | null;
  /** Searched by its words because the agent doesn't know this job. */
  byWords?: boolean;
  /** Words typed beyond the job's title that a listing must have ("underwater"). */
  extras?: string[];
  /** Nothing matched exactly, so these related or broader titles were searched too (their listings are labelled). */
  widened?: string[];
  /** How many listings this role found (after every check). */
  found?: number;
}

export interface SearchResponse {
  jobs: Job[];
  sources: SourceReport[];
  fetchedAt: string;
  /** One per target role (absent in searches saved before 23 Oct 2026). */
  roles?: RoleSearch[];
}

/** A job from the candidate's work history, as read from the CV and confirmed by them. */
export interface WorkEntry {
  title: string;
  employer: string;
  /** YYYY-MM, or YYYY when only the year is known. */
  start: string | null;
  end: string | null;
  current: boolean;
  /** False when a date has no month or the end is missing: shown to the candidate to check. */
  datesSure: boolean;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  headline: string;
  roles: string[];
  countries: string[]; // ISO codes
  remoteOk: boolean;
  onsiteOk: boolean;
  /** Also search neighbouring titles (optional: profiles saved before 23 Oct 2026 don't have it). */
  relatedTitles?: boolean;
  salaryMin: number | null;
  salaryCurrency: string;
  salaryPeriod: "month" | "year";
  languages: string[]; // canonical language names, see LANGUAGES
  skills: string[];
  excludeCompanies: string[];
  cvText: string;
  cvFileName: string | null;
  /** Read from the CV and confirmed by the candidate (absent in profiles saved before 23 Oct 2026). */
  location?: string;
  experience?: WorkEntry[];
  yearsExperience?: number | null;
  education?: string[];
  certifications?: string[];
  updatedAt: string | null;
}

/** "approved": the customer said yes to this exact kit. "submitted" is set only when the employer's mail server
 *  took the email, or when the customer confirms that they applied. */
export type AppStatus = "saved" | "prepared" | "approved" | "submitted" | "interview" | "offer" | "rejected" | "withdrawn";

/** One job in the tailored CV. Title, employer and dates are checked against the CV; every bullet quotes it. */
export interface TailoredRole {
  title: string;
  employer: string;
  dates: string;
  bullets: { text: string; evidence: string }[];
}

export interface Draft {
  kind: "ai" | "template";
  /** For AI drafts: the model that wrote it (shown to the customer). */
  model?: string;
  lang: "en" | "fr" | "ar";
  createdAt: string;
  fitSummary: string;
  tailoredSummary: string;
  /** Each highlight carries the CV sentence it comes from. */
  /** "why": how the highlight answers the listing (AI drafts only). */
  highlights: { text: string; evidence: string; why?: string }[];
  coverLetter: string;
  /** Requirements of the job that the CV doesn't show. */
  gaps: string[];
  keywords: string[];
  /** The complete tailored CV (AI kits only): the candidate's own jobs, reworded for this one. */
  experience?: TailoredRole[];
  skills?: string[];
  education?: string[];
  /** Things the candidate must check before using the draft. */
  warnings: DraftWarning[];
}

export interface DraftWarning {
  /** figures: numbers that are in neither the CV nor the listing; skills: skills the CV doesn't show. */
  kind: "figures" | "skills";
  items: string[];
}

export interface Application {
  jobId: string;
  job: Job;
  status: AppStatus;
  score: number;
  createdAt: string;
  updatedAt: string;
  submittedAt: string | null;
  followUpOn: string | null; // YYYY-MM-DD
  notes: string;
  draft: Draft | null;
  /** When the customer approved this exact kit; cleared when the kit changes afterwards. */
  approvedAt?: string | null;
  /** The AI versions of this job's kit, newest first (at most three). */
  versions?: Draft[];
  /** The listing had closed before the customer applied, and the application was given back. */
  closed?: boolean;
  /** What the AI said about this job when it read the best matches. */
  verdict?: Verdict;
  /** An approved email that has left us and that the employer's mail server hasn't answered yet. */
  sending?: { id: string; to: string; at: string } | null;
  /** The address that refused the email, until another way is found. */
  refused?: string | null;
  /** How it was submitted, as confirmed by the candidate. */
  channel: "employer site" | "email" | "zenith email" | "other" | null;
  history: { at: string; status: AppStatus }[];
}

/** What the employer's mail server did with an email. */
export type Delivery = "delivered" | "refused" | "waiting";

/** The AI's reading of one listing against the CV. */
export interface Verdict { verdict: "strong" | "possible" | "weak"; reason: string }

/** What opened the agent: a package, or a single service bought on its own. */
export type Plan = "package" | "pro-30" | "coach-30";

/** The customer's account in the agent, as the server keeps it. */
export interface AccountView {
  applications: { total: number; used: number; left: number };
  today: { used: number; limit: number };
  startedAt: string;
  endsAt: string;
  active: boolean;
  coach: boolean;
  /** Versions of one job's kit that a single application covers. */
  versions: number;
}

/** Package keys (see lib/checkout/catalog.ts): 1 foundation, 2 growth, 3 executive, 4 apex. */
export type PackageKey = "foundation" | "growth" | "executive" | "apex";

export interface Access {
  kind: "paypal" | "gumroad" | "trial";
  /** PayPal order id or Gumroad license key (or a free trial's session id). Kept only in this browser. */
  proof: string;
  /** What was bought, or null for a free trial. */
  plan: Plan | null;
  /** The account behind it: applications left, start and end of access. */
  account?: AccountView;
  /** The package bought (absent in access saved before 23 Oct 2026; filled in at the next check). */
  tier?: PackageKey;
  /** A test purchase (sandbox). */
  test?: boolean;
  /** The package includes the interview coach. */
  coach?: boolean;
  ref: string;
  verifiedAt: string;
}

export interface Usage {
  used: number;
  limit: number;
  period: "order" | "day";
}

export interface AgentStatus {
  ai: boolean;
  /** AI drafting is on but paused by the daily or monthly spending cap. */
  aiPaused?: boolean;
  /** Whether it writes right now; "soon" until it has answered for the first time. */
  aiState?: import("@/lib/offer/aiNote").AiState;
  /** Which AI service writes drafts: free Cloudflare Workers AI, or Anthropic only if chosen explicitly. */
  aiProvider?: "workers-ai" | "anthropic" | "gateway" | null;
  model: string | null;
  /** "shared" when usage is counted in a shared store; "per-instance" otherwise. */
  limits: "shared" | "per-instance";
  email: boolean;
  /** Customers can keep their work on all their devices (needs the shared store). */
  sync?: boolean;
  sources: { id: SourceId; name: string; configured: boolean }[];
}

export interface TailorRequest {
  access: Pick<Access, "kind" | "proof">;
  lang: "en" | "fr" | "ar";
  profile: Pick<Profile, "name" | "headline" | "roles" | "languages" | "skills">;
  cvText: string;
  job: Pick<Job, "title" | "company" | "location" | "description" | "url"> & { id?: string };
}

export interface TailorResponse {
  draft: Draft;
  account: AccountView;
  /** False when this version was covered by an application already used for the same job. */
  charged: boolean;
  version: number;
  /** Highlights removed because their quoted evidence isn't in the CV. */
  dropped: number;
}

export type AccessErrorCode =
  | "not-found" | "not-paid" | "pending" | "not-eligible" | "refunded"
  | "unavailable" | "not-configured" | "limit" | "ai-off" | "ai-budget" | "invalid"
  /** Access is over; no applications left; today's most is reached. */
  | "ended" | "used-up" | "daily";
