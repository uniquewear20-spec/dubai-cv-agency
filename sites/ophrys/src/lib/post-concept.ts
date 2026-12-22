/** Forms on the concept site. An order is checked with the shop's own rules and stops there; a message goes to Zenith Dubai. */
import { maker } from './concept';
import { checkEnquiry, checkOrder, orderNumber, readEnquiry, readOrder } from './order';
import type { Answer } from './post';
import { loadCatalogue } from './store';

const problems: Record<string, string> = {
  rate: 'You’ve sent a few messages already. Try again in an hour.',
  email: 'Enter an email address, like name@example.com.',
  missing: 'Enter your name and your email.',
};

export async function answerAsConcept(url: string, body: Record<string, unknown>): Promise<Answer> {
  if (url === '/api/checkout') {
    const errors = checkOrder(readOrder(body), await loadCatalogue());
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, mode: 'preview', id: orderNumber() };
  }
  const e = readEnquiry(body), errors = checkEnquiry(e);
  if (Object.keys(errors).length) return { ok: false, errors };
  const facts = [['Gown', e.gown], ['Occasion', e.occasion], ['Date', e.date], ['Budget', e.budget], ['Phone', e.phone], ['Country', e.country]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const sent = await fetch(maker.enquiry, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ site: maker.slug, lang: 'en', name: e.name, email: e.email, interest: e.topic, message: [e.message, ...facts].join('\n'), website: body.website }),
  });
  const answer = await sent.json().catch(() => ({})) as { ok?: boolean; error?: string };
  return sent.ok && answer.ok ? { ok: true, mode: 'sent' } : { ok: false, message: problems[answer.error ?? ''] ?? 'Your message didn’t go through. Try again in a minute.' };
}
