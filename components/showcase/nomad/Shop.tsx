"use client";

// The shop: collections, categories, filters (group, men / women / unisex, colour, size, availability, price),
// sorting and the product grid.
// Filters live in the URL so a filtered view can be shared or reloaded.

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { CATEGORIES, COLLECTIONS, PRODUCTS, aed, type Category, type CollectionId, type Product } from "@/lib/showcase/nomad";
import { useDialog } from "../kit/hooks";
import { Icon, ProductCard, totalStock } from "./Chrome";

const SORTS = [
  { id: "featured", name: "Featured" },
  { id: "new", name: "Newest" },
  { id: "low", name: "Price, low to high" },
  { id: "high", name: "Price, high to low" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

const COLOURS = [
  { id: "black", name: "Black", hex: "#141414" },
  { id: "charcoal", name: "Charcoal", hex: "#3B3631" },
  { id: "sand", name: "Sand", hex: "#C8B696" },
  { id: "bone", name: "Bone", hex: "#E7DFD2" },
  { id: "olive", name: "Olive", hex: "#6B6A4C" },
  { id: "espresso", name: "Espresso", hex: "#412311" },
];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One size"];
const PRICE_MAX = 2500;
const GROUPS = [
  { id: "apparel", name: "Apparel" },
  { id: "accessories", name: "Accessories" },
  { id: "bags", name: "Bags" },
  { id: "footwear", name: "Footwear" },
] as const;
const FOR = [
  { id: "men", name: "Men" },
  { id: "women", name: "Women" },
  { id: "unisex", name: "Unisex" },
] as const;

const hasSize = (p: Product, size: string) => p.colours.some((c) => (c.stock[size] ?? 0) > 0);

export default function Shop() {
  const q = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const cat = (q.get("c") as Category | null) ?? null;
  const sort = (q.get("sort") as Sort | null) ?? "featured";
  const colourParam = q.get("colour") ?? "";
  const sizeParam = q.get("size") ?? "";
  const colours = useMemo(() => colourParam.split(",").filter(Boolean), [colourParam]);
  const sizes = useMemo(() => sizeParam.split(",").filter(Boolean), [sizeParam]);
  const inStock = q.get("stock") === "1";
  const max = Number(q.get("max")) || PRICE_MAX;
  const col = (q.get("col") as CollectionId | null) ?? null;
  const group = q.get("g");
  const forWho = q.get("for");
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const panel = useDialog(open, close);

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(q.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    }
    const s = next.toString();
    router.replace(s ? `${path}?${s}` : path, { scroll: false });
  };
  const toggle = (key: string, list: string[], v: string) => set({ [key]: (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]).join(",") || null });

  const list = useMemo(() => {
    let r = PRODUCTS.filter((p) => (!cat || p.category === cat) && p.price <= max);
    if (col) r = r.filter((p) => p.collections?.includes(col));
    if (group) r = r.filter((p) => p.group === group);
    // men's and women's views include the unisex pieces, as they would in a store
    if (forWho) r = r.filter((p) => (forWho === "unisex" ? p.gender === "unisex" : p.gender === forWho || p.gender === "unisex"));
    if (colours.length) r = r.filter((p) => p.colours.some((c) => colours.includes(c.id)));
    if (sizes.length) r = r.filter((p) => sizes.some((sz) => hasSize(p, sz)));
    if (inStock) r = r.filter((p) => totalStock(p) > 0);
    const by = [...r];
    if (sort === "new") by.sort((a, b) => a.added - b.added);
    if (sort === "low") by.sort((a, b) => a.price - b.price);
    if (sort === "high") by.sort((a, b) => b.price - a.price);
    return by;
  }, [cat, max, colours, sizes, inStock, sort, col, group, forWho]);

  const chips = [
    ...(group ? [{ label: GROUPS.find((x) => x.id === group)?.name ?? group, clear: () => set({ g: null }) }] : []),
    ...(forWho ? [{ label: FOR.find((x) => x.id === forWho)?.name ?? forWho, clear: () => set({ for: null }) }] : []),
    ...colours.map((c) => ({ label: COLOURS.find((x) => x.id === c)?.name ?? c, clear: () => toggle("colour", colours, c) })),
    ...sizes.map((sz) => ({ label: sz, clear: () => toggle("size", sizes, sz) })),
    ...(inStock ? [{ label: "In stock", clear: () => set({ stock: null }) }] : []),
    ...(max < PRICE_MAX ? [{ label: `Up to ${aed(max)}`, clear: () => set({ max: null }) }] : []),
  ];
  const current = CATEGORIES.find((c) => c.id === cat);
  const collection = COLLECTIONS.find((c) => c.id === col);

  const filters = (
    <div className="du-filters">
      <fieldset>
        <legend className="du-label">Shop</legend>
        <div className="du-sizes du-sizes-sm">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => set({ g: group === g.id ? null : g.id })}>
              {g.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="du-label">For</legend>
        <div className="du-sizes du-sizes-sm">
          {FOR.map((g) => (
            <button key={g.id} type="button" aria-pressed={forWho === g.id} onClick={() => set({ for: forWho === g.id ? null : g.id })}>
              {g.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="du-label">Colour</legend>
        <div className="du-filter-colours">
          {COLOURS.map((c) => (
            <button key={c.id} type="button" aria-pressed={colours.includes(c.id)} onClick={() => toggle("colour", colours, c.id)}>
              <i style={{ background: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="du-label">Size</legend>
        <div className="du-sizes du-sizes-sm">
          {SIZES.map((sz) => (
            <button key={sz} type="button" aria-pressed={sizes.includes(sz)} onClick={() => toggle("size", sizes, sz)}>
              {sz}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="du-label">Price</legend>
        <label className="du-range">
          <span>Up to {aed(max)}</span>
          <input type="range" min={150} max={PRICE_MAX} step={50} value={max} onChange={(e) => set({ max: Number(e.target.value) >= PRICE_MAX ? null : e.target.value })} aria-label="Highest price" />
        </label>
      </fieldset>
      <label className="du-check">
        <input type="checkbox" checked={inStock} onChange={(e) => set({ stock: e.target.checked ? "1" : null })} />
        <span>Only show what is in stock</span>
      </label>
    </div>
  );

  return (
    <div className="du-shop">
      <header className="du-shop-head">
        <p className="du-label">{current || collection ? "Shop" : "The collection"}</p>
        <h1 className="du-h2">{current ? current.name : collection ? collection.name : "Everything"}</h1>
        <p className="du-lead">{current ? current.line : collection ? collection.line : "The collection for the long way round, in black, charcoal, sand, bone and olive."}</p>
        <nav className="du-col-tabs" aria-label="Collections">
          {COLLECTIONS.map((c) => (
            <button key={c.id} type="button" aria-pressed={col === c.id} onClick={() => set({ col: col === c.id ? null : c.id })}>
              {c.name}
            </button>
          ))}
        </nav>
        <nav className="du-cat-tabs" aria-label="Categories">
          <button type="button" aria-pressed={!cat} onClick={() => set({ c: null })}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => set({ c: c.id })}>
              {c.name}
            </button>
          ))}
        </nav>
      </header>

      <div className="du-shop-bar">
        <button type="button" className="du-shop-filter-btn" onClick={() => setOpen(true)} aria-expanded={open}>
          Filter{chips.length ? ` (${chips.length})` : ""}
        </button>
        <p className="du-shop-count" aria-live="polite">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
        <label className="du-sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => set({ sort: e.target.value === "featured" ? null : e.target.value })}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {chips.length > 0 && (
        <div className="du-chips">
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={c.clear} aria-label={`Remove filter: ${c.label}`}>
              {c.label}
              <Icon name="close" />
            </button>
          ))}
          <button type="button" className="du-link-btn" onClick={() => set({ colour: null, size: null, stock: null, max: null, g: null, for: null })}>
            Clear all
          </button>
        </div>
      )}

      <div className="du-shop-body">
        <aside className="du-shop-side" aria-label="Filters">
          {filters}
        </aside>
        <div>
          {list.length ? (
            <div className="du-grid-3">
              {list.map((p, i) => (
                <ProductCard key={p.slug} p={p} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="du-empty">
              <p>Nothing matches those filters.</p>
              <button type="button" className="du-btn du-btn-ghost" onClick={() => set({ colour: null, size: null, stock: null, max: null, g: null, for: null, col: null })}>
                Clear the filters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={`du-layer${open ? " is-open" : ""}`} aria-hidden={!open}>
        <button type="button" className="du-scrim" tabIndex={-1} aria-label="Close filters" onClick={close} />
        <div className="du-drawer du-filter-drawer" role="dialog" aria-modal="true" aria-label="Filters" ref={panel}>
          <div className="du-drawer-head">
            <h2>Filter</h2>
            <button type="button" className="du-icon-btn" onClick={close} aria-label="Close filters" data-autofocus>
              <Icon name="close" />
            </button>
          </div>
          <div className="du-drawer-body">{filters}</div>
          <div className="du-drawer-foot">
            <button type="button" className="du-btn du-btn-full" onClick={close}>
              Show {list.length} {list.length === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
