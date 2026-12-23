/** Filtering, sorting and the picture size on /gowns. Every choice is kept in the address, so a view can be shared or bookmarked. */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function shop(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string, from: ParentNode = document) => from.querySelector<T>(s)!;
  const grid = $('[data-grid]', root);
  const cards = [...grid.querySelectorAll<HTMLElement>('[data-card]')];
  const dialog = $<HTMLDialogElement>('#filters');
  const boxes = [...dialog.querySelectorAll<HTMLInputElement>('input[type=checkbox]')];
  const sort = $<HTMLSelectElement>('[data-sort]', root);
  const groups = [...new Set(boxes.map((b) => b.name))];
  const url = new URL(location.href);

  // read the address
  for (const b of boxes) b.checked = url.searchParams.getAll(b.name).includes(b.value);
  sort.value = url.searchParams.get('sort') ?? 'house'; if (!sort.value) sort.value = 'house';

  const chosen = (name: string) => boxes.filter((b) => b.name === name && b.checked).map((b) => b.value);
  const inBand = (price: string, band: string) => {
    if (band === 'request') return price === '';
    if (price === '') return false;
    const [from, to] = band.split('-'); return +price >= +from && (!to || +price <= +to);
  };
  const has = (card: HTMLElement, group: string, value: string) =>
    group === 'price' ? inBand(card.dataset.price!, value) : card.dataset[group]!.split('|').includes(value);
  const fits = (card: HTMLElement, except?: string) =>
    groups.every((g) => { if (g === except) return true; const want = chosen(g); return !want.length || want.some((v) => has(card, g, v)); });

  const order: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    house: (a, b) => +a.dataset.order! - +b.dataset.order!,
    new: (a, b) => +b.dataset.added! - +a.dataset.added! || +a.dataset.order! - +b.dataset.order!,
    name: (a, b) => a.dataset.name!.localeCompare(b.dataset.name!),
    low: (a, b) => (a.dataset.price ? +a.dataset.price : Infinity) - (b.dataset.price ? +b.dataset.price : Infinity) || +a.dataset.order! - +b.dataset.order!,
    high: (a, b) => (b.dataset.price ? +b.dataset.price : -1) - (a.dataset.price ? +a.dataset.price : -1) || +a.dataset.order! - +b.dataset.order!,
  };

  const paint = () => {
    const shown = cards.filter((c) => fits(c));
    for (const c of cards) c.hidden = !shown.includes(c);
    grid.append(...[...cards].sort(order[sort.value]));

    const words = `${shown.length} ${shown.length === 1 ? 'gown' : 'gowns'}`;
    $('[data-result]', root).textContent = words;
    $('[data-show]', dialog).textContent = shown.length ? `Show ${words}` : 'No gown fits all of that';
    $('[data-none]', root).hidden = shown.length > 0;

    // how many gowns each option would leave, given everything else that is chosen
    for (const b of boxes) {
      const n = cards.filter((c) => fits(c, b.name) && has(c, b.name, b.value)).length;
      b.closest('label')!.querySelector('[data-n]')!.textContent = String(n);
      b.disabled = n === 0 && !b.checked;
    }
    const active = boxes.filter((b) => b.checked);
    const badge = $('[data-active]', root); badge.hidden = !active.length; badge.textContent = String(active.length);
    const chips = $('[data-chips]', root); chips.hidden = !active.length;
    chips.replaceChildren(...active.map((b) => {
      const chip = document.createElement('button'); chip.className = 'chip'; chip.textContent = b.dataset.label!; chip.setAttribute('aria-label', `Remove filter: ${b.dataset.label}`);
      chip.insertAdjacentHTML('beforeend', '<svg class="icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>');
      chip.onclick = () => { b.checked = false; change(); }; return chip;
    }));

    const next = new URL(location.pathname, location.origin);
    for (const b of active) next.searchParams.append(b.name, b.value);
    if (sort.value !== 'house') next.searchParams.set('sort', sort.value);
    history.replaceState(history.state, '', next);
  };

  /** Cards glide to their new places where the browser can do it, and simply move where it can't. */
  const change = () => {
    const start = (document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } }).startViewTransition;
    if (!start || calm() || dialog.open) return paint();
    const near = cards.filter((c) => { const r = c.getBoundingClientRect(); return !c.hidden && r.bottom > -200 && r.top < innerHeight + 200; });
    near.forEach((c) => { c.style.viewTransitionName = `card-${c.dataset.card}`; });
    document.documentElement.dataset.sorting = '';
    start.call(document, paint).finished.finally(() => { cards.forEach((c) => { c.style.viewTransitionName = ''; }); delete document.documentElement.dataset.sorting; });
  };

  const close = () => { dialog.setAttribute('data-leaving', ''); const end = () => { dialog.removeAttribute('data-leaving'); if (dialog.open) dialog.close(); }; calm() ? end() : setTimeout(end, 360); $('[data-filters-open]', root).setAttribute('aria-expanded', 'false'); };
  $('[data-filters-open]', root).onclick = (e) => { dialog.showModal(); (e.currentTarget as HTMLElement).setAttribute('aria-expanded', 'true'); };
  dialog.querySelectorAll<HTMLElement>('[data-filters-close]').forEach((b) => { b.onclick = close; });
  dialog.oncancel = (e) => { e.preventDefault(); close(); };
  dialog.onclick = (e) => { if (e.target === dialog) close(); };
  dialog.onchange = change; sort.onchange = change;
  document.querySelectorAll<HTMLElement>('[data-clear]').forEach((b) => { b.onclick = () => { boxes.forEach((x) => { x.checked = false; }); change(); }; });
  root.querySelectorAll<HTMLElement>('[data-view-mode]').forEach((b) => {
    b.onclick = () => { grid.dataset.mode = b.dataset.viewMode!; root.querySelectorAll('[data-view-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); };
  });
  paint();
}
