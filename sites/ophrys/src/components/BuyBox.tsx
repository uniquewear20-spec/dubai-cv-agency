import { useState } from 'preact/hooks';
import { addToBag, MADE_TO_MEASURE, measures, panel, toggleWish, wishlist } from '../lib/store';
import { Icon, Sizes, priceLabel } from './ui';
import { to } from '../lib/paths';

type Props = { slug: string; name: string; price: number | null; availability: string; sizes: string[]; madeToMeasure: boolean };

export default function BuyBox({ slug, name, price, availability, sizes, madeToMeasure }: Props) {
  const [size, setSize] = useState('');
  const [asked, setAsked] = useState(false);
  const [added, setAdded] = useState(false);
  const saved = wishlist.value.includes(slug);
  const sold = availability === 'Sold';
  const known = Object.values(measures.value).filter(Boolean).length;

  const add = () => {
    if (!size) return setAsked(true);
    addToBag(slug, size); setAdded(true);
    setTimeout(() => { panel.value = 'bag'; setAdded(false); }, 520);
  };

  return (
    <div class="buy">
      <p class="buy__price">{sold ? 'Sold' : priceLabel(price)}</p>
      {price === null && !sold && <p class="small soft">Add it to your bag and send the order. We answer with the price, and nothing is charged until you agree.</p>}
      {!sold && <>
        <div class="buy__label"><span id="size-label">Size, French</span><a class="link small" href={to('/services#sizes')}>Find my size</a></div>
        <Sizes sizes={sizes} own={madeToMeasure} value={size} name="size" onChange={(s) => { setSize(s); setAsked(false); }} />
        <p class="small" role="alert" style={{ minHeight: '1.5em' }}>{asked && <span class="buy__ask">Choose a size first.</span>}</p>
        {size === MADE_TO_MEASURE && (
          <p class="small soft buy__own"><Icon name="tape" size={22} /><span>{known ? <>We’ll use the {known} measurements you saved. <a class="link" href={to('/account')}>Change them</a></> : <>Five measurements are enough to begin. <a class="link" href={to('/account')}>Save yours now</a>, or we’ll ask for them after you order.</>}</span></p>
        )}
        <div class="buy__do">
          <button class={`btn btn--full ${added ? 'is-added' : ''}`} onClick={add}>{added ? 'In your bag' : 'Add to bag'}</button>
          <button class="round wish" aria-pressed={saved} aria-label={saved ? `Remove ${name} from your wishlist` : `Save ${name} to your wishlist`} onClick={() => toggleWish(slug)}><Icon name="wish" /></button>
        </div>
      </>}
      <a class="link" href={to(`/bespoke?gown=${slug}#enquire`)}>{sold ? 'Ask for one like it' : 'Change something about this gown'}</a>
    </div>
  );
}
