import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEnquiry, checkOrder, isEmail, isOrderNumber, orderNumber, priceOrder, readEnquiry, readOrder } from '../src/lib/order.ts';
import { escape, letters } from '../src/lib/server/letters.ts';
import { house } from '../src/data/house.ts';

const item = (slug, price, more = {}) => ({ slug, name: slug[0].toUpperCase() + slug.slice(1), price, sizes: ['36', '38'], madeToMeasure: true, availability: 'Made to order', ...more });
const items = [item('iris', null), item('tyto', 4200), item('agate', 1999.99), item('gone', 10, { availability: 'Sold' }), item('fixed', 10, { madeToMeasure: false })];
const good = { name: 'Nora', email: 'Nora@Example.com', country: 'France', address: '1 rue', city: 'Paris', delivery: 'courier', lines: [{ slug: 'tyto', size: '38', qty: 1 }] };
const check = (change) => checkOrder(readOrder({ ...good, ...change }), items);

test('a complete order passes, and the email is tidied', () => { assert.deepEqual(check({}), {}); assert.equal(readOrder(good).email, 'nora@example.com'); });
test('missing details are named one by one', () => { assert.deepEqual(Object.keys(checkOrder(readOrder({}), items)).sort(), ['address', 'city', 'country', 'delivery', 'email', 'lines', 'name']); });
test('a fitting needs no street', () => { assert.deepEqual(check({ delivery: 'fitting', address: '', city: '' }), {}); });
test('unknown, sold, wrong size and silly amounts are refused', () => {
  for (const lines of [[{ slug: 'nope', size: '38', qty: 1 }], [{ slug: 'gone', size: '38', qty: 1 }], [{ slug: 'tyto', size: '60', qty: 1 }], [{ slug: 'fixed', size: 'Made to measure', qty: 1 }], [{ slug: 'tyto', size: '38', qty: 0 }], [{ slug: 'tyto', size: '38', qty: 9 }], [{ slug: 'tyto', size: '38', qty: 'x' }], [null], []]) assert.ok(check({ lines }).lines, JSON.stringify(lines));
});
test('a price sent by the browser is ignored', () => { const o = readOrder({ ...good, lines: [{ slug: 'tyto', size: '38', qty: 1, price: 1 }] }); assert.equal(priceOrder(o, items).subtotal, 4200); });
test('money adds up in cents', () => { const p = priceOrder({ delivery: 'fitting', lines: [{ slug: 'agate', size: '36', qty: 3 }] }, items); assert.equal(p.total, 5999.97); assert.equal(p.payable, true); });
test('one gown without a price stops online payment', () => { assert.equal(priceOrder({ delivery: 'fitting', lines: [{ slug: 'agate', size: '36', qty: 1 }, { slug: 'iris', size: '36', qty: 1 }] }, items).payable, false); });
test('a delivery whose cost is unknown stops online payment', () => { assert.equal(house.delivery[0].price, null); assert.equal(priceOrder({ delivery: 'courier', lines: [{ slug: 'tyto', size: '38', qty: 1 }] }, items).payable, false); });
test('order numbers are dated and readable', () => { const n = orderNumber(new Date('2026-12-22T10:00:00Z'), () => 0.5); assert.equal(n.slice(0, 11), 'OPH-261222-'); assert.ok(isOrderNumber(n)); assert.ok(!isOrderNumber('OPH-261222-0O1I')); assert.ok(!isOrderNumber("OPH-261222-AAAA' OR 1")); });
test('emails', () => { for (const ok of ['a@b.co', 'first.last+x@sub.example.com']) assert.ok(isEmail(ok)); for (const no of ['', 'a', 'a@b', 'a b@c.com', 'a@b.c', '@b.com']) assert.ok(!isEmail(no), no); });
test('enquiries need a name, an email and a few words', () => { assert.deepEqual(Object.keys(checkEnquiry(readEnquiry({}))), ['name', 'email', 'message']); assert.deepEqual(checkEnquiry(readEnquiry({ name: 'N', email: 'n@example.com', message: 'Do you fit in Dubai?' })), {}); });
test('nothing a client types can become markup in a letter', () => {
  const o = readOrder({ ...good, name: '<img src=x onerror=alert(1)>', note: '"><script>' }); const l = letters.orderToHouse('OPH-261222-ABCD', o, priceOrder(o, items), false);
  assert.ok(!/<img|<script/.test(l.html)); assert.ok(l.html.includes('&lt;img')); assert.equal(escape(`<&"'>`), '&lt;&amp;&quot;&#39;&gt;');
  assert.ok(!/[\r\n]/.test(letters.enquiry(readEnquiry({ name: 'A\r\nBcc: x@y.z', topic: 'T' })).subject));
});
