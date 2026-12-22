import { bag, totals } from '../lib/store';
import { BagLine } from './Panels';
import { CatalogueFailed, money, useCatalogue } from './ui';
import { to } from '../lib/paths';

export default function Bag() {
  const { items, failed, retry } = useCatalogue();
  const lines = bag.value;
  if (failed) return <CatalogueFailed retry={retry} />;
  if (!lines.length) return (
    <div class="empty"><p class="d3">Nothing here yet.</p><p class="soft">Choose a gown and a size, and it will wait for you here.</p><a class="btn" href={to('/gowns')}>See the gowns</a></div>
  );
  if (!items) return <div class="waiting" role="status"><span class="visually-hidden">Opening your bag</span>{lines.map((l) => <div key={l.slug + l.size} />)}</div>;
  const sum = totals(lines, items);
  return (
    <div class="desk">
      <ul>{lines.map((l) => { const item = items.find((i) => i.slug === l.slug); return item && <BagLine key={l.slug + l.size} line={l} item={item} level="h2" />; })}</ul>
      <aside class="desk__sum">
        <h2 class="d3">Summary</h2>
        <div class="sum"><span>Gowns</span><span>{sum.subtotal ? money(sum.subtotal) : 'On request'}</span></div>
        {sum.subtotal > 0 && sum.unpriced > 0 && <div class="sum"><span>{sum.unpriced} without a price yet</span><span>On request</span></div>}
        <div class="sum"><span>Delivery</span><span>Chosen at checkout</span></div>
        <div class="sum sum--total"><span>Total</span><span>{sum.unpriced ? 'We confirm it with you' : money(sum.subtotal)}</span></div>
        {sum.unpriced > 0 && <p class="small soft">You won’t pay anything today. We answer with the price of each gown and a delivery date.</p>}
        <a class="btn btn--full btn--wide" href={to('/checkout')}>Go to checkout</a>
        <a class="link" href={to('/gowns')}>Keep looking</a>
      </aside>
    </div>
  );
}
