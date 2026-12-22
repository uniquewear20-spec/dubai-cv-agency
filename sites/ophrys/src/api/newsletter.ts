import type { APIRoute } from 'astro';
import { isEmail } from '../lib/order';
import { open, reply } from '../lib/server/desk';
import { newsletterReady, subscribe } from '../lib/server/services';

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const door = await open(request, () => clientAddress); if ('answer' in door) return door.answer;
  const email = String(door.data.email ?? '').trim().toLowerCase();
  if (!isEmail(email)) return reply({ ok: false, errors: { email: 'Enter an email address, like name@example.com.' } }, 422);
  if (!newsletterReady()) return reply({ ok: true, mode: 'preview' });
  try { await subscribe(email); return reply({ ok: true, mode: 'sent' }); }
  catch (e) { console.error('newsletter', e); return reply({ ok: false, message: 'That didn’t go through. Try again in a minute.' }, 502); }
};
