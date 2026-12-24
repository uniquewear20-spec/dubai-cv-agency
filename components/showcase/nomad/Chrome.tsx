"use client";

// NOMAD's frame, kept across page changes: the header with the sun in its O, menu, search, bag, quick view, the way through
// the O from page to page, the phone's tab bar and the evening at the foot of every page.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LiquidGlassTabBar } from "@/components/ui/liquid-glass-tab-bar";
import { CATEGORIES, FREE_SHIPPING, HOURS, ONE, PIECES, aed, bySlug, categoryOf, unitsOf, type Category, type Piece } from "@/lib/showcase/nomad/pieces";
import { layer } from "@/lib/showcase/nomad/photos";
import { Camel, RING, Word } from "./brand";
import { LookPanel } from "./Look";
import { Sheet } from "./Sheet";
import { MAX, NomadProvider, useNomad } from "./store";
import { BASE, Icon, Pic, clamp } from "./ui";

export const NAV = [
  { name: "Men", href: `${BASE}/men/` },
  { name: "Women", href: `${BASE}/women/` },
  { name: "Uniforms", href: `${BASE}/lookbook/` },
  { name: "The mark", href: `${BASE}/craft/` },
  { name: "About", href: `${BASE}/about/` },
];

/* ------------------------------------------------------------------ light: day or night */

function LightSwitch() {
  const [night, set] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- what the visitor chose last time is only known in the browser
    set(document.documentElement.dataset.nmLight === "night");
  }, []);
  const turn = () => {
    const next = !night;
    set(next);
    document.documentElement.dataset.nmLight = next ? "night" : "day";
    try {
      localStorage.setItem("nomad-light", next ? "night" : "day");
    } catch {
      /* kept for this page only */
    }
  };
  return (
    <button type="button" className="nm-icon-btn nm-light" role="switch" aria-checked={night} aria-label="Night colours" title={night ? "Day colours" : "Night colours"} onClick={turn}>
      <svg viewBox="432 0 273 242" width="24" height="21" aria-hidden="true">
        <path d={RING} fill="currentColor" fillRule="evenodd" />
        <circle className="nm-light-sun" cx="568.4" cy="120.1" r="44" />
        <circle className="nm-light-disc" cx="568.4" cy="120.1" r="44" />
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ header */

function Header() {
  const path = usePathname();
  const { count, saved, setPanel, panel } = useNomad();
  const home = path === BASE || path === `${BASE}/`;
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const el = bar.current;
      if (!el) return;
      const y = scrollY;
      const edge = home ? Math.max(0, (document.querySelector<HTMLElement>(".nm-open")?.offsetHeight ?? innerHeight) - innerHeight * 0.12) : 8;
      el.dataset.top = y < edge ? "1" : "";
      if (Math.abs(y - last) > 6) {
        el.dataset.away = y > last && y > innerHeight * 0.5 ? "1" : "";
        last = y;
      }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, [home, path]);
  const on = (href: string) => (path.startsWith(href.slice(0, -1)) ? "page" : undefined);
  return (
    <header className="nm-bar" ref={bar} data-home={home ? "1" : undefined} data-top="1">
      <Link href={`${BASE}/`} className="nm-bar-word" aria-label="NOMAD, home">
        <Word sun />
      </Link>
      <nav className="nm-bar-nav" aria-label="Main">
        <button type="button" aria-haspopup="dialog" aria-expanded={panel === "menu"} onClick={() => setPanel("menu")}>
          Shop
        </button>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={on(n.href)}>
            {n.name}
          </Link>
        ))}
      </nav>
      <Link href={`${BASE}/about/#concept`} className="nm-concept">
        Concept website<span>. NOMAD is fictional.</span>
      </Link>
      <div className="nm-bar-tools">
        <LightSwitch />
        <button type="button" className="nm-icon-btn nm-wide" aria-label="Search" onClick={() => setPanel("search")}>
          <Icon name="search" />
        </button>
        <Link href={`${BASE}/account/`} className="nm-icon-btn nm-wide" aria-label="Account">
          <Icon name="user" />
        </Link>
        <Link href={`${BASE}/wishlist/`} className="nm-icon-btn nm-wide" aria-label={`Saved pieces: ${saved.length}`}>
          <Icon name="heart" fill={saved.length > 0} />
        </Link>
        <button type="button" className="nm-icon-btn nm-wide" aria-label={`Bag: ${count} ${count === 1 ? "piece" : "pieces"}`} onClick={() => setPanel("bag")}>
          <Icon name="bag" />
          {count > 0 && (
            <b key={count} className="nm-count">
              {count}
            </b>
          )}
        </button>
        <button type="button" className="nm-icon-btn nm-narrow" aria-label="Menu" onClick={() => setPanel("menu")}>
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ menu */

const FACE: Record<Category, string> = { outerwear: "sirocco-shell-front", fleece: "ridge-hoodie-front", tops: "caravan-tee-front", trousers: "wadi-cargo-front", headwear: "nomad-cap-front", footwear: "dune-runner-side", bags: "caravan-pack-front" };

function Menu() {
  const { panel, setPanel } = useNomad();
  const [at, setAt] = useState<Category>("outerwear");
  const close = () => setPanel(null);
  return (
    <Sheet open={panel === "menu"} close={close} label="Shop" kind="top">
      <div className="nm-menu">
        <ul className="nm-menu-main">
          <li>
            <Link href={`${BASE}/shop/`} onClick={close} data-autofocus>
              All twenty-six pieces
            </Link>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`${BASE}/shop/?c=${c.id}`} onClick={close} onPointerEnter={() => setAt(c.id)} onFocus={() => setAt(c.id)}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nm-menu-more">
          <h3>By the hour</h3>
          <ul>
            {HOURS.map((h) => (
              <li key={h.id}>
                <Link href={`${BASE}/shop/?hour=${h.id}`} onClick={close}>
                  <i style={{ background: `linear-gradient(${h.sky.join(",")})` }} />
                  {h.name}
                  <span className="nm-num">{h.clock}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="nm-menu-pages">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close}>
                  {n.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`${BASE}/account/`} onClick={close}>
                Account
              </Link>
            </li>
            <li>
              <Link href={`${BASE}/help/`} onClick={close}>
                Help
              </Link>
            </li>
            <li>
              <Link href={`${BASE}/contact/`} onClick={close}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="nm-menu-face" aria-hidden="true">
          {CATEGORIES.map((c) => (
            <Pic key={c.id} view={FACE[c.id]} cut sizes="420px" alt="" className={c.id === at ? "is-on" : ""} />
          ))}
          <p>{categoryOf(at).line}</p>
        </div>
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ search */

const hay = (p: Piece) => `${p.name} ${p.line} ${p.colour.name} ${categoryOf(p.category).name} ${p.wearer} ${p.hour} ${p.spec.flatMap((s) => s.items).join(" ")}`.toLowerCase();

function Search() {
  const { panel, setPanel } = useNomad();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const close = () => setPanel(null);
  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return PIECES.filter((p) => p.collections.includes("best")).slice(0, 6);
    return PIECES.map((p) => {
      const h = hay(p);
      const n = p.name.toLowerCase();
      let s = 0;
      for (const w of words) {
        const stem = w.length > 4 ? w.replace(/(es|s)$/, "") : w;
        if (n.includes(stem)) s += 6;
        else if (h.includes(stem)) s += 1;
        else return { p, s: 0 };
      }
      return { p, s };
    })
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 8)
      .map((r) => r.p);
  }, [q]);
  const go = (p: Piece | undefined) => {
    if (!p) return;
    close();
    router.push(`${BASE}/product/${p.slug}/`);
  };
  return (
    <Sheet
      open={panel === "search"}
      close={close}
      label="Search"
      kind="top"
      title={
        <label className="nm-search-box">
          <Icon name="search" />
          <span className="nm-vh">Search the range</span>
          <input
            data-autofocus
            type="search"
            value={q}
            placeholder="Hoodie, wool, bag for a laptop"
            autoComplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls="nm-found"
            aria-activedescendant={found[at] ? `nm-f-${found[at].slug}` : undefined}
            onChange={(e) => {
              setQ(e.target.value);
              setAt(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setAt((i) => (found.length ? (i + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length : 0));
              }
              if (e.key === "Enter") go(found[at]);
            }}
          />
        </label>
      }
    >
      <p className="nm-search-note" role="status">
        {q.trim() ? (found.length ? `${found.length} ${found.length === 1 ? "piece" : "pieces"}` : "Nothing by that name. Try a material, a colour or a time of day.") : "The core of the range"}
      </p>
      <ul className="nm-found" id="nm-found" role="listbox" aria-label="Pieces">
        {found.map((p, i) => (
          <li key={p.slug} id={`nm-f-${p.slug}`} role="option" aria-selected={i === at} onPointerEnter={() => setAt(i)}>
            <Link href={`${BASE}/product/${p.slug}/`} onClick={close} tabIndex={-1}>
              <span className="nm-tile">
                <Pic view={p.stand} cut sizes="160px" alt="" />
              </span>
              <b>{p.name}</b>
              <span className="nm-num">{aed(p.price)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ bag */

export function BagLines({ still = false }: { still?: boolean }) {
  const { lines, setQty, remove, fresh, setPanel } = useNomad();
  return (
    <ul className="nm-lines">
      {lines.map((l) => {
        const p = bySlug(l.slug)!;
        return (
          <li key={l.key} data-fresh={fresh === l.key ? "1" : undefined}>
            <Link href={`${BASE}/product/${p.slug}/`} className="nm-tile" onClick={() => setPanel(null)} tabIndex={-1} aria-hidden="true">
              <Pic view={p.stand} cut sizes="120px" alt="" />
            </Link>
            <div>
              <Link href={`${BASE}/product/${p.slug}/`} onClick={() => setPanel(null)}>
                <b>{p.name}</b>
              </Link>
              <p className="nm-small">
                {p.colour.name}
                {l.size === ONE ? "" : `, ${l.size}`}
              </p>
              {still ? (
                <p className="nm-small nm-num">Quantity {l.qty}</p>
              ) : (
                <div className="nm-qty">
                  <button type="button" onClick={() => (l.qty > 1 ? setQty(l.key, l.qty - 1) : remove(l.key))} aria-label={l.qty > 1 ? `One fewer ${p.name}` : `Remove ${p.name}`}>
                    <Icon name="minus" />
                  </button>
                  <span className="nm-num" aria-live="polite">
                    {l.qty}
                  </span>
                  <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= MAX} aria-label={`One more ${p.name}`}>
                    <Icon name="plus" />
                  </button>
                  <button type="button" className="nm-link" onClick={() => remove(l.key)}>
                    Remove
                  </button>
                </div>
              )}
            </div>
            <span className="nm-num">{aed(p.price * l.qty)}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Free delivery as a sun climbing to noon. */
function Climb({ part }: { part: number }) {
  const a = Math.PI * (1 - clamp(part) * 0.5);
  const x = 100 + 92 * Math.cos(a);
  const y = 58 - 50 * Math.sin(a);
  return (
    <svg className="nm-climb" viewBox="0 0 108 62" aria-hidden="true">
      <path d="M8 58A92 50 0 0 1 100 8" pathLength={1} />
      <path d="M8 58A92 50 0 0 1 100 8" pathLength={1} strokeDasharray={`${clamp(part)} 1`} className="is-lit" />
      <circle cx={x} cy={y} r="5.5" />
    </svg>
  );
}

function Bag() {
  const { panel, setPanel, lines, count, subtotal, toFree } = useNomad();
  const close = () => setPanel(null);
  return (
    <Sheet open={panel === "bag"} close={close} label={count ? `Your bag, ${count}` : "Your bag"} kind="side">
      {lines.length ? (
        <>
          <div className="nm-free">
            <Climb part={subtotal / FREE_SHIPPING} />
            <p>{toFree > 0 ? `${aed(toFree)} more and delivery across the GCC would be free.` : "Delivery across the GCC would be free."}</p>
          </div>
          <div className="nm-panel-body">
            <BagLines />
          </div>
          <div className="nm-panel-foot">
            <p>
              <span>Subtotal</span>
              <b className="nm-num">{aed(subtotal)}</b>
            </p>
            <Link href={`${BASE}/checkout/`} className="nm-btn nm-btn-full" onClick={close}>
              Go to the demo checkout
            </Link>
            <p className="nm-small">A concept store: nothing is charged and nothing is sent.</p>
          </div>
        </>
      ) : (
        <div className="nm-panel-empty">
          <Camel size={120} />
          <p>Nothing in here yet. Travelling light is a good start.</p>
          <Link href={`${BASE}/shop/`} className="nm-btn" onClick={close}>
            Shop the range
          </Link>
        </div>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ quick view and size choice, shared with the product page */

export function stockNote(p: Piece, size: string | null) {
  const n = size ? (p.stock[size] ?? 0) : unitsOf(p);
  if (n <= 0) return "Sold out";
  if (size && n <= 3) return `Only ${n} left`;
  return "In stock";
}

export function Sizes({ p, size, pick }: { p: Piece; size: string | null; pick: (s: string) => void }) {
  if (p.sizes[0] === ONE) return <p className="nm-small">One size</p>;
  return (
    <div className="nm-sizes" role="group" aria-label="Size">
      {p.sizes.map((s) => (
        <button key={s} type="button" aria-pressed={size === s} onClick={() => pick(s)} data-out={p.stock[s] ? undefined : "1"} aria-label={p.stock[s] ? s : `${s}, sold out`}>
          {s}
        </button>
      ))}
    </div>
  );
}

function Quick() {
  const { quick, setQuick } = useNomad();
  const p = quick ? bySlug(quick) : undefined;
  return (
    <Sheet open={!!p} close={() => setQuick(null)} label={p?.name ?? "Quick view"} kind="centre">
      {p && <QuickBody key={p.slug} p={p} />}
    </Sheet>
  );
}
function QuickBody({ p }: { p: Piece }) {
  const { add, setQuick, saved, toggleSaved } = useNomad();
  const single = p.sizes[0] === ONE;
  const [size, setSize] = useState<string | null>(single ? ONE : null);
  const out = size ? !p.stock[size] : unitsOf(p) === 0;
  return (
    <div className="nm-quick">
      <div className="nm-quick-pic" style={{ background: `linear-gradient(${HOURS.find((h) => h.id === p.hour)!.sky.join(",")})` }}>
        <Pic view={p.stand} cut sizes="(max-width: 760px) 90vw, 460px" eager />
      </div>
      <div className="nm-quick-text">
        <p className="nm-num">{aed(p.price)}</p>
        <p>{p.line}</p>
        <p className="nm-small">
          {p.colour.name}. {p.fit}
        </p>
        <Sizes p={p} size={size} pick={setSize} />
        <p className="nm-small" role="status">
          {size || single ? stockNote(p, size) : "Choose a size"}
        </p>
        <button
          type="button"
          className="nm-btn nm-btn-full"
          disabled={!size || out}
          onClick={() => {
            if (!size) return;
            setQuick(null);
            add(p.slug, size);
          }}
        >
          {size && out ? "Sold out" : "Add to bag"}
        </button>
        <div className="nm-row">
          <Link href={`${BASE}/product/${p.slug}/`} className="nm-link" onClick={() => setQuick(null)}>
            Everything about it
          </Link>
          <button type="button" className="nm-link" aria-pressed={saved.includes(p.slug)} onClick={() => toggleSaved(p.slug)}>
            {saved.includes(p.slug) ? "Saved" : "Save it"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ product card */

export function Card({ p, eager = false, sizes = "(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 24vw" }: { p: Piece; eager?: boolean; sizes?: string }) {
  const { saved, toggleSaved, setQuick } = useNomad();
  const kept = saved.includes(p.slug);
  const second = p.views.find((v) => v !== p.stand && v !== p.mark.view) ?? p.mark.view;
  const left = unitsOf(p);
  return (
    <article className="nm-card" data-cat={p.category}>
      <Link href={`${BASE}/product/${p.slug}/`} className="nm-card-pic">
        <Pic view={p.stand} cut sizes={sizes} eager={eager} className="nm-card-cut" />
        <Pic view={second} sizes={sizes} alt="" className="nm-card-worn" />
        {(p.badge || !left) && <span className="nm-card-tag">{left ? p.badge : "Sold out"}</span>}
      </Link>
      <div className="nm-card-text">
        <h3>
          <Link href={`${BASE}/product/${p.slug}/`}>{p.name}</Link>
        </h3>
        <p className="nm-num">{aed(p.price)}</p>
        <p className="nm-small">
          <i style={{ background: p.colour.hex }} aria-hidden="true" />
          {p.colour.name}
          {p.wearer === "unisex" ? "" : `, ${p.wearer === "men" ? "men’s" : "women’s"}`}
        </p>
      </div>
      <button type="button" className="nm-icon-btn nm-card-save" aria-pressed={kept} aria-label={kept ? `Remove ${p.name} from saved` : `Save ${p.name}`} onClick={() => toggleSaved(p.slug)}>
        <Icon name="heart" fill={kept} />
      </button>
      <button type="button" className="nm-card-quick" onClick={() => setQuick(p.slug)}>
        Quick view<span className="nm-vh"> of {p.name}</span>
      </button>
    </article>
  );
}

/* ------------------------------------------------------------------ foot of the page: the evening */

function DubaiNow() {
  const [now, set] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => set(f.format(new Date()));
    const a = window.setTimeout(tick, 0);
    const b = window.setInterval(tick, 10_000);
    return () => {
      clearTimeout(a);
      clearInterval(b);
    };
  }, []);
  const m = now ? Number(now.slice(0, 2)) * 60 + Number(now.slice(3)) : null;
  const h = m === null ? null : (HOURS.filter((x) => Number(x.clock.slice(0, 2)) * 60 + Number(x.clock.slice(3)) <= m).pop() ?? HOURS[HOURS.length - 1]);
  return (
    <p className="nm-now">
      In Dubai it is <time className="nm-num">{now ?? "--:--"}</time>
      {h ? `, ${h.name.toLowerCase()}. ` : ". "}
      {h && (
        <Link href={`${BASE}/shop/?hour=${h.id}`} className="nm-link">
          What to wear now
        </Link>
      )}
    </p>
  );
}

function CalmSwitch() {
  const [calm, set] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- stored choice, only known in the browser
    set(document.documentElement.dataset.nmCalm === "1");
  }, []);
  return (
    <button
      type="button"
      className="nm-calm"
      role="switch"
      aria-checked={calm}
      onClick={() => {
        const next = !calm;
        set(next);
        if (next) document.documentElement.dataset.nmCalm = "1";
        else delete document.documentElement.dataset.nmCalm;
        try {
          localStorage.setItem("nomad-calm", next ? "1" : "");
        } catch {
          /* for this visit only */
        }
        dispatchEvent(new Event("nomad:calm"));
      }}
    >
      Reduce motion
      <i aria-hidden="true" />
    </button>
  );
}

function Foot() {
  return (
    <footer className="nm-foot">
      <div className="nm-foot-sky">
        <Word sun title="NOMAD" />
        {/* eslint-disable-next-line @next/next/no-img-element -- a finished layer of the opening picture */}
        <img src={layer("desert-crest", "land", 1440)} srcSet={`${layer("desert-crest", "land", 1440)} 1440w, ${layer("desert-crest", "land", 2560)} 2560w`} sizes="max(100vw, 1100px)" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="nm-foot-ground">
        <div className="nm-foot-cols">
          <nav aria-label="Shop">
            <h2>Shop</h2>
            <Link href={`${BASE}/shop/`}>Everything</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`${BASE}/shop/?c=${c.id}`}>
                {c.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="The brand">
            <h2>NOMAD</h2>
            <Link href={`${BASE}/lookbook/`}>Uniforms and campaign</Link>
            <Link href={`${BASE}/craft/`}>The mark and materials</Link>
            <Link href={`${BASE}/performance/`}>Outdoor</Link>
            <Link href={`${BASE}/about/`}>About</Link>
          </nav>
          <nav aria-label="Help">
            <h2>Help</h2>
            <Link href={`${BASE}/help/#delivery`}>Delivery and returns</Link>
            <Link href={`${BASE}/help/#sizes`}>Size guide</Link>
            <Link href={`${BASE}/help/#faq`}>Questions</Link>
            <Link href={`${BASE}/contact/`}>Contact</Link>
            <Link href={`${BASE}/account/`}>Account</Link>
          </nav>
          <div className="nm-foot-now">
            <DubaiNow />
            <CalmSwitch />
          </div>
        </div>
        <p className="nm-foot-note">
          NOMAD is a fictional brand: a concept website designed and built by Zenith Dubai. The clothes, prices and stock are invented, the photographs are AI-generated, and no order or payment is taken.{" "}
          <Link href="/websites/" className="nm-link">
            See the other concept websites
          </Link>
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ phone: his liquid glass bar */

function Tabs() {
  const { count, saved, panel, setPanel } = useNomad();
  const path = usePathname();
  const at = (p: string) => path.startsWith(`${BASE}${p}`);
  const active = panel === "bag" ? 4 : panel === "search" ? 2 : path === BASE || path === `${BASE}/` ? 0 : at("/shop") || at("/product") || at("/men") || at("/women") ? 1 : at("/wishlist") ? 3 : -1;
  return (
    <LiquidGlassTabBar
      className="nm-tabs"
      ariaLabel="NOMAD"
      active={active}
      onSelect={(i) => {
        if (i === 4) setPanel(panel === "bag" ? null : "bag");
        else if (i === 2) setPanel(panel === "search" ? null : "search");
        else if (panel) setPanel(null);
      }}
      tabs={[
        { label: "Home", href: `${BASE}/`, icon: <Icon name="home" /> },
        { label: "Shop", href: `${BASE}/shop/`, icon: <Icon name="shop" /> },
        { label: "Search", icon: <Icon name="search" /> },
        { label: "Saved", href: `${BASE}/wishlist/`, icon: <Icon name="heart" />, badge: saved.length || undefined },
        { label: "Bag", icon: <Icon name="bag" />, badge: count || undefined },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ from page to page through the O */

function Iris() {
  const path = usePathname();
  const [first] = useState(path);
  if (path === first) return null;
  return <div key={path} className="nm-iris" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ the frame */

export function NomadShell({ children }: { children: ReactNode }) {
  return (
    <NomadProvider>
      <div className="nm">
        <a href="#nm-main" className="nm-skip">
          Skip to content
        </a>
        <Header />
        <main id="nm-main">{children}</main>
        <Foot />
        <Menu />
        <Search />
        <Bag />
        <Quick />
        <LookPanel />
        <Tabs />
        <Iris />
      </div>
    </NomadProvider>
  );
}
