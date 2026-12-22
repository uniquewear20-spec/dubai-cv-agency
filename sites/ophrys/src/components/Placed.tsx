import { useEffect, useState } from 'preact/hooks';
import { bag, MADE_TO_MEASURE, orders, type PlacedOrder } from '../lib/store';
import { house } from '../data/house';
import { concept, maker } from '../lib/concept';
import { useCatalogue } from './ui';
import { to } from '../lib/paths';

/** The page after an order. It says exactly what happened, including when nothing was sent. */
export default function Placed() {
  const { items } = useCatalogue();
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('id');
    const paying = sessionStorage.getItem('ophrys.paying');
    if (paying) {
      const p = JSON.parse(paying) as PlacedOrder;
      if (p.id === id) { sessionStorage.removeItem('ophrys.paying'); orders.value = [p, ...orders.value.filter((o) => o.id !== p.id)]; bag.value = []; }
    }
    setOrder(orders.value.find((o) => o.id === id) ?? null);
  }, []);
  if (order === undefined) return null;
  if (!order) return <div class="empty"><h1 class="d2">We can’t find that order on this device.</h1><p class="soft">If you ordered on another phone or computer, look for our letter in your email.</p><a class="btn" href={to('/contact')}>Write to us</a></div>;
  const said = {
    paid: { title: 'Thank you. Your gown has begun.', text: 'Your payment is in. We’ll write to you before we cut, to confirm your size and the delivery date.' },
    request: { title: 'We have your order.', text: 'Nothing has been charged. We’ll write back with the price and a delivery date, and begin once you agree.' },
    preview: concept
      ? { title: 'This is where an order would land.', text: 'Ophrys is a concept house by Zenith Dubai, so nothing was ordered, charged or sent. What you typed never left your browser.' }
      : { title: 'This is where your client will land.', text: 'You’re looking at a preview, so no payment was taken and nothing was sent. Real orders start working once the house’s email and PayPal are connected.' },
  }[order.mode];
  return (
    <div class="placed">
      <h1 class="d1">{said.title}</h1>
      <p class="lead">{said.text}</p>
      <dl><div><dt>Order</dt><dd>{order.id}</dd></div><div><dt>Placed</dt><dd>{new Date(order.placed).toLocaleDateString(house.locale, { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div></dl>
      <ul class="placed__gowns">{order.lines.map((l) => { const i = items?.find((x) => x.slug === l.slug); return i && <li key={l.slug + l.size}><a href={to(`/gowns/${i.slug}`)}><img src={i.image} alt="" width="300" height="400" /><h2 class="d4">{i.name}</h2><p class="soft small">{l.size === MADE_TO_MEASURE ? l.size : `Size ${l.size}`}{l.qty > 1 ? `, ${l.qty}` : ''}</p></a></li>; })}</ul>
      <h2 class="d3">What happens next</h2>
      <ol class="steps">
        <li><h3>We write to you</h3><p>With {order.mode === 'paid' ? 'your size and the date' : 'the price, the delivery date'} and any question we have.</p></li>
        <li><h3>We measure</h3><p>By video or in person, unless you’ve sent your measurements already.</p></li>
        <li><h3>We sew</h3><p>First in plain calico, so that every change is made before the silk is cut.</p></li>
        <li><h3>It reaches you</h3><p>By insured courier, or by hand at a last fitting.</p></li>
      </ol>
      <p class="placed__on"><a class="btn" href={to('/gowns')}>Back to the gowns</a>{concept && <a class="btn btn--full" href={maker.start} data-astro-reload>I’d like a website like this</a>}</p>
    </div>
  );
}
