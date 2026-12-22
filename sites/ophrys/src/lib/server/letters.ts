/** The emails the house sends. Plain functions: facts in, subject and text out. Everything a client typed is escaped. */
import { house } from '../../data/house.ts';
import type { Enquiry, Order, Priced } from '../order.ts';

export type Letter = { subject: string; html: string; text: string };
export const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const money = (n: number) => new Intl.NumberFormat(house.locale, { style: 'currency', currency: house.currency }).format(n);

type Row = [string, string];
const sheet = (heading: string, opening: string, rows: Row[], closing = ''): Omit<Letter, 'subject'> => {
  const full = rows.filter(([, v]) => v);
  return {
    html: `<div style="font-family:Georgia,'Times New Roman',serif;color:#2a1115;background:#f6f2f3;padding:32px 20px"><div style="max-width:560px;margin:0 auto">
<p style="font-size:22px;margin:0 0 26px">${escape(house.full)}</p><h1 style="font-weight:400;font-size:28px;line-height:1.2;margin:0 0 14px">${escape(heading)}</h1>
<p style="font-size:17px;line-height:1.55;margin:0 0 24px">${escape(opening)}</p>
<table style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.5">${full.map(([k, v]) => `<tr><td style="padding:9px 14px 9px 0;border-top:1px solid #d8c9ce;vertical-align:top;width:34%">${escape(k)}</td><td style="padding:9px 0;border-top:1px solid #d8c9ce">${escape(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>
${closing ? `<p style="font-size:16px;line-height:1.55;margin:26px 0 0">${escape(closing)}</p>` : ''}</div></div>`,
    text: [heading, '', opening, '', ...full.map(([k, v]) => `${k}: ${v}`), ...(closing ? ['', closing] : [])].join('\n'),
  };
};

const orderRows = (id: string, o: Order, p: Priced): Row[] => [
  ['Order', id],
  ...p.rows.map((r): Row => [r.name, `${/^\d/.test(r.size) ? `Size ${r.size}` : r.size}, ${r.qty}. ${r.price === null ? 'Price to be confirmed' : money(r.price * r.qty)}`]),
  ['Delivery', `${p.delivery.label}. ${p.delivery.price === null ? 'Cost to be confirmed' : p.delivery.price === 0 ? 'No charge' : money(p.delivery.price)}`],
  ['Total', p.payable ? money(p.total) : 'To be confirmed'],
  ['Name', o.name], ['Email', o.email], ['Phone', o.phone],
  ['Address', [o.address, o.address2, [o.postcode, o.city].filter(Boolean).join(' '), o.region, o.country].filter(Boolean).join('\n')],
  ['Measurements, cm', Object.entries(o.measurements).map(([k, v]) => `${k} ${v}`).join(', ')],
  ['Note', o.note],
];

export const letters = {
  orderToHouse: (id: string, o: Order, p: Priced, paid: boolean): Letter => ({
    subject: `${paid ? 'Paid order' : 'Order request'} ${id}, ${o.name}`,
    ...sheet(paid ? 'A paid order' : 'An order request', paid ? 'Payment has been captured by PayPal.' : 'Nothing has been charged. The client is waiting for prices and a delivery date.', orderRows(id, o, p)),
  }),
  orderToClient: (id: string, o: Order, p: Priced, paid: boolean): Letter => ({
    subject: paid ? `Your order ${id}` : `We have your order request, ${id}`,
    ...sheet(paid ? 'Thank you. Your order is in.' : 'We have your order.',
      paid ? 'Your payment has been received. We’ll write to you before we cut, to confirm your size and the date.' : 'Nothing has been charged. We’ll answer with the price and a delivery date, and begin once you say yes.',
      orderRows(id, o, p), house.email ? `Anything to change? Reply to this letter, or write to ${house.email}.` : ''),
  }),
  enquiry: (e: Enquiry): Letter => ({
    subject: `${e.topic || 'Message'} from ${e.name}`,
    ...sheet(e.topic || 'A message', 'Sent from the website. Reply to this letter to answer the client directly.', [
      ['Name', e.name], ['Email', e.email], ['Phone', e.phone], ['Country', e.country], ['Gown', e.gown], ['Occasion', e.occasion], ['Needed by', e.date], ['Budget', e.budget], ['Message', e.message],
    ]),
  }),
};
