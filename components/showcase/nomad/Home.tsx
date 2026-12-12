"use client";

// NOMAD's home page: the hero film, then the collection it hands over to, the campaign, what the label
// stands for, the categories, the craft and the dispatch (in the footer).

import Link from "next/link";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { CATEGORIES, PHOTO, PRODUCTS } from "@/lib/showcase/nomad";
import { Camel } from "./Brand";
import { BASE, Magnetic, ProductCard } from "./Chrome";
import { Hero } from "./Hero";
import { ShopTheLook } from "./ShopTheLook";

const CATEGORY_IMG: Record<string, string> = {
  hoodies: PHOTO.hoodieFront,
  "t-shirts": PHOTO.teeFront,
  polos: PHOTO.poloFront,
  jackets: PHOTO.jacketFront,
  pants: PHOTO.pantsFront,
  headwear: PHOTO.capFront,
  accessories: PHOTO.backpackFront,
};

function Collection() {
  const ref = useReveal<HTMLElement>();
  const featured = ["ridge-hoodie", "sirocco-shell", "oasis-polo", "caravan-pack"].map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <section id="du-collection" className="du-sec du-collection" ref={ref}>
      <div className="du-sec-head">
        <Camel size={74} className="du-sec-camel" />
        <h2 className="du-h2">
          The first collection, <em>cut for the long way round</em>
        </h2>
        <p className="du-lead">Heavyweight cotton, technical shells and the pieces you pack for a week away, in black, charcoal and sand, with the same small camel on every one.</p>
      </div>
      <div className="du-grid-4">
        {featured.map((p, i) => (
          <ProductCard key={p.slug} p={p} priority={i < 2} />
        ))}
      </div>
      <div className="du-sec-foot">
        <Magnetic>
          <Link href={`${BASE}/shop`} className="du-cta du-cta-main" data-cursor="Shop">
            <span>Shop the collection</span>
            <i aria-hidden />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}

function Campaign() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="du-campaign" ref={ref} aria-labelledby="du-campaign-h">
      <div className="du-campaign-img du-reveal-img" data-cursor="Lookbook">
        <Link href={`${BASE}/lookbook`} aria-label="Open the lookbook">
          <Img src={PHOTO.lookCampaign} alt="Two figures crossing a dune ridge at dusk in NOMAD outerwear" sizes="100vw" widths={[960, 1440, 1600]} />
        </Link>
      </div>
      <div className="du-campaign-copy">
        <p className="du-label">The campaign</p>
        <h2 id="du-campaign-h" className="du-h2">
          Built for those who <em>go further</em>
        </h2>
        <p className="du-lead">Set between the dunes and the mountains, from first light to the hour the sand turns cold.</p>
        <Link href={`${BASE}/lookbook`} className="du-cta">
          <span>See the lookbook</span>
          <i aria-hidden />
        </Link>
      </div>
    </section>
  );
}

const PILLARS = [
  { word: "Performance", line: "Fabrics chosen for heat, wind and long days: dense cotton that breathes, a shell that sheds sand, seams that hold." },
  { word: "Luxury", line: "Weight you can feel, finishing you can see: brushed interiors, satin-stitched embroidery, hardware made for us." },
  { word: "Heritage", line: "The camel and the caravan routes it carried: patience, endurance and the craft of travelling well." },
];

function Philosophy() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="du-philo" ref={ref} aria-labelledby="du-philo-h">
      <h2 id="du-philo-h" className="du-philo-h">
        More than clothing. <em>It’s a mindset.</em>
      </h2>
      <div className="du-philo-cols">
        {PILLARS.map((p) => (
          <div key={p.word} className="du-philo-col">
            <h3 className="du-cap">{p.word}</h3>
            <p>{p.line}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Categories() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="du-sec du-cats" ref={ref} aria-labelledby="du-cats-h">
      <div className="du-sec-row">
        <h2 id="du-cats-h" className="du-h2">
          Shop by <em>piece</em>
        </h2>
        <Link href={`${BASE}/shop`} className="du-cta">
          <span>Everything</span>
          <i aria-hidden />
        </Link>
      </div>
      <div className="du-cat-grid">
        {CATEGORIES.map((c) => (
          <Link key={c.id} href={`${BASE}/shop?c=${c.id}`} className="du-cat" data-cursor="Shop">
            <span className="du-cat-img">
              <Img src={CATEGORY_IMG[c.id]} alt="" sizes="(min-width: 900px) 33vw, 50vw" widths={[480, 800, 1200]} />
            </span>
            <span className="du-cat-name">{c.name}</span>
            <span className="du-cat-line">{c.line}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Craft() {
  const ref = useReveal<HTMLElement>();
  return (
    <section className="du-craft-band" ref={ref} aria-labelledby="du-craft-h">
      <div className="du-craft-img du-reveal-img">
        <Img src={PHOTO.camelMacro} alt="The camel embroidered in cream thread on black fleece, close up" sizes="(min-width: 900px) 50vw, 100vw" widths={[800, 1200, 1600]} />
      </div>
      <div className="du-craft-copy">
        <p className="du-label">Craft</p>
        <h2 id="du-craft-h" className="du-h2">
          One camel, <em>stitched the same way every time</em>
        </h2>
        <p className="du-lead">The emblem is embroidered from one master file in raised cream satin stitch: the same proportions, placement and thread on every hoodie, tee, cap and bag.</p>
        <dl className="du-specs">
          <div>
            <dt>Hoodie fleece</dt>
            <dd>480 gsm cotton, brushed inside</dd>
          </div>
          <div>
            <dt>Tee jersey</dt>
            <dd>260 gsm, garment-dyed</dd>
          </div>
          <div>
            <dt>Shell</dt>
            <dd>3-layer ripstop with taped seams</dd>
          </div>
        </dl>
        <p className="du-small">Proposed specifications for a concept brand. Nothing here has been produced or tested.</p>
        <Link href={`${BASE}/craft`} className="du-cta">
          <span>Craft and heritage</span>
          <i aria-hidden />
        </Link>
      </div>
    </section>
  );
}

export default function NomadHome() {
  return (
    <>
      <Hero />
      <Collection />
      <ShopTheLook />
      <Campaign />
      <Philosophy />
      <Categories />
      <Craft />
    </>
  );
}
