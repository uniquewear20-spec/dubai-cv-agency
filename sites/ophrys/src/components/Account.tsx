import { useState } from 'preact/hooks';
import { house, measurements } from '../data/house';
import { measures, orders, wishlist } from '../lib/store';
import { Field, useCatalogue } from './ui';
import { to } from '../lib/paths';

export default function Account() {
  const { items } = useCatalogue();
  const [draft, setDraft] = useState(measures.value);
  const [saved, setSaved] = useState(false);
  return (
    <div class="account">
      <section><h2 class="d3">Your measurements</h2>
        <p class="soft">In centimetres. We use them when you choose “Made to measure”. <a class="link" href={to('/services#sizes')}>How to measure</a></p>
        <form onSubmit={(e) => { e.preventDefault(); measures.value = Object.fromEntries(Object.entries(draft).filter(([, v]) => v)); setSaved(true); }}>
          <div class="two">{measurements.map((m) => <Field key={m.id} label={m.label} name={m.id} help={m.help} inputmode="decimal" value={draft[m.id] ?? ''} onInput={(e: InputEvent) => { setSaved(false); setDraft({ ...draft, [m.id]: (e.target as HTMLInputElement).value.replace(',', '.').replace(/[^\d.]/g, '').slice(0, 6) }); }} />)}</div>
          <div class="account__do"><button class="btn btn--full">Save measurements</button><span role="status" class="soft">{saved ? 'Measurements saved' : ''}</span></div>
        </form>
      </section>
      <section><h2 class="d3">Your orders</h2>
        {orders.value.length === 0 ? <p class="soft">Orders placed on this device will be listed here.</p> : (
          <ul class="history">{orders.value.map((o) => (
            <li key={o.id}><a href={to(`/order?id=${o.id}`)}><strong>{o.id}</strong><span class="soft">{new Date(o.placed).toLocaleDateString(house.locale, { day: 'numeric', month: 'long', year: 'numeric' })}</span><span>{o.lines.map((l) => items?.find((i) => i.slug === l.slug)?.name ?? '').filter(Boolean).join(', ')}</span><span class="soft">{{ paid: 'Paid', request: 'Waiting for our answer', preview: 'Preview, not sent' }[o.mode]}</span></a></li>))}</ul>)}
      </section>
      <section><h2 class="d3">Your wishlist</h2><p class="soft">{wishlist.value.length ? `${wishlist.value.length} ${wishlist.value.length === 1 ? 'gown' : 'gowns'} saved.` : 'Nothing saved yet.'} <a class="link" href={to('/wishlist')}>Open your wishlist</a></p></section>
      <p class="small soft account__note">All of this is kept in this browser and nowhere else, so there is no password. Clear your browser’s data and it’s gone.</p>
    </div>
  );
}
