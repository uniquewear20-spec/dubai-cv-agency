import { panel, toggleWish, wishlist } from '../lib/store';
import { CatalogueFailed, Icon, priceLabel, useCatalogue } from './ui';
import { to } from '../lib/paths';

export default function Wishlist() {
  const { items, failed, retry } = useCatalogue();
  if (failed) return <CatalogueFailed retry={retry} />;
  if (!wishlist.value.length) return <div class="empty"><p class="d3">You haven’t saved a gown yet.</p><p class="soft">Press the two sepals on any gown and it will be kept here, on this device.</p><a class="btn" href={to('/gowns')}>See the gowns</a></div>;
  if (!items) return <div class="waiting" role="status"><span class="visually-hidden">Opening your wishlist</span><div /><div /></div>;
  return (
    <div class="grid grid--wish">
      {wishlist.value.map((slug) => { const g = items.find((i) => i.slug === slug); return g && (
        <article class="card" key={slug}>
          <a href={to(`/gowns/${slug}`)}><div class="card__frame"><img src={g.image} alt={`${g.name}. ${g.line}`} width="600" height="800" /></div><div class="card__text"><h2 class="d4">{g.name}</h2><p>{g.common}</p><p class="price">{priceLabel(g.price)}</p></div></a>
          <button class="round card__wish wish" aria-pressed="true" aria-label={`Remove ${g.name} from your wishlist`} onClick={() => toggleWish(slug)}><Icon name="wish" /></button>
          <button class="btn btn--wide" disabled={g.availability === 'Sold'} onClick={() => { panel.value = { look: slug }; }}>{g.availability === 'Sold' ? 'Sold' : 'Choose a size'}</button>
        </article>); })}
    </div>
  );
}
