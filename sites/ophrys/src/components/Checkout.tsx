import { navigate } from 'astro:transitions/client';
import { useMemo, useRef, useState } from 'preact/hooks';
import { countries } from '../data/countries';
import { house, measurements } from '../data/house';
import { checkOrder, priceOrder, readOrder } from '../lib/order';
import { concept } from '../lib/concept';
import { post } from '../lib/post';
import { bag, MADE_TO_MEASURE, measures, orders } from '../lib/store';
import { CatalogueFailed, Field, money, useCatalogue } from './ui';
import { to } from '../lib/paths';

export default function Checkout() {
  const { items, failed, retry } = useCatalogue();
  const form = useRef<HTMLFormElement>(null);
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [delivery, setDelivery] = useState(house.delivery[0].id);
  const [busy, setBusy] = useState(false);
  const back = new URLSearchParams(location.search);
  const [notice, setNotice] = useState(back.has('cancelled') ? 'You left the payment page, so nothing was charged. Your bag is still here.' : back.has('failed') ? 'The payment didn’t go through. If your bank shows a charge, write to us before trying again.' : '');

  const lines = bag.value;
  const priced = useMemo(() => (items ? priceOrder({ lines, delivery }, items) : null), [items, lines, delivery]);
  if (failed) return <CatalogueFailed retry={retry} />;
  const alert = notice && <p class="note note--bad" role="alert" tabIndex={-1}>{notice}</p>;
  if (!lines.length) return <div class="empty">{alert}<p class="d3">Your bag is empty.</p><p class="soft">Add a gown first, then come back to order it.</p><a class="btn" href={to('/gowns')}>See the gowns</a></div>;
  if (!items || !priced) return <div class="waiting" role="status"><span class="visually-hidden">Opening the checkout</span><div /><div /></div>;

  const own = lines.some((l) => l.size === MADE_TO_MEASURE);
  const collect = () => {
    const data = Object.fromEntries(new FormData(form.current!));
    return { ...data, delivery, lines, measurements: own ? measures.value : {} };
  };
  const recheck = (e: Event) => { const name = (e.target as HTMLInputElement).name; if (wrong[name]) setWrong(({ [name]: _, ...rest }) => rest); };
  const place = async (e: SubmitEvent) => {
    e.preventDefault(); setNotice('');
    const raw = collect(), found = checkOrder(readOrder(raw), items);
    setWrong(found);
    if (Object.keys(found).length) { requestAnimationFrame(() => (form.current!.querySelector<HTMLElement>('[aria-invalid="true"]') ?? form.current!.querySelector<HTMLElement>('.note--bad'))?.focus()); return; }
    setBusy(true);
    const answer = await post('/api/checkout', raw);
    if (!answer.ok) { setBusy(false); setWrong(answer.errors ?? {}); setNotice(answer.message ?? 'Your order didn’t go through. Try again.'); return; }
    const placed = { id: answer.id!, placed: new Date().toISOString(), mode: answer.mode as 'paid' | 'request' | 'preview', lines };
    if (answer.url) { sessionStorage.setItem('ophrys.paying', JSON.stringify(placed)); location.href = answer.url; return; }
    orders.value = [placed, ...orders.value];
    await navigate(to(`/order?id=${answer.id}`)); bag.value = [];
  };
  const field = (name: string) => ({ name, error: wrong[name] });

  return (
    <form class="desk" ref={form} onSubmit={place} onInput={recheck} noValidate>
      <div class="desk__steps">
        {alert}
        <fieldset><legend class="d3">You</legend>
          <div class="two">
            <Field label="Full name" {...field('name')} autocomplete="name" />
            <Field label="Email" {...field('email')} type="email" autocomplete="email" inputmode="email" />
          </div>
          <Field label="Phone or WhatsApp, if you like" {...field('phone')} type="tel" autocomplete="tel" inputmode="tel" help="Useful for fittings. Include the country code." />
        </fieldset>

        <fieldset><legend class="d3">Delivery</legend>
          <div class="choices">
            {house.delivery.map((d) => (
              <label class="choice" key={d.id}><input type="radio" name="way" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                <span><strong>{d.label}</strong><br /><span class="small soft">{d.note}</span></span><span class="choice__price">{d.price === null ? 'Cost confirmed with you' : d.price === 0 ? 'No charge' : money(d.price)}</span></label>
            ))}
          </div>
          <Field label="Country" {...field('country')} as="select" autocomplete="country-name"><option value="">Choose</option>{countries.map((c) => <option key={c}>{c}</option>)}</Field>
          {delivery !== 'fitting' ? <>
            <Field label="Street and number" {...field('address')} autocomplete="address-line1" />
            <Field label="Apartment, floor or villa, if any" {...field('address2')} autocomplete="address-line2" />
            <div class="two"><Field label="City" {...field('city')} autocomplete="address-level2" /><Field label="Postcode, if you have one" {...field('postcode')} autocomplete="postal-code" /></div>
          </> : <Field label="City that suits you for a fitting" {...field('city')} autocomplete="address-level2" />}
        </fieldset>

        {own && (
          <fieldset><legend class="d3">Your measurements</legend>
            <p class="soft">In centimetres, over light clothes. Leave blank anything you’d like us to measure with you.</p>
            <div class="two">{measurements.map((m) => (
              <Field key={m.id} label={m.label} name={`m-${m.id}`} help={m.help} inputmode="decimal" value={measures.value[m.id] ?? ''}
                onInput={(e: InputEvent) => { measures.value = { ...measures.value, [m.id]: (e.target as HTMLInputElement).value.replace(',', '.').replace(/[^\d.]/g, '').slice(0, 6) }; }} />
            ))}</div>
          </fieldset>
        )}

        <fieldset><legend class="d3">Anything we should know</legend>
          <Field label="The occasion, the date, a change you’d like" {...field('note')} as="textarea" />
        </fieldset>
        <input class="trap" type="text" name="website" tabIndex={-1} autocomplete="off" aria-hidden="true" />
      </div>

      <aside class="desk__sum">
        <h2 class="d3">Your order</h2>
        <ul class="brief">{lines.map((l) => { const i = items.find((x) => x.slug === l.slug); return i && (
          <li key={l.slug + l.size}><img src={i.thumb} alt="" width="60" height="80" /><span><strong>{i.name}</strong><br /><span class="small soft">{l.size === MADE_TO_MEASURE ? l.size : `Size ${l.size}`}{l.qty > 1 ? `, ${l.qty} of them` : ''}</span></span><span>{i.price === null ? 'On request' : money(i.price * l.qty)}</span></li>); })}</ul>
        <a class="link small" href={to('/bag')}>Change your bag</a>
        <div class="sum"><span>Gowns</span><span>{priced.rows.every((r) => r.price === null) ? 'On request' : money(priced.subtotal)}</span></div>
        <div class="sum"><span>Delivery</span><span>{priced.delivery.price === null ? 'To be confirmed' : priced.delivery.price === 0 ? 'No charge' : money(priced.delivery.price)}</span></div>
        <div class="sum sum--total"><span>Total</span><span>{priced.payable ? money(priced.total) : 'We confirm it with you'}</span></div>
        {wrong.lines && <p class="note note--bad" role="alert" tabIndex={-1}>{wrong.lines}</p>}
        <button class="btn btn--full btn--wide" disabled={busy}>{busy ? 'One moment' : priced.payable ? `Pay ${money(priced.total)}` : 'Send the order'}</button>
        <p class="small soft">{priced.payable ? 'You pay on PayPal’s secure page, with a card or a PayPal account. We never see your card.' : concept ? 'Ophrys is a concept by Zenith Dubai, so you can try the whole order: nothing is charged and nothing is sent.' : 'You won’t pay anything now. We write back with the price and a delivery date, and begin only once you agree.'} <a class="link" href={to('/services#ordering')}>How ordering works</a></p>
      </aside>
    </form>
  );
}
