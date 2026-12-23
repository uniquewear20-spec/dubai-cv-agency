/** Everything that opens on top of a page: the bag, the search and the quick look. Lives across page changes. */
import { useMemo, useState } from 'preact/hooks';
import { addToBag, bag, bagCount, panel, setQty, totals, MADE_TO_MEASURE, type Line } from '../lib/store';
import { collections } from '../data/collections';
import { CatalogueFailed, Icon, Sheet, Sizes, money, priceLabel, useCatalogue } from './ui';
import { to } from '../lib/paths';

const shut = () => { panel.value = null; };

export function BagLine({ line, item, level: Name = 'h3' }: { line: Line; item: { slug: string; name: string; thumb: string; price: number | null }; level?: 'h2' | 'h3' }) {
  return (
    <li class="line">
      <a href={to(`/gowns/${item.slug}`)} onClick={shut} tabIndex={-1} aria-hidden="true"><img src={item.thumb} alt="" width="96" height="128" loading="lazy" /></a>
      <div>
        <div class="line__row"><Name><a href={to(`/gowns/${item.slug}`)} onClick={shut}>{item.name}</a></Name><span>{item.price === null ? 'On request' : money(item.price * line.qty)}</span></div>
        <p class="small soft">{line.size === MADE_TO_MEASURE ? line.size : `Size ${line.size}`}</p>
        <div class="line__row" style={{ marginTop: 10 }}>
          <span class="qty">
            <button class="round" aria-label={`One fewer ${item.name}`} onClick={() => setQty(line, line.qty - 1)}><Icon name="minus" size={18} /></button>
            <output>{line.qty}</output>
            <button class="round" aria-label={`One more ${item.name}`} onClick={() => setQty(line, line.qty + 1)}><Icon name="plus" size={18} /></button>
          </span>
          <button class="link small" onClick={() => setQty(line, 0)}>Remove</button>
        </div>
      </div>
    </li>
  );
}

function Bag() {
  const { items, failed, retry } = useCatalogue();
  const lines = bag.value;
  const sum = totals(lines, items ?? []);
  return (
    <Sheet label="Your bag" onClose={shut}>
      {(close) => (
        <div class="sheet__in">
          <div class="sheet__top"><h2 class="d3">Your bag</h2><button class="round" aria-label="Close" onClick={close}><Icon name="close" /></button></div>
          <div class="sheet__scroll">
            {failed && <CatalogueFailed retry={retry} />}
            {!lines.length && <div style={{ paddingTop: 40 }}><p class="lead">Nothing here yet.</p><p class="soft" style={{ margin: '10px 0 26px' }}>Choose a gown and a size, and it will wait for you here.</p><a class="btn" href={to('/gowns')} onClick={shut}>See the gowns</a></div>}
            {items && <ul>{lines.map((l) => { const item = items.find((i) => i.slug === l.slug); return item && <BagLine key={l.slug + l.size} line={l} item={item} />; })}</ul>}
          </div>
          {lines.length > 0 && items && (
            <div class="sheet__foot">
              <div class="sum sum--total"><span>Subtotal</span><span>{sum.unpriced && !sum.subtotal ? 'On request' : money(sum.subtotal)}</span></div>
              <p class="small soft">{sum.unpriced ? 'We confirm the price of each gown with you before you pay anything.' : 'Delivery is chosen at checkout.'}</p>
              <a class="btn btn--full btn--wide" href={to('/checkout')} onClick={shut}>Go to checkout</a>
              <a class="link small" style={{ justifySelf: 'center' }} href={to('/bag')} onClick={shut}>Open the full bag</a>
            </div>
          )}
        </div>
      )}
    </Sheet>
  );
}

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function Search() {
  const { items, failed, retry } = useCatalogue();
  const [query, setQuery] = useState('');
  const words = plain(query).split(/\s+/).filter(Boolean);
  const hits = useMemo(() => {
    if (!items || !words.length) return [];
    return items
      .map((i) => {
        const name = plain(i.name), rest = plain([i.common, i.line, i.collectionName, i.kind, i.silhouette, ...i.colours].join(' '));
        return { i, score: words.every((w) => name.includes(w) || rest.includes(w)) ? (name.startsWith(words[0]) ? 3 : 0) + (name.includes(words[0]) ? 2 : 0) + 1 : 0 };
      })
      .filter((h) => h.score).sort((a, b) => b.score - a.score).map((h) => h.i);
  }, [items, query]);
  return (
    <Sheet kind="sheet--top" label="Search" onClose={shut}>
      {(close) => (
        <div class="sheet__in">
          <div class="sheet__top" style={{ paddingInline: 'var(--edge)' }}>
            <form class="seek" style={{ flex: 1 }} role="search" onSubmit={(e) => e.preventDefault()}>
              <Icon name="search" /><label class="visually-hidden" for="seek">Search the gowns</label>
              <input id="seek" type="search" autofocus autocomplete="off" placeholder="A flower, a colour, a shape" value={query} onInput={(e) => setQuery(e.currentTarget.value)} />
              <button type="button" class="round" aria-label="Close" onClick={close}><Icon name="close" /></button>
            </form>
          </div>
          <div class="sheet__scroll" style={{ paddingInline: 'var(--edge)' }}>
            {failed && <CatalogueFailed retry={retry} />}
            <p class="visually-hidden" role="status">{words.length ? `${hits.length} gowns found` : ''}</p>
            {!words.length && <div style={{ paddingTop: 30, display: 'flex', flexWrap: 'wrap', gap: '4px 30px' }}>{collections.map((c) => <a key={c.id} class="link d4" href={to(`/collections/${c.id}`)} onClick={shut}>{c.name}</a>)}</div>}
            {words.length > 0 && items && !hits.length && <p class="lead" style={{ paddingTop: 34 }}>No gown matches “{query.trim()}”. Try a colour, such as green, or a shape, such as mermaid.</p>}
            <div class="found">
              {hits.map((h) => (
                <a key={h.slug} href={to(`/gowns/${h.slug}`)} onClick={shut}>
                  <img src={h.thumb} alt="" width="240" height="320" loading="lazy" />
                  <h3 class="d4" style={{ marginTop: 12 }}>{h.name}</h3><p class="small soft">{h.common}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </Sheet>
  );
}

function Look({ slug }: { slug: string }) {
  const { items, failed, retry } = useCatalogue();
  const item = items?.find((i) => i.slug === slug);
  const [size, setSize] = useState('');
  const [asked, setAsked] = useState(false);
  return (
    <Sheet kind="sheet--look" label={item ? `A quick look at ${item.name}` : 'Quick look'} onClose={shut}>
      {(close) => (
        <div class="look">
          <button class="round" aria-label="Close" onClick={close}><Icon name="close" /></button>
          {item ? <img class="look__pic" src={item.image} alt={`${item.name}. ${item.line}`} /> : <div />}
          <div class="look__text">
            {failed && <CatalogueFailed retry={retry} />}
            {item && <>
              <div><h2 class="d2" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)' }}>{item.name}</h2><p class="soft">{item.common}, {item.collectionName}</p></div>
              <p class="lead">{item.line}</p>
              <p>{priceLabel(item.price)}</p>
              <Sizes sizes={item.sizes} own={item.madeToMeasure} value={size} name="look-size" onChange={(s) => { setSize(s); setAsked(false); }} />
              {asked && <p class="wrong" role="alert" style={{ color: '#b0352f' }}>Choose a size first.</p>}
              <button class="btn btn--full btn--wide" disabled={item.availability === 'Sold'} onClick={() => { if (!size) return setAsked(true); addToBag(slug, size); panel.value = 'bag'; }}>{item.availability === 'Sold' ? 'Sold' : 'Add to bag'}</button>
              <a class="link" style={{ alignSelf: 'flex-start' }} href={to(`/gowns/${slug}`)} onClick={shut}>See everything about {item.name}</a>
            </>}
          </div>
        </div>
      )}
    </Sheet>
  );
}

export default function Panels() {
  const open = panel.value;
  void bagCount.value;
  if (open === 'bag') return <Bag />;
  if (open === 'search') return <Search />;
  if (open && typeof open === 'object') return <Look key={open.look} slug={open.look} />;
  return null;
}
