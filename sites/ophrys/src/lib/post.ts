import { concept } from './concept';

/** Sends a form to one of the site's own addresses and always comes back with a plain answer. */
export type Answer = { ok: boolean; mode?: 'sent' | 'preview' | 'paid' | 'request'; id?: string; url?: string; message?: string; errors?: Record<string, string> };

export async function post(url: string, data: FormData | object): Promise<Answer> {
  const body = data instanceof FormData ? Object.fromEntries(data) : data;
  try {
    if (concept) return await (await import('./post-concept')).answerAsConcept(url, body as Record<string, unknown>);
    const answer = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return await answer.json() as Answer;
  } catch {
    return { ok: false, message: 'We couldn’t reach the house. Check your connection and try again.' };
  }
}
