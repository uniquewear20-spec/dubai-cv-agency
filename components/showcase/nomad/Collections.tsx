"use client";

// The collection pages: Men, Women, Unisex, Performance and Accessories. Each opens on its own editorial frame
// (an ambassador, the collection's name set large), then the pieces grouped by what they are, then the uniforms
// to shop head to toe. The same product data as the shop, cut a different way.

import Link from "next/link";
import { useMemo } from "react";
import { CATEGORIES, PHOTO, PRODUCTS, type Product } from "@/lib/showcase/nomad";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { BASE, ProductCard } from "./Chrome";
import { ShopTheLook } from "./ShopTheLook";

export type CollectionKey = "men" | "women" | "unisex" | "performance" | "accessories";

const CONFIG: Record<CollectionKey, { title: string; kicker: string; lead: string; image: string; alt: string; who?: "him" | "her"; pick: (p: Product) => boolean; shop: string }> = {
  men: {
    title: "Men",
    kicker: "The men's collection",
    lead: "Heavy fleece, technical shells, cargo and wool, cut for a man who travels light and goes far. Every unisex piece, and the ones cut for him.",
    image: PHOTO.wornHoodieClose,
    alt: "The ambassador in the Ridge Hoodie, the camel and NOMAD small on the left chest",
    who: "him",
    pick: (p) => p.gender === "men" || p.gender === "unisex",
    shop: `${BASE}/shop?for=men`,
  },
  women: {
    title: "Women",
    kicker: "The women's collection",
    lead: "The cropped hoodie, the wide cargo and every unisex piece, worn by our ambassador from the dune ridge to the city.",
    image: PHOTO.wornHerShell,
    alt: "The ambassador in the Rib Beanie, Sirocco Shell and Wadi Cargo, head to toe",
    who: "her",
    pick: (p) => p.gender === "women" || p.gender === "unisex",
    shop: `${BASE}/shop?for=women`,
  },
  unisex: {
    title: "Unisex",
    kicker: "Cut for both",
    lead: "Most of NOMAD is made to be shared: the same pieces on both ambassadors, in sizes from XS to XXL.",
    image: PHOTO.wornRidgeFull,
    alt: "The Ridge uniform head to toe: cap, hoodie and cargo pant",
    pick: (p) => p.gender === "unisex",
    shop: `${BASE}/shop?for=unisex`,
  },
  performance: {
    title: "Performance",
    kicker: "Built to move",
    lead: "Technical fabrics and cuts for heat, wind and long days on foot: grid fleece, stretch shells, ripstop and the runner. Specifications are design proposals; nothing has been tested.",
    image: PHOTO.wornShellEditorial,
    alt: "The ambassador in the Sirocco Shell, the Rib Beanie and the pack, in a pale haze",
    pick: (p) => !!p.collections?.includes("performance"),
    shop: `${BASE}/shop?col=performance`,
  },
  accessories: {
    title: "Accessories",
    kicker: "Caps, bags and the rest",
    lead: "Structured and technical caps, knits, packs from a crossbody to a weekender, and the scarf, gloves, socks and belt that finish a uniform.",
    image: PHOTO.legionCap,
    alt: "The Legion Cap in sand with its neck flap",
    pick: (p) => p.group === "accessories" || p.group === "bags",
    shop: `${BASE}/shop?g=accessories`,
  },
};

export function CollectionPage({ id }: { id: CollectionKey }) {
  const c = CONFIG[id];
  const ref = useReveal<HTMLElement>();
  const groups = useMemo(() => {
    const list = PRODUCTS.filter(c.pick);
    return CATEGORIES.map((cat) => ({ cat, items: list.filter((p) => p.category === cat.id) })).filter((g) => g.items.length);
  }, [c]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="du-colpage">
      <header className="du-colhero">
        <div className="du-colhero-img">
          <Img src={c.image} alt={c.alt} sizes="(min-width: 900px) 50vw, 100vw" widths={[800, 1200, 1600]} eager />
        </div>
        <div className="du-colhero-copy">
          <p className="du-label">{c.kicker}</p>
          <h1 className="du-colhero-title">{c.title}</h1>
          <p className="du-lead">{c.lead}</p>
          <nav className="du-colhero-cats" aria-label={`${c.title}: categories`}>
            {groups.map((g) => (
              <a key={g.cat.id} href={`#c-${g.cat.id}`}>
                {g.cat.name} <span>{g.items.length}</span>
              </a>
            ))}
          </nav>
          <Link href={c.shop} className="du-cta">
            <span>Filter all {total} pieces</span>
            <i aria-hidden />
          </Link>
        </div>
      </header>
      <section className="du-sec du-colgroups" ref={ref} aria-label={`${c.title}: the pieces`}>
        {groups.map((g) => (
          <div key={g.cat.id} id={`c-${g.cat.id}`} className="du-colgroup">
            <div className="du-colgroup-head">
              <h2 className="du-h3">{g.cat.name}</h2>
              <p>{g.cat.line}</p>
            </div>
            <div className="du-grid-4">
              {g.items.map((p, i) => (
                <ProductCard key={p.slug} p={p} priority={i < 2} />
              ))}
            </div>
          </div>
        ))}
      </section>
      {c.who !== undefined || id === "unisex" ? <ShopTheLook who={c.who} /> : null}
    </div>
  );
}
