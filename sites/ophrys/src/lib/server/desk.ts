/** Shared by every form address: only this site may post, robots are ignored, and nobody can flood the house. */
import { claim, storeReady } from './services.ts';

export const reply = (body: object, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const recent = new Map<string, number[]>();
/** At most `limit` posts to one form in ten minutes from one address. Counted by each running server on its own. */
function tooMany(who: string, limit = 12) {
  const now = Date.now();
  const times = (recent.get(who) ?? []).filter((t) => now - t < 600_000); times.push(now); recent.set(who, times);
  if (recent.size > 5000) recent.clear();
  return times.length > limit;
}

export async function open(request: Request, address: () => string): Promise<{ data: Record<string, unknown> } | { answer: Response }> {
  const from = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host;
  if (from && new URL(from).host !== host) return { answer: reply({ ok: false, message: 'This form can only be sent from our own site.' }, 403) };
  if (Number(request.headers.get('content-length') ?? 0) > 60_000) return { answer: reply({ ok: false, message: 'That message is too long.' }, 413) };
  let who = 'unknown'; try { who = address(); } catch { /* not known on every host */ }
  if (tooMany(`${who} ${new URL(request.url).pathname}`)) return { answer: reply({ ok: false, message: 'You’ve sent several messages in a few minutes. Wait a little, then try again.' }, 429) };
  let data: unknown; try { data = await request.json(); } catch { data = null; }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { answer: reply({ ok: false, message: 'That didn’t arrive in one piece. Try again.' }, 400) };
  if ((data as Record<string, unknown>).website) return { answer: reply({ ok: true, mode: 'sent' }) }; // a robot filled in the hidden field
  return { data: data as Record<string, unknown> };
}
export const firstTime = (key: string) => (storeReady() ? claim(key, 86_400 * 30) : Promise.resolve(true));
