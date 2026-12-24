// lib/agent/progress.ts — moving an application from one status to the next (client-safe), and asking the server what
// became of an email that was on its way to the employer.

import { addDays } from "./links";
import type { Application, AppStatus, Delivery } from "./types";

/** The application in its new status, with the date, the follow-up a week later and the history filled in. */
export function moved(app: Application, status: AppStatus, extra: Partial<Application> = {}): Application {
  const now = new Date().toISOString();
  const submitted = status === "submitted" && !app.submittedAt;
  return {
    ...app,
    ...extra,
    status,
    submittedAt: submitted ? now : app.submittedAt,
    followUpOn: submitted && !app.followUpOn ? addDays(7) : extra.followUpOn !== undefined ? extra.followUpOn : app.followUpOn,
    history: status !== app.status ? [...app.history, { at: now, status }] : app.history,
  };
}

/** Whether the employer's mail server has taken the email, refused it, or not answered yet. */
export async function askDelivery(id: string): Promise<Delivery> {
  try {
    const res = await fetch(`/api/agent/send/?id=${encodeURIComponent(id)}`);
    const { state } = (await res.json()) as { state?: Delivery };
    return state === "delivered" || state === "refused" ? state : "waiting";
  } catch {
    return "waiting";
  }
}

/** What that answer makes of the application. The same application when there is no answer yet. */
export function settled(app: Application, state: Delivery): Application {
  if (!app.sending || state === "waiting") return app;
  // Applied for in another way, or given back, in the meantime.
  if (app.submittedAt || app.closed) return { ...app, sending: null };
  if (state === "refused") return { ...app, sending: null, refused: app.sending.to };
  return moved(app, "submitted", { channel: "zenith email", sending: null, refused: null });
}
