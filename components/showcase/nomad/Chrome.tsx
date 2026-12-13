"use client";

// NOMAD's chrome: the header with its collection panel, the bag drawer, search, quick view, the loading
// sequence, a cursor that names what it is over, magnetic buttons, the shared product card and the
// footer. Everything here lives in the layout, so it survives page changes.

import Link from "next/link";
import { prefersLessMotion, restoreMotion, setLessMotion, useMotionSwitch } from "./motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useDialog } from "../kit/hooks";
import { Img } from "../kit/Img";
import { ShotImg } from "./Shot";
import { BrandDefs, Camel, LogoVertical, Wordmark } from "./Brand";
import { NomadProvider, useNomad } from "./store";
import { LiquidGlassTabBar } from "@/components/ui/liquid-glass-tab-bar";
import { CATEGORIES, PRODUCTS, PHOTO, aed, bySlug, shotsOf, type Product } from "@/lib/showcase/nomad";

export const BASE = "/showcase/nomad";

/* ───────── icons: small, drawn, and a little alive on hover ───────── */

export function Icon({ name }: { name: "search" | "bag" | "heart" | "heart-on" | "user" | "menu" | "close" | "plus" | "minus" | "arrow" | "zoom" | "grid" | "look" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" className={`du-ico du-ico-${name}`} aria-hidden>
      {name === "search" && (
        <>
          <circle cx="10.5" cy="10.5" r="6" {...p} />
          <path d="M15 15l5 5" {...p} />
        </>
      )}
      {name === "bag" && (
        <>
          <path d="M5 8h14l-1.2 12H6.2z" {...p} />
          <path className="du-ico-handle" d="M9 8V6.5a3 3 0 0 1 6 0V8" {...p} />
        </>
      )}
      {(name === "heart" || name === "heart-on") && <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" {...p} fill={name === "heart-on" ? "currentColor" : "none"} />}
      {name === "user" && (
        <>
          <circle cx="12" cy="8.5" r="3.5" {...p} />
          <path d="M5 20c1-3.6 3.6-5.5 7-5.5s6 1.9 7 5.5" {...p} />
        </>
      )}
      {name === "menu" && <path d="M4 8h16M4 16h10" {...p} />}
      {name === "close" && <path d="M6 6l12 12M18 6L6 18" {...p} />}
      {name === "plus" && <path d="M12 6v12M6 12h12" {...p} />}
      {name === "minus" && <path d="M6 12h12" {...p} />}
      {name === "arrow" && <path d="M5 12h14M13 6l6 6-6 6" {...p} />}
      {name === "grid" && (
        <>
          <path d="M5 5h5.5v5.5H5zM13.5 5H19v5.5h-5.5zM5 13.5h5.5V19H5zM13.5 13.5H19V19h-5.5z" {...p} />
        </>
      )}
      {name === "look" && (
        <>
          <path d="M7 4.5h10v15H7z" {...p} />
          <path d="M12 8.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM9.6 16.5c.4-2 1.3-3 2.4-3s2 1 2.4 3" {...p} />
        </>
      )}
      {name === "zoom" && (
        <>
          <circle cx="10.5" cy="10.5" r="6" {...p} />
          <path d="M15 15l5 5M10.5 8v5M8 10.5h5" {...p} />
        </>
      )}
    </svg>
  );
}

/* ───────── magnetic buttons ───────── */

export function Magnetic({ children, className = "", strength = 0.25 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el || prefersLessMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span ref={ref} className={`du-magnetic ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}

/* ───────── cursor: a ring that says what clicking does ───────── */

function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate(${x}px, ${y}px)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      el.dataset.label = t?.dataset.cursor ?? "";
      el.classList.toggle("is-on", !!t);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const out = () => el.classList.remove("is-on");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", out);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", out);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ring} className="du-cursor" aria-hidden />;
}

/* ───────── availability ───────── */

export function stockNote(units: number) {
  if (units <= 0) return { text: "Sold out", tone: "out" as const };
  if (units <= 3) return { text: `Only ${units} left`, tone: "low" as const };
  return { text: "In stock", tone: "ok" as const };
}
export const totalStock = (p: Product) => p.colours.reduce((a, c) => a + Object.values(c.stock).reduce((x, y) => x + y, 0), 0);

/* ───────── product card ───────── */

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const { wish, toggleWish, add, setQuick } = useNomad();
  const [ci, setCi] = useState(0);
  const c = p.colours[ci];
  const real = shotsOf(c);
  const front = real[0];
  const second = real.find((x, i) => i > 0 && x.kind !== "detail");
  const liked = wish.includes(p.slug);
  const left = Object.values(c.stock).reduce((a, b) => a + b, 0);
  return (
    <article className="du-card">
      <div className="du-card-media" data-cursor="View">
        <Link href={`${BASE}/product/${p.slug}?colour=${c.id}`} className="du-card-link" aria-label={`${p.name}, ${c.name}`}>
          <span className="du-card-img">
            <ShotImg shot={front} eager={priority} sizes="(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw" widths={[480, 800, 1200]} />
          </span>
          {second && (
            <span className="du-card-img du-card-img-2" aria-hidden>
              <ShotImg shot={second} alt="" sizes="(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw" widths={[480, 800, 1200]} />
            </span>
          )}
        </Link>
        {p.badge && <span className="du-badge">{p.badge}</span>}
        <button type="button" className={`du-card-wish${liked ? " is-on" : ""}`} aria-pressed={liked} aria-label={liked ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`} onClick={() => toggleWish(p.slug)}>
          <Icon name={liked ? "heart-on" : "heart"} />
        </button>
        <div className="du-card-quick">
          {p.sizes.length === 1 ? (
            <button type="button" disabled={left === 0} onClick={() => add(p.slug, c.id, p.sizes[0])}>
              {left === 0 ? "Sold out" : "Add to bag"}
            </button>
          ) : (
            <>
              <span className="du-card-quick-label">Quick add</span>
              <span className="du-card-sizes">
                {p.sizes.map((s) => (
                  <button key={s} type="button" disabled={!c.stock[s]} onClick={() => add(p.slug, c.id, s)} aria-label={`Add size ${s} to bag${!c.stock[s] ? ", sold out" : ""}`}>
                    {s}
                  </button>
                ))}
              </span>
            </>
          )}
          <button type="button" className="du-card-qv" onClick={() => setQuick(p.slug)}>
            Quick view
          </button>
        </div>
      </div>
      <div className="du-card-info">
        <h3>
          <Link href={`${BASE}/product/${p.slug}?colour=${c.id}`}>{p.name}</Link>
        </h3>
        <span className="du-card-price">{aed(p.price)}</span>
      </div>
      <div className="du-card-row">
        {p.colours.length > 1 ? (
          <span className="du-dots" role="group" aria-label="Colour">
            {p.colours.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={ci === i} aria-label={x.name} style={{ background: x.hex }} onClick={() => setCi(i)} />
            ))}
          </span>
        ) : (
          <span className="du-card-colour">{c.name}</span>
        )}
        {left <= 6 && <span className={`du-avail is-${stockNote(left).tone}`}>{left === 0 ? "Sold out" : "Low stock"}</span>}
      </div>
    </article>
  );
}

/* ───────── header ───────── */

function Header() {
  const { count, wish, setOverlay, overlay } = useNomad();
  const path = usePathname();
  const home = path === BASE || path === `${BASE}/`;
  const [solid, setSolid] = useState(!home);
  useEffect(() => {
    if (!home) return;
    const on = () => {
      const hero = document.getElementById("du-hero");
      setSolid(hero ? hero.getBoundingClientRect().bottom < 90 : scrollY > innerHeight * 0.6);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [home]);
  const isSolid = solid || !home;
  return (
    <header className={`du-head${isSolid ? " is-solid" : ""}`}>
      <button type="button" className="du-head-menu du-icon-btn" aria-label="Menu" aria-expanded={overlay === "menu"} onClick={() => setOverlay(overlay === "menu" ? null : "menu")}>
        <Icon name={overlay === "menu" ? "close" : "menu"} />
      </button>
      <nav className="du-head-nav" aria-label="Main">
        <Link href={`${BASE}/men`} className="du-navlink">
          Men
        </Link>
        <Link href={`${BASE}/women`} className="du-navlink">
          Women
        </Link>
        <div className="du-mega-wrap">
          <Link href={`${BASE}/shop`} className="du-navlink">
            Shop
          </Link>
          <div className="du-mega">
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={`${BASE}/shop?c=${c.id}`}>
                    <strong>{c.name}</strong>
                    <span>{c.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`${BASE}/product/sirocco-shell`} className="du-mega-feature" data-cursor="View">
              <span>
                <Img src={PHOTO.lookJacket} alt="The Sirocco Shell, worn in a canyon at dusk" sizes="320px" widths={[480, 800]} />
              </span>
              <em>New: the Sirocco Shell</em>
            </Link>
          </div>
        </div>
        <Link href={`${BASE}/lookbook`} className="du-navlink">
          Lookbook
        </Link>
        <Link href={`${BASE}/performance`} className="du-navlink">
          Performance
        </Link>
      </nav>
      <Link href={BASE} className="du-head-logo" aria-label="NOMAD, home">
        <Wordmark width="100%" />
      </Link>
      <div className="du-head-tools">
        <button type="button" className="du-icon-btn" aria-label="Search" onClick={() => setOverlay("search")}>
          <Icon name="search" />
        </button>
        <Link href={`${BASE}/wishlist`} className="du-icon-btn du-hide-sm" aria-label={`Wishlist, ${wish.length} saved`}>
          <Icon name="heart" />
          {wish.length > 0 && <span className="du-count">{wish.length}</span>}
        </Link>
        <Link href={`${BASE}/account`} className="du-icon-btn du-hide-sm" aria-label="Account">
          <Icon name="user" />
        </Link>
        <button type="button" className="du-icon-btn" aria-label={`Bag, ${count} items`} onClick={() => setOverlay("bag")}>
          <Icon name="bag" />
          {count > 0 && <span className="du-count">{count}</span>}
        </button>
      </div>
    </header>
  );
}

function MobileMenu() {
  const { overlay, setOverlay, wish } = useNomad();
  const open = overlay === "menu";
  const close = useCallback(() => setOverlay(null), [setOverlay]);
  const box = useDialog(open, close);
  return (
    <div className={`du-menu${open ? " is-open" : ""}`} aria-hidden={!open} ref={box}>
      <nav aria-label="Menu">
        <Link href={`${BASE}/men`} onClick={close} tabIndex={open ? 0 : -1}>
          Men
        </Link>
        <Link href={`${BASE}/women`} onClick={close} tabIndex={open ? 0 : -1}>
          Women
        </Link>
        <Link href={`${BASE}/performance`} onClick={close} tabIndex={open ? 0 : -1}>
          Performance
        </Link>
        <Link href={`${BASE}/accessories`} onClick={close} tabIndex={open ? 0 : -1}>
          Accessories
        </Link>
        <Link href={`${BASE}/shop`} onClick={close} tabIndex={open ? 0 : -1}>
          Shop all
        </Link>
        {CATEGORIES.map((c) => (
          <Link key={c.id} href={`${BASE}/shop?c=${c.id}`} onClick={close} className="du-menu-sub" tabIndex={open ? 0 : -1}>
            {c.name}
          </Link>
        ))}
        <Link href={`${BASE}/lookbook`} onClick={close} tabIndex={open ? 0 : -1}>
          Lookbook
        </Link>
        <Link href={`${BASE}/craft`} onClick={close} tabIndex={open ? 0 : -1}>
          Craft and heritage
        </Link>
        <Link href={`${BASE}/about`} onClick={close} tabIndex={open ? 0 : -1}>
          About NOMAD
        </Link>
        <Link href={`${BASE}/wishlist`} onClick={close} className="du-menu-sub" tabIndex={open ? 0 : -1}>
          Wishlist ({wish.length})
        </Link>
        <Link href={`${BASE}/account`} onClick={close} className="du-menu-sub" tabIndex={open ? 0 : -1}>
          Account
        </Link>
        <Link href={`${BASE}/help`} onClick={close} className="du-menu-sub" tabIndex={open ? 0 : -1}>
          Help and delivery
        </Link>
      </nav>
      <Camel size={70} className="du-menu-camel" />
    </div>
  );
}

/* ───────── bag drawer ───────── */

export function BagLines({ compact = false }: { compact?: boolean }) {
  const { lines, setQty, remove, flash } = useNomad();
  return (
    <ul className={`du-lines${compact ? " is-compact" : ""}`}>
      {lines.map((l) => {
        const p = bySlug(l.slug);
        if (!p) return null;
        const c = p.colours.find((x) => x.id === l.colour) ?? p.colours[0];
        return (
          <li key={l.key} className={flash === l.key ? "is-new" : ""}>
            <Link href={`${BASE}/product/${p.slug}?colour=${c.id}`} className="du-line-img">
              <ShotImg shot={c.shots[0]} alt="" sizes="96px" widths={[240]} />
            </Link>
            <div className="du-line-text">
              <strong>{p.name}</strong>
              <span>
                {c.name}
                {l.size !== "One size" ? `, ${l.size}` : ""}
              </span>
                {l.note && <span className="du-line-note">{l.note}</span>}
              <span className="du-qty" role="group" aria-label={`Quantity of ${p.name}`}>
                <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="One fewer" disabled={l.qty <= 1}>
                  <Icon name="minus" />
                </button>
                <output>{l.qty}</output>
                <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="One more" disabled={l.qty >= 5}>
                  <Icon name="plus" />
                </button>
              </span>
            </div>
            <div className="du-line-end">
              <span>{aed(p.price * l.qty)}</span>
              <button type="button" className="du-link-btn" onClick={() => remove(l.key)}>
                Remove
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function BagDrawer() {
  const { overlay, setOverlay, lines, subtotal, toFree, count } = useNomad();
  const open = overlay === "bag";
  const close = useCallback(() => setOverlay(null), [setOverlay]);
  const box = useDialog(open, close);
  return (
    <div className={`du-layer du-drawer-layer${open ? " is-open" : ""}`} aria-hidden={!open}>
      <button type="button" className="du-scrim" tabIndex={-1} aria-label="Close bag" onClick={close} />
      <aside className="du-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" ref={open ? box : undefined}>
        <div className="du-drawer-head">
          <h2>
            Bag <span>{count}</span>
          </h2>
          <button type="button" className="du-icon-btn" onClick={close} aria-label="Close bag" data-autofocus>
            <Icon name="close" />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="du-drawer-empty">
            <Camel size={90} />
            <p>Your bag is empty.</p>
            <Link href={`${BASE}/shop`} className="du-btn" onClick={close}>
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <div className="du-free">
              <p>{toFree > 0 ? `${aed(toFree)} from free GCC delivery` : "Free GCC delivery on this order"}</p>
              <span className="du-free-bar">
                <i style={{ width: `${Math.min(100, (subtotal / (subtotal + toFree || 1)) * 100)}%` }} />
              </span>
            </div>
            <div className="du-drawer-body">
              <BagLines />
            </div>
            <div className="du-drawer-foot">
              <p className="du-sub">
                <span>Subtotal</span>
                <strong>{aed(subtotal)}</strong>
              </p>
              <p className="du-small">Delivery and duties at checkout. Prices include VAT.</p>
              <Link href={`${BASE}/checkout`} className="du-btn du-btn-full" onClick={close}>
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

/* ───────── search ───────── */

function Search() {
  const { overlay, setOverlay } = useNomad();
  const open = overlay === "search";
  const close = useCallback(() => setOverlay(null), [setOverlay]);
  const box = useDialog(open, close);
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => [p.name, p.category, p.line, ...p.colours.map((c) => c.name)].join(" ").toLowerCase().includes(t));
  }, [q]);
  const cats = CATEGORIES.filter((c) => q && c.name.toLowerCase().includes(q.trim().toLowerCase()));
  const go = (slug: string) => {
    close();
    location.assign(`${BASE}/product/${slug}`);
  };
  if (!open) return null;
  return (
    <div className="du-layer du-search-layer is-open">
      <button type="button" className="du-scrim" tabIndex={-1} aria-label="Close search" onClick={close} />
      <div className="du-search" role="dialog" aria-modal="true" aria-label="Search" ref={box}>
        <div className="du-search-bar">
          <Icon name="search" />
          <input
            data-autofocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setHi(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setHi((h) => Math.min(results.length - 1, h + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setHi((h) => Math.max(0, h - 1));
              } else if (e.key === "Enter" && results[hi]) go(results[hi].slug);
            }}
            placeholder="Search hoodies, the shell, sand…"
            aria-label="Search the collection"
            aria-controls="du-search-results"
          />
          <button type="button" className="du-icon-btn" onClick={close} aria-label="Close search">
            <Icon name="close" />
          </button>
        </div>
        {cats.length > 0 && (
          <p className="du-search-cats">
            {cats.map((c) => (
              <Link key={c.id} href={`${BASE}/shop?c=${c.id}`} onClick={close}>
                {c.name}
              </Link>
            ))}
          </p>
        )}
        <p className="du-label">{q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Most wanted"}</p>
        <ul id="du-search-results" className="du-search-results" role="listbox" aria-label="Results">
          {results.map((p, i) => (
            <li key={p.slug} role="option" aria-selected={i === hi}>
              <Link href={`${BASE}/product/${p.slug}`} onClick={close} className={i === hi ? "is-hi" : ""} onMouseEnter={() => setHi(i)}>
                <span className="du-search-img">
                  <ShotImg shot={p.colours[0].shots[0]} alt="" sizes="80px" widths={[240]} />
                </span>
                <span>
                  <strong>{p.name}</strong>
                  <em>{CATEGORIES.find((c) => c.id === p.category)?.name}</em>
                </span>
                <span>{aed(p.price)}</span>
              </Link>
            </li>
          ))}
          {results.length === 0 && <li className="du-search-none">Nothing matches “{q}”. Try “hoodie” or “sand”.</li>}
        </ul>
      </div>
    </div>
  );
}

/* ───────── quick view ───────── */

function QuickView() {
  const { quick, setQuick, add } = useNomad();
  const p = quick ? bySlug(quick) : null;
  const close = useCallback(() => setQuick(null), [setQuick]);
  const box = useDialog(!!p, close);
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  if (!p) return null;
  const c = p.colours[Math.min(ci, p.colours.length - 1)];
  const chosen = p.sizes.length === 1 ? p.sizes[0] : size;
  return (
    <div className="du-layer is-open">
      <button type="button" className="du-scrim" tabIndex={-1} aria-label="Close quick view" onClick={close} />
      <div className="du-qv" role="dialog" aria-modal="true" aria-labelledby="du-qv-h" ref={box}>
        <button type="button" className="du-icon-btn du-qv-close" onClick={close} aria-label="Close quick view" data-autofocus>
          <Icon name="close" />
        </button>
        <div className="du-qv-imgs">
          {shotsOf(c).slice(0, 2).map((s) => (
            <span key={s.src || s.alt}>
              <ShotImg shot={s} sizes="(min-width: 900px) 30vw, 80vw" widths={[480, 800, 1200]} />
            </span>
          ))}
        </div>
        <div className="du-qv-info">
          <p className="du-label">{CATEGORIES.find((x) => x.id === p.category)?.name}</p>
          <h2 id="du-qv-h">{p.name}</h2>
          <p className="du-price">{aed(p.price)}</p>
          <p>{p.line}</p>
          {p.colours.length > 1 && (
            <div className="du-swatches" role="group" aria-label="Colour">
              {p.colours.map((x, i) => (
                <button key={x.id} type="button" aria-pressed={i === ci} onClick={() => setCi(i)}>
                  <i style={{ background: x.hex }} />
                  {x.name}
                </button>
              ))}
            </div>
          )}
          {p.sizes.length > 1 && (
            <div className="du-sizes" role="group" aria-label="Size">
              {p.sizes.map((s) => (
                <button key={s} type="button" aria-pressed={size === s} disabled={!c.stock[s]} onClick={() => setSize(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className="du-btn du-btn-full"
            disabled={!chosen || !c.stock[chosen]}
            onClick={() => {
              if (!chosen) return;
              add(p.slug, c.id, chosen);
              close();
            }}
          >
            {!chosen ? "Choose a size" : c.stock[chosen] ? `Add to bag, ${aed(p.price)}` : "Sold out"}
          </button>
          <Link href={`${BASE}/product/${p.slug}?colour=${c.id}`} className="du-link" onClick={close}>
            See full details
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ───────── loader and footer ───────── */

function Loader() {
  const path = usePathname();
  const [home] = useState(() => path === BASE || path === `${BASE}/`);
  if (home) return null;
  // the stitched camel greets a visit once; later full page loads in the same visit open straight onto the page
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('nomad-loader'))document.documentElement.classList.add('du-loaded');sessionStorage.setItem('nomad-loader','1')}catch(e){}" }} />
      <div className="du-loader" aria-hidden>
        <Camel size={120} draw />
        <Wordmark width={180} />
      </div>
    </>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="du-foot">
      <div className="du-marquee" aria-hidden>
        <div className="du-marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {MARQUEE.map((w) => (
                <span key={w}>
                  {w}
                  <Camel mark size={22} />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="du-foot-top">
        <div className="du-foot-news">
          <p className="du-label">The dispatch</p>
          <h2 className="du-serif">New pieces, field notes and first access to each drop.</h2>
          {sent ? (
            <p className="du-sent" role="status">
              Thank you. This is a concept, so nothing was subscribed and no email was stored.
            </p>
          ) : (
            <form
              className="du-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className="du-sr" htmlFor="du-news">
                Email address
              </label>
              <input id="du-news" type="email" required placeholder="Your email" autoComplete="email" />
              <Magnetic>
                <button type="submit" className="du-btn">
                  Subscribe
                </button>
              </Magnetic>
            </form>
          )}
        </div>
        <LogoVertical width={230} className="du-foot-logo" />
      </div>
      <div className="du-foot-cols">
        <nav aria-label="Shop">
          <p className="du-label">Shop</p>
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`${BASE}/shop?c=${c.id}`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="NOMAD">
          <p className="du-label">NOMAD</p>
          <Link href={`${BASE}/lookbook`}>Lookbook</Link>
          <Link href={`${BASE}/craft`}>Craft and heritage</Link>
          <Link href={`${BASE}/about`}>About</Link>
        </nav>
        <nav aria-label="Help">
          <p className="du-label">Help</p>
          <Link href={`${BASE}/help#delivery`}>Delivery and returns</Link>
          <Link href={`${BASE}/help#sizes`}>Size guide</Link>
          <Link href={`${BASE}/help#faq`}>Questions</Link>
          <Link href={`${BASE}/contact`}>Contact</Link>
          <Link href={`${BASE}/account`}>Account</Link>
        </nav>
      </div>
      <div className="du-foot-base">
        <FootLive />
        <p className="du-label">Performance / Luxury / Heritage</p>
        <p className="du-small">NOMAD is a fictional brand: a concept website designed and built by Zenith Dubai. Products, prices and stock are invented, photographs are AI-generated, and no orders or payments are taken.</p>
        <p className="du-small">
          <Link href="/showcase/">All Zenith Dubai concepts</Link>
        </p>
      </div>
    </footer>
  );
}

const MARQUEE = ["Desert Winter 26", "Built in layers", "Liwa", "Wahiba", "Erg", "Sahel", "Haboob", "Shamal"];

/** Dubai's time, live; where the brand is drawn; and the switch for less motion */
function FootLive() {
  const less = useMotionSwitch();
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    restoreMotion();
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setNow(f.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return (
    <div className="du-foot-live">
      <p>
        <span className="du-foot-dot" aria-hidden />
        Dubai <time suppressHydrationWarning>{now ?? "--:--:--"}</time> GST
      </p>
      <p>25.2048° N, 55.2708° E</p>
      <button type="button" className="du-foot-motion" role="switch" aria-checked={less} onClick={() => setLessMotion(!less)}>
        Reduce motion
        <i aria-hidden />
      </button>
    </div>
  );
}

/* ───────── phone navigation: the liquid glass tab bar ───────── */

function TabBar() {
  const { count, wish, overlay, setOverlay } = useNomad();
  const path = usePathname();
  const at = (p: string) => path === `${BASE}${p}` || path.startsWith(`${BASE}${p}/`);
  const active = overlay === "bag" ? 4 : path === BASE || path === `${BASE}/` ? 0 : at("/shop") || at("/product") ? 1 : at("/lookbook") ? 2 : at("/wishlist") ? 3 : -1;
  return (
    <LiquidGlassTabBar
      className="du-tabbar"
      ariaLabel="NOMAD"
      active={active}
      onSelect={(i) => {
        if (i === 4) setOverlay(overlay === "bag" ? null : "bag");
        else if (overlay) setOverlay(null);
      }}
      tabs={[
        { label: "Home", href: BASE, icon: <Camel mark size={30} /> },
        { label: "Shop", href: `${BASE}/shop`, icon: <Icon name="grid" /> },
        { label: "Lookbook", href: `${BASE}/lookbook`, icon: <Icon name="look" /> },
        { label: "Saved", href: `${BASE}/wishlist`, icon: <Icon name="heart" />, badge: wish.length || undefined },
        { label: "Bag", icon: <Icon name="bag" />, badge: count || undefined },
      ]}
    />
  );
}

/* ───────── the shell ───────── */

export function NomadShell({ children }: { children: ReactNode }) {
  return (
    <NomadProvider>
      <div className="du">
        <BrandDefs />
        <Loader />
        <a href="#du-main" className="du-skip">
          Skip to content
        </a>
        <Header />
        <MobileMenu />
        <main id="du-main">{children}</main>
        <Footer />
        <BagDrawer />
        <Search />
        <QuickView />
        <TabBar />
        <Cursor />
        <Link href={`${BASE}/help#faq`} className="du-concept" aria-label="Concept website. NOMAD is fictional.">
          <b>Concept</b>
          <span>{"\u00a0"}website. NOMAD is fictional.</span>
        </Link>
      </div>
    </NomadProvider>
  );
}
