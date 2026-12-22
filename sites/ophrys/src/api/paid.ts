import type { APIRoute } from 'astro';
import type { Order, Priced } from '../lib/order';
import { isOrderNumber } from '../lib/order';
import { house } from '../data/house';
import { firstTime } from '../lib/server/desk';
import { letters } from '../lib/server/letters';
import { keep, payReady, recall, send, takePayment } from '../lib/server/services';

type Kept = { id: string; placed: string; state: string; order: Order; priced: Priced; payment: string };

/** PayPal sends the client back here once they have approved. The money is taken here, once, and checked against our own total. */
export const GET: APIRoute = async ({ url, redirect }) => {
  const id = url.searchParams.get('order') ?? '';
  if (!payReady() || !isOrderNumber(id)) return redirect('/checkout?failed=1');
  try {
    const kept = await recall<Kept>(`order:${id}`);
    if (!kept || kept.payment !== url.searchParams.get('token')) return redirect('/checkout?failed=1');
    if (kept.state === 'paid') return redirect(`/order?id=${id}`);
    const taken = await takePayment(kept.payment, id);
    const right = taken.complete && taken.currency === house.currency && Math.abs(taken.amount - kept.priced.total) < 0.005;
    await keep(`order:${id}`, { ...kept, state: right ? 'paid' : 'check payment by hand' });
    if (!right) { console.error('payment does not match', id, taken); return redirect('/checkout?failed=1'); }
    if (await firstTime(`letters:${id}`)) {
      await Promise.allSettled([send('house', letters.orderToHouse(id, kept.order, kept.priced, true), kept.order.email), send(kept.order.email, letters.orderToClient(id, kept.order, kept.priced, true))]);
    }
    return redirect(`/order?id=${id}`);
  } catch (e) { console.error('payment', id, e); return redirect('/checkout?failed=1'); }
};
