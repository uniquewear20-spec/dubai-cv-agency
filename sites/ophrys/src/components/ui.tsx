import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { iconSvg, type IconName } from '../lib/icons';
import type { CatalogueItem } from '../lib/gowns';
import { house } from '../data/house';
import { loadCatalogue } from '../lib/store';

export const Icon = ({ name, size }: { name: IconName; size?: number }) => (
  <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: iconSvg(name, size) }} />
);

export const money = (amount: number) =>
  new Intl.NumberFormat(house.locale, { style: 'currency', currency: house.currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
export const priceLabel = (price: number | null) => (price === null ? 'Price on request' : money(price));

/** The catalogue, with the two states around it: on its way, and failed. */
export function useCatalogue() {
  const [items, setItems] = useState<CatalogueItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = () => { setFailed(false); loadCatalogue().then(setItems, () => setFailed(true)); };
  useEffect(load, []);
  return { items, failed, retry: load };
}
export const CatalogueFailed = ({ retry }: { retry: () => void }) => (
  <p class="note note--bad" role="alert">The gowns didn’t load. Check your connection, then <button class="link" onClick={retry}>try again</button>.</p>
);

/** A native dialog that plays its leaving animation before it closes. */
export function Sheet({ kind = '', label, onClose, children }: { kind?: string; label: string; onClose: () => void; children: (close: () => void) => ComponentChildren }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => {
    const box = ref.current;
    if (!box || box.hasAttribute('data-leaving')) return;
    box.setAttribute('data-leaving', '');
    const done = () => { box.close(); onClose(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    box.addEventListener('animationend', done, { once: true });
    setTimeout(() => box.open && done(), 600);
  };
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} class={`sheet ${kind}`} aria-label={label} data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === ref.current) close(); }}>
      {children(close)}
    </dialog>
  );
}

export function Sizes({ sizes, own, value, onChange, name }: { sizes: string[]; own: boolean; value: string; onChange: (size: string) => void; name: string }) {
  return (
    <div class="sizes" role="radiogroup" aria-label="Size">
      {sizes.map((s) => (
        <label key={s}><input type="radio" name={name} checked={value === s} onChange={() => onChange(s)} /><span>{s}</span></label>
      ))}
      {own && (
        <label class="own"><input type="radio" name={name} checked={value === 'Made to measure'} onChange={() => onChange('Made to measure')} /><span>Made to measure</span></label>
      )}
    </div>
  );
}

type FieldProps = { label: string; name: string; error?: string; help?: string; as?: 'input' | 'textarea' | 'select'; children?: ComponentChildren; [attribute: string]: unknown };
export function Field({ label, name, error, help, as: Tag = 'input', children, ...rest }: FieldProps) {
  const hint = [error && `${name}-error`, help && `${name}-help`].filter(Boolean).join(' ') || undefined;
  return (
    <div class="field">
      <label for={name}>{label}</label>
      <Tag id={name} name={name} aria-invalid={error ? 'true' : undefined} aria-describedby={hint} {...rest}>{children}</Tag>
      {help && <small id={`${name}-help`}>{help}</small>}
      {error && <span class="wrong" id={`${name}-error`}>{error}</span>}
    </div>
  );
}
