"use client";

// The shop. Unfiltered, the range runs from first light to night under the sky of each hour; any filter or sorting gives one
// plain list. What is chosen lives in the address, so a filtered shop can be shared or reloaded.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, COLLECTIONS, HOURS, PIECES, SIZES, aed, categoryOf, unitsOf, type Category, type CollectionId, type HourId, type Piece, type Wearer } from "@/lib/showcase/nomad/pieces";
import { Card } from "./Chrome";
import { Sheet } from "./Sheet";
import { BASE, Icon, Pic } from "./ui";

const SORTS = [
  { id: "hour", name: "By the hour" },
  { id: "new", name: "Newest" },
  { id: "low", name: "Price, low to high" },
  { id: "high", name: "Price, high to low" },
] as const;
const COLOURS = [...new Map(PIECES.map((p) => [p.colour.id, p.colour])).values()];
const TOP = 2500;
const SHOES = ["39", "40", "41", "42", "43", "44", "45", "46"];

export type Preset = { title: string; line: string; wearer?: Wearer; col?: CollectionId; cats?: Category[]; picture?: string; focus?: string };

/** Pictures set between the hours: the campaign, and where it leads. */
const BETWEEN: Partial<Record<HourId, { view: string; text: string; href: string; link: string; focus?: string }>> = {
  noon: { view: "campaign-storm", text: "The Shamal Anorak, out in the wind it is named after.", href: `${BASE}/product/shamal-anorak/`, link: "See the anorak", focus: "64% 40%" },
  dusk: { view: "campaign-blue-hour", text: "Six uniforms, dressed head to foot.", href: `${BASE}/lookbook/`, link: "See the uniforms", focus: "40% 40%" },
};

export default function Shop({ preset }: { preset?: Preset }) {
  const q = useSearchParams();
  const [open, setOpen] = useState(false);
  const cat = q.get("c") as Category | null;
  const hour = q.get("hour") as HourId | null;
  const col = (q.get("col") as CollectionId | null) ?? preset?.col ?? null;
  const wearer = (q.get("for") as Wearer | null) ?? preset?.wearer ?? null;
  const colourQ = q.get("colour") ?? "";
  const sizeQ = q.get("size") ?? "";
  const colours = useMemo(() => colourQ.split(",").filter(Boolean), [colourQ]);
  const sizes = useMemo(() => sizeQ.split(",").filter(Boolean), [sizeQ]);
  const stock = q.get("stock") === "1";
  const max = Number(q.get("max")) || TOP;
  const sort = q.get("sort") ?? "hour";
  const set = (patch: Record<string, string | null>) => {
    const n = new URLSearchParams(q.toString());
    for (const [k, v] of Object.entries(patch)) if (v) n.set(k, v);
      else n.delete(k);
    const s = n.toString();
    // the address only: the shop is already here, so nothing is fetched and the page does not move
    window.history.replaceState(null, "", location.pathname + (s ? `?${s}` : ""));
  };
  const flip = (k: string, list: string[], v: string) => set({ [k]: (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]).join(",") || null });

  const list = useMemo(() => {
    const r = PIECES.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!preset?.cats || preset.cats.includes(p.category)) &&
        (!hour || p.hour === hour) &&
        (!col || p.collections.includes(col)) &&
        (!wearer || (wearer === "unisex" ? p.wearer === "unisex" : p.wearer === wearer || p.wearer === "unisex")) &&
        (!colours.length || colours.includes(p.colour.id)) &&
        (!sizes.length || sizes.some((s) => (p.stock[s] ?? 0) > 0)) &&
        (!stock || unitsOf(p) > 0) &&
        p.price <= max,
    );
    if (sort === "new") r.sort((a, b) => a.added - b.added);
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [cat, hour, col, wearer, colours, sizes, stock, max, sort, preset]);

  const chips = [
    ...(hour ? [{ label: HOURS.find((h) => h.id === hour)?.name ?? hour, off: () => set({ hour: null }) }] : []),
    ...(q.get("for") ? [{ label: wearer === "men" ? "Men" : wearer === "women" ? "Women" : "Unisex", off: () => set({ for: null }) }] : []),
    ...(q.get("col") ? [{ label: COLLECTIONS.find((c) => c.id === col)?.name ?? "", off: () => set({ col: null }) }] : []),
    ...colours.map((c) => ({ label: COLOURS.find((x) => x.id === c)?.name.replace(" and black", "") ?? c, off: () => flip("colour", colours, c) })),
    ...sizes.map((s) => ({ label: `Size ${s}`, off: () => flip("size", sizes, s) })),
    ...(stock ? [{ label: "In stock", off: () => set({ stock: null }) }] : []),
    ...(max < TOP ? [{ label: `Up to ${aed(max)}`, off: () => set({ max: null }) }] : []),
  ];
  const none = { hour: null, for: null, col: null, colour: null, size: null, stock: null, max: null, c: null };
  const current = cat ? categoryOf(cat) : null;
  const byHour = sort === "hour" && !chips.length && !cat;
  const title = current?.name ?? (hour ? HOURS.find((h) => h.id === hour)?.name : null) ?? preset?.title ?? "The range";
  const line = current?.line ?? (hour ? HOURS.find((h) => h.id === hour)?.line : null) ?? preset?.line ?? "Twenty-six pieces in the order a desert day asks for them.";
  const cats = CATEGORIES.filter((c) => !preset?.cats || preset.cats.includes(c.id));

  return (
    <div className="nm-shop">
      {preset?.picture ? (
        <header className="nm-shop-band">
          <Pic view={preset.picture} sizes="100vw" eager style={{ objectPosition: preset.focus }} />
          <div>
            <h1 className="nm-big">{title}</h1>
            <p>{line}</p>
          </div>
        </header>
      ) : (
        <header className="nm-head">
          <h1 className="nm-big">{title}</h1>
          <p className="nm-lead">{line}</p>
        </header>
      )}
      <div className="nm-shop-bar">
        <div className="nm-shop-cats" role="group" aria-label="Categories">
          <button type="button" aria-pressed={!cat} onClick={() => set({ c: null })}>
            All
          </button>
          {cats.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => set({ c: c.id })}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="nm-shop-tools">
          <button type="button" className="nm-link" onClick={() => setOpen(true)}>
            <Icon name="filter" />
            Filter and sort{chips.length ? ` (${chips.length})` : ""}
          </button>
        </div>
      </div>
      <div className="nm-shop-state">
        <p role="status">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
          {sort !== "hour" ? `, ${SORTS.find((s) => s.id === sort)?.name.toLowerCase()}` : ""}
        </p>
        {chips.map((c) => (
          <button key={c.label} type="button" className="nm-chip" onClick={c.off} aria-label={`Remove: ${c.label}`}>
            {c.label}
            <Icon name="close" />
          </button>
        ))}
        {chips.length > 1 && (
          <button type="button" className="nm-link" onClick={() => set(none)}>
            Clear all
          </button>
        )}
      </div>

      {byHour ? (
        HOURS.map((h) => {
          const here = list.filter((p) => p.hour === h.id).sort((a, b) => Number(b.slug === h.lead) - Number(a.slug === h.lead));
          const pic = preset ? undefined : BETWEEN[h.id];
          if (!here.length) return null;
          return (
            <section key={h.id} className="nm-shop-hour" style={{ "--s1": h.sky[0], "--s2": h.sky[1], "--s3": h.sky[2] } as React.CSSProperties} aria-label={h.name}>
              <header>
                <h2 className="nm-mid">{h.name}</h2>
                <p>{h.line}</p>
              </header>
              <Grid list={here} eager={h.id === "first-light"} />
              {pic && (
                <Link href={pic.href} className="nm-shop-between">
                  <Pic view={pic.view} sizes="100vw" alt="" style={{ objectPosition: pic.focus }} />
                  <span>
                    {pic.text} <b>{pic.link}</b>
                  </span>
                </Link>
              )}
            </section>
          );
        })
      ) : list.length ? (
        <section className="nm-shop-flat" aria-label="Pieces">
          <Grid list={list} eager own />
        </section>
      ) : (
        <div className="nm-none">
          <p className="nm-mid">Nothing in the range fits all of that.</p>
          <button type="button" className="nm-btn" onClick={() => set(none)}>
            Clear the filters
          </button>
        </div>
      )}

      <Sheet open={open} close={() => setOpen(false)} label="Filter and sort" kind="side">
        <div className="nm-panel-body nm-filters">
          <Group name="Sort">
            {SORTS.map((s) => (
              <Pick key={s.id} on={sort === s.id} go={() => set({ sort: s.id === "hour" ? null : s.id })}>
                {s.name}
              </Pick>
            ))}
          </Group>
          <Group name="Hour of the day">
            {HOURS.map((h) => (
              <Pick key={h.id} on={hour === h.id} go={() => set({ hour: hour === h.id ? null : h.id })}>
                <i style={{ background: `linear-gradient(${h.sky.join(",")})` }} />
                {h.name}
              </Pick>
            ))}
          </Group>
          {!preset?.wearer && (
            <Group name="For">
              {(["men", "women", "unisex"] as const).map((w) => (
                <Pick key={w} on={wearer === w} go={() => set({ for: wearer === w ? null : w })}>
                  {w === "men" ? "Men" : w === "women" ? "Women" : "Unisex only"}
                </Pick>
              ))}
            </Group>
          )}
          {!preset?.col && (
            <Group name="Collection">
              {COLLECTIONS.map((c) => (
                <Pick key={c.id} on={col === c.id} go={() => set({ col: col === c.id ? null : c.id })}>
                  {c.name}
                </Pick>
              ))}
            </Group>
          )}
          <Group name="Colour">
            {COLOURS.map((c) => (
              <Pick key={c.id} on={colours.includes(c.id)} go={() => flip("colour", colours, c.id)}>
                <i style={{ background: c.hex }} />
                {c.name.replace(" and black", "")}
              </Pick>
            ))}
          </Group>
          <Group name="Clothing size, in stock">
            {SIZES.map((s) => (
              <Pick key={s} on={sizes.includes(s)} go={() => flip("size", sizes, s)}>
                {s}
              </Pick>
            ))}
          </Group>
          <Group name="Shoe size, in stock">
            {SHOES.map((s) => (
              <Pick key={s} on={sizes.includes(s)} go={() => flip("size", sizes, s)}>
                {s}
              </Pick>
            ))}
          </Group>
          <fieldset>
            <legend>Price</legend>
            <label className="nm-range">
              <span className="nm-num">{max < TOP ? `Up to ${aed(max)}` : "Any price"}</span>
              <input type="range" min={200} max={TOP} step={50} value={max} aria-label="Highest price" aria-valuetext={max < TOP ? aed(max) : "Any price"} onChange={(e) => set({ max: Number(e.target.value) >= TOP ? null : e.target.value })} />
            </label>
          </fieldset>
          <label className="nm-tick">
            <input type="checkbox" checked={stock} onChange={(e) => set({ stock: e.target.checked ? "1" : null })} />
            <span>Only what is in stock</span>
          </label>
        </div>
        <div className="nm-panel-foot">
          <button type="button" className="nm-btn nm-btn-full" onClick={() => setOpen(false)}>
            Show {list.length} {list.length === 1 ? "piece" : "pieces"}
          </button>
        </div>
      </Sheet>
    </div>
  );
}

function Grid({ list, eager = false, own = false }: { list: Piece[]; eager?: boolean; own?: boolean }) {
  return (
    <ul className="nm-grid" data-lead={!own && (list.length === 5 || list.length === 6) ? list.length : undefined}>
      {list.map((p, i) => {
        const h = HOURS.find((x) => x.id === p.hour)!;
        return (
          <li key={p.slug} style={own ? ({ "--s1": h.sky[0], "--s2": h.sky[1], "--s3": h.sky[2] } as React.CSSProperties) : undefined}>
            <Card p={p} eager={eager && i < 4} sizes={!own && i === 0 && list.length > 4 && list.length < 7 ? "(max-width: 760px) 100vw, 50vw" : undefined} />
          </li>
        );
      })}
    </ul>
  );
}
function Group({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend>{name}</legend>
      <div className="nm-picks">{children}</div>
    </fieldset>
  );
}
function Pick({ on, go, children }: { on: boolean; go: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className="nm-pick" aria-pressed={on} onClick={go}>
      {children}
    </button>
  );
}
