import type { APIRoute } from 'astro';
import { allGowns, toItem } from '../lib/gowns';
import { checkOrder, orderNumber, priceOrder, readOrder } from '../lib/order';
import { open, reply } from '../lib/server/desk';
import { letters } from '../lib/server/letters';
import { keep, mailReady, openPayment, payReady, send, storeReady } from '../lib/server/services';


export const POST: APIRoute = async ({ request, clientAddress, url }) => {
  const door = await open(request, () => clientAddress); if ('answer' in door) return door.answer;
  const items = (await allGowns()).map(toItem);
  const order = readOrder(door.data);
  const errors = checkOrder(order, items);
  if (Object.keys(errors).length) return reply({ ok: false, errors, message: 'Some details need another look.' }, 422);

  const priced = priceOrder(order, items);
  const id = orderNumber();
  try {
    // every gown has a price and PayPal is connected: pay now
    if (priced.payable && payReady()) {
      const payment = await openPayment(id, priced.total, url.origin);
      await keep(`order:${id}`, { id, placed: new Date().toISOString(), state: 'waiting for payment', order, priced, payment: payment.payment });
      return reply({ ok: true, mode: 'paid', id, url: payment.url });
    }
    // otherwise the order goes to the house, which answers with a price
    if (mailReady()) {
      if (storeReady()) await keep(`order:${id}`, { id, placed: new Date().toISOString(), state: 'requested', order, priced });
      await send('house', letters.orderToHouse(id, order, priced, false), order.email);
      await send(order.email, letters.orderToClient(id, order, priced, false)).catch((e) => console.error('client letter', id, e));
      return reply({ ok: true, mode: 'request', id });
    }
    return reply({ ok: true, mode: 'preview', id });
  } catch (e) {
    console.error('checkout', id, e);
    return reply({ ok: false, message: 'Your order didn’t go through, and nothing was charged. Try again in a minute.' }, 502);
  }
};
