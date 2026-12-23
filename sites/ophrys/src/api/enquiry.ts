import type { APIRoute } from 'astro';
import { checkEnquiry, readEnquiry } from '../lib/order';
import { open, reply } from '../lib/server/desk';
import { letters } from '../lib/server/letters';
import { mailReady, send } from '../lib/server/services';

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const door = await open(request, () => clientAddress); if ('answer' in door) return door.answer;
  const enquiry = readEnquiry(door.data), errors = checkEnquiry(enquiry);
  if (Object.keys(errors).length) return reply({ ok: false, errors, message: 'Some details need another look.' }, 422);
  if (!mailReady()) return reply({ ok: true, mode: 'preview' });
  try { await send('house', letters.enquiry(enquiry), enquiry.email); return reply({ ok: true, mode: 'sent' }); }
  catch (e) { console.error('enquiry', e); return reply({ ok: false, message: 'Your message didn’t go through. Try again in a minute.' }, 502); }
};
