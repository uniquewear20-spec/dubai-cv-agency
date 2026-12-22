/**
 * The outside services, each switched on by its own keys (see .env.example). Nothing here pretends:
 * when a key is missing the function says so, and the page tells the visitor that nothing was sent.
 */
import { getSecret } from 'astro:env/server';
import type { Letter } from './letters.ts';
import { house } from '../../data/house.ts';

const env = (key: string) => (getSecret(key) ?? '').trim();

/* ---------- email: Resend ---------- */
export const mailReady = () => Boolean(env('RESEND_API_KEY') && env('MAIL_FROM') && env('MAIL_TO'));
export async function send(to: 'house' | string, letter: Letter, replyTo?: string) {
  const answer = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: `Bearer ${env('RESEND_API_KEY')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env('MAIL_FROM'), to: [to === 'house' ? env('MAIL_TO') : to], subject: letter.subject, html: letter.html, text: letter.text, ...(replyTo && { reply_to: replyTo }) }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!answer.ok) throw new Error(`Resend answered ${answer.status}`);
}
export const newsletterReady = () => Boolean(env('RESEND_API_KEY') && env('RESEND_AUDIENCE_ID'));
export async function subscribe(email: string) {
  const answer = await fetch(`https://api.resend.com/audiences/${env('RESEND_AUDIENCE_ID')}/contacts`, {
    method: 'POST', headers: { authorization: `Bearer ${env('RESEND_API_KEY')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ email, unsubscribed: false }), signal: AbortSignal.timeout(10_000),
  });
  if (!answer.ok && answer.status !== 409) throw new Error(`Resend answered ${answer.status}`);
}

/* ---------- a record of every order: Upstash Redis, also used by Vercel's own Redis integration ---------- */
const redis = () => ({ url: env('KV_REST_API_URL') || env('UPSTASH_REDIS_REST_URL'), token: env('KV_REST_API_TOKEN') || env('UPSTASH_REDIS_REST_TOKEN') });
export const storeReady = () => Boolean(redis().url && redis().token);
async function command<T>(...parts: (string | number)[]): Promise<T> {
  const { url, token } = redis();
  const answer = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(parts), signal: AbortSignal.timeout(8_000) });
  if (!answer.ok) throw new Error(`Redis answered ${answer.status}`);
  return (await answer.json() as { result: T }).result;
}
export const keep = (key: string, value: unknown) => command('SET', key, JSON.stringify(value));
export const recall = async <T>(key: string): Promise<T | null> => { const found = await command<string | null>('GET', key); return found ? JSON.parse(found) as T : null; };
/** True the first time a key is claimed, false after that. Stops a payment being counted twice. */
export const claim = async (key: string, seconds: number) => (await command<string | null>('SET', key, '1', 'NX', 'EX', seconds)) === 'OK';

/* ---------- payment: PayPal, which also takes cards ---------- */
export const payReady = () => Boolean(env('PAYPAL_CLIENT_ID') && env('PAYPAL_CLIENT_SECRET') && storeReady() && mailReady());
const paypal = () => (env('PAYPAL_LIVE') === 'true' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com');
async function call<T>(path: string, body: object | undefined, once: string): Promise<T> {
  const pass = btoa(`${env('PAYPAL_CLIENT_ID')}:${env('PAYPAL_CLIENT_SECRET')}`);
  const key = await fetch(`${paypal()}/v1/oauth2/token`, { method: 'POST', headers: { authorization: `Basic ${pass}`, 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials', signal: AbortSignal.timeout(10_000) });
  if (!key.ok) throw new Error(`PayPal sign-in answered ${key.status}`);
  const { access_token } = await key.json() as { access_token: string };
  const answer = await fetch(paypal() + path, { method: 'POST', headers: { authorization: `Bearer ${access_token}`, 'content-type': 'application/json', 'paypal-request-id': once }, ...(body && { body: JSON.stringify(body) }), signal: AbortSignal.timeout(15_000) });
  if (!answer.ok) throw new Error(`PayPal answered ${answer.status}`);
  return answer.json() as Promise<T>;
}
export async function openPayment(id: string, total: number, site: string) {
  const made = await call<{ id: string; links: { rel: string; href: string }[] }>('/v2/checkout/orders', {
    intent: 'CAPTURE',
    purchase_units: [{ reference_id: id, custom_id: id, description: `${house.full}, order ${id}`, amount: { currency_code: house.currency, value: total.toFixed(2) } }],
    payment_source: { paypal: { experience_context: { brand_name: house.full, user_action: 'PAY_NOW', shipping_preference: 'NO_SHIPPING', return_url: `${site}/api/paid?order=${id}`, cancel_url: `${site}/checkout?cancelled=1` } } },
  }, `open-${id}`);
  const url = made.links.find((l) => l.rel === 'payer-action' || l.rel === 'approve')?.href;
  if (!url) throw new Error('PayPal gave no address to pay at');
  return { payment: made.id, url };
}
type Captured = { status: string; purchase_units: { payments: { captures: { status: string; custom_id?: string; amount: { currency_code: string; value: string } }[] } }[] };
export async function takePayment(payment: string, id: string) {
  const done = await call<Captured>(`/v2/checkout/orders/${encodeURIComponent(payment)}/capture`, undefined, `take-${id}`);
  const c = done.purchase_units[0]?.payments.captures[0];
  return { complete: done.status === 'COMPLETED' && c?.status === 'COMPLETED', amount: Number(c?.amount.value), currency: c?.amount.currency_code };
}
