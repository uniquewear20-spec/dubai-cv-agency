"use client";

// DUNE's other pages: lookbook, craft and heritage, about, wishlist, account, help, contact, checkout and
// the order confirmation. The store works in the browser only: no account, payment or order leaves it.

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import RunwayLookbook from "@/components/ui/runway-lookbook";
import { DELIVERY, DESIGN_LANGUAGE, FAQ, FREE_SHIPPING, PHOTO, PRODUCTS, SIZE_GUIDE, SPEC_NOTE, aed, bySlug } from "@/lib/showcase/dune";
import { EnquiryForm } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Camel, LogoVertical } from "./Brand";
import { BASE, BagLines, ProductCard } from "./Chrome";
import { useDune } from "./store";

function PageHead({ label, title, lead }: { label: string; title: React.ReactNode; lead?: string }) {
  return (
    <header className="du-page-head">
      <p className="du-label">{label}</p>
      <h1 className="du-h2">{title}</h1>
      {lead && <p className="du-lead">{lead}</p>}
    </header>
  );
}

/* ───────── lookbook: the caravan ───────── */

const LOOKS = [
  { src: PHOTO.lookHoodieBack, alt: "Ridge Hoodie in espresso with the Wadi Cargo Pant", pieces: ["ridge-hoodie", "wadi-cargo", "nomad-cap"] },
  { src: PHOTO.lookJacket, alt: "Sirocco Shell over the Caravan Tee", pieces: ["sirocco-shell", "caravan-tee", "wadi-cargo"] },
  { src: PHOTO.lookPoloBack, alt: "Oasis Polo in sand", pieces: ["oasis-polo", "wadi-cargo"] },
  { src: PHOTO.lookSandSet, alt: "Ridge Hoodie in sand with the Rib Beanie", pieces: ["ridge-hoodie", "rib-beanie"] },
  { src: PHOTO.lookTee, alt: "Caravan Tee and the Caravan Pack", pieces: ["caravan-tee", "caravan-pack", "nomad-cap"] },
  { src: PHOTO.lookWoman, alt: "Sirocco Shell with the Rib Beanie", pieces: ["sirocco-shell", "rib-beanie"] },
];

export function Lookbook() {
  const { setQuick, add } = useDune();
  const looks = useMemo(
    () =>
      LOOKS.map((l) => ({
        src: l.src,
        alt: l.alt,
        keyed: true,
        pieces: l.pieces.map((slug) => {
          const p = bySlug(slug)!;
          return {
            name: p.name,
            price: aed(p.price),
            src: p.colours[0].shots[0].src || undefined,
            onAdd: () => (p.sizes.length === 1 ? add(p.slug, p.colours[0].id, p.sizes[0]) : setQuick(p.slug)),
          };
        }),
      })),
    [add, setQuick],
  );
  return (
    <>
      <RunwayLookbook
        className="du-runway"
        looks={looks}
        title="The caravan"
        blurb="Six looks walking the ridge. Scroll to bring the next one forward; the pieces it wears wait on the right."
        ctaLabel="Shop this look"
        onShopLook={(i) => setQuick(LOOKS[i].pieces[0])}
        ariaLabel="DUNE lookbook"
      />
      <section className="du-sec du-look-grid" aria-label="Campaign">
        <figure className="du-look-a">
          <Img src={PHOTO.lookDune} alt="Two figures crossing a dune ridge at dusk" sizes="(min-width: 900px) 66vw, 100vw" widths={[960, 1440, 1600]} />
        </figure>
        <figure className="du-look-b">
          <Img src={PHOTO.lookNight} alt="The Caravan Pack beside a fire under the stars" sizes="(min-width: 900px) 33vw, 100vw" widths={[800, 1200]} />
          <figcaption>Night, the second day.</figcaption>
        </figure>
      </section>
    </>
  );
}

/* ───────── craft and heritage ───────── */

export function Craft() {
  const ref = useReveal<HTMLElement>();
  return (
    <div className="du-craft-page">
      <PageHead label="Craft and heritage" title={<>One camel, <em>made the same way every time</em></>} lead="The emblem was first stitched as a single patch. Every DUNE piece now carries that same camel, traced line for line into one master file." />
      <section className="du-sec du-emblem" ref={ref}>
        <div className="du-emblem-art">
          <Camel size="100%" draw className="du-emblem-camel" title="The DUNE camel" />
        </div>
        <div className="du-emblem-rules">
          <h2 className="du-label">The embroidery standard</h2>
          <table className="du-table">
            <tbody>
              <tr>
                <th scope="row">Hoodie, tee, polo, jacket</th>
                <td>Left chest, 7 cm wide</td>
              </tr>
              <tr>
                <th scope="row">Back panels</th>
                <td>22 cm wide, 9 cm below the collar</td>
              </tr>
              <tr>
                <th scope="row">Cap and pack</th>
                <td>Front, 6 cm wide</td>
              </tr>
              <tr>
                <th scope="row">Beanie</th>
                <td>On the cuff, 8 cm with the wordmark</td>
              </tr>
              <tr>
                <th scope="row">Pants</th>
                <td>Left thigh, 5 cm</td>
              </tr>
              <tr>
                <th scope="row">Thread</th>
                <td>Cream satin stitch on dark cloth, espresso on sand</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="du-sec du-language" aria-labelledby="du-lang-h">
        <h2 id="du-lang-h" className="du-h2">
          What every piece <em>shares</em>
        </h2>
        <div className="du-lang-grid">
          {DESIGN_LANGUAGE.map((d) => (
            <div key={d.name}>
              <h3>{d.name}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="du-sec du-materials" aria-labelledby="du-mat-h">
        <h2 id="du-mat-h" className="du-h2">
          Materials, <em>piece by piece</em>
        </h2>
        <div className="du-mat-list">
          {PRODUCTS.map((p) => (
            <details key={p.slug}>
              <summary>
                <span>{p.name}</span>
                <em>{p.spec[0]?.items[0]}</em>
              </summary>
              {p.spec.map((g) => (
                <div key={g.title} className="du-spec-group">
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          ))}
        </div>
        <p className="du-small du-spec-note">{SPEC_NOTE}</p>
      </section>
    </div>
  );
}

/* ───────── about ───────── */

export function About() {
  return (
    <div className="du-about">
      <PageHead label="About" title={<>More than clothing. <em>It’s a mindset.</em></>} />
      <section className="du-sec du-about-body">
        <div className="du-about-copy">
          <p className="du-serif du-about-big">DUNE makes clothes for people who would rather be outside, a long way from where they started.</p>
          <p className="du-lead">The label takes its name and its emblem from the desert: the camel that crosses it, patient and built for distance, and the ground line it walks along. Each piece is heavyweight, finished properly and cut to move, in the browns of the dunes at the end of the day.</p>
          <p className="du-lead">Performance, luxury and heritage are not a slogan here; they are the three checks every piece has to pass.</p>
        </div>
        <LogoVertical width="min(320px, 70vw)" className="du-about-logo" />
      </section>
      <section className="du-sec du-concept-note" aria-labelledby="du-cn-h">
        <h2 id="du-cn-h" className="du-label">About this website</h2>
        <p>DUNE is a fictional brand. This is a concept website designed and built by Zenith Dubai to show what a premium fashion store can do: a scroll-driven WebGL film, a working bag, wishlist, search, filters and checkout flow, and pages for every part of the brand.</p>
        <p>The camel is traced from the client’s own embroidered patch; products, prices, stock and specifications are invented, and the photographs are AI-generated. No orders, payments or accounts are processed.</p>
        <Link href="/showcase/" className="du-cta">
          <span>See all Zenith Dubai concepts</span>
          <i aria-hidden />
        </Link>
      </section>
    </div>
  );
}

/* ───────── wishlist ───────── */

export function Wishlist() {
  const { wish } = useDune();
  const items = PRODUCTS.filter((p) => wish.includes(p.slug));
  return (
    <div className="du-sec">
      <PageHead label="Wishlist" title={items.length ? <>Saved for <em>later</em></> : <>Nothing saved <em>yet</em></>} lead={items.length ? `${items.length} ${items.length === 1 ? "piece" : "pieces"}, kept in this browser.` : "Tap the heart on any piece to keep it here."} />
      {items.length ? (
        <div className="du-grid-4">
          {items.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <Link href={`${BASE}/shop`} className="du-btn">
          Shop the collection
        </Link>
      )}
    </div>
  );
}

/* ───────── account (demo) ───────── */

export function Account() {
  const { orders, wish } = useDune();
  const [note, setNote] = useState(false);
  return (
    <div className="du-sec du-account">
      <PageHead label="Account" title={<>Your <em>DUNE</em></>} lead="Accounts are not connected in this concept. Your bag, wishlist and demo orders are kept in this browser." />
      <div className="du-account-grid">
        <form
          className="du-form du-signin"
          onSubmit={(e) => {
            e.preventDefault();
            setNote(true);
          }}
        >
          <h2 className="du-label">Sign in</h2>
          <label>
            <span>Email</span>
            <input type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Password</span>
            <input type="password" autoComplete="current-password" required />
          </label>
          <button type="submit" className="du-btn">
            Sign in
          </button>
          {note && (
            <p className="du-sent" role="status">
              Sign-in isn’t connected in this concept, so nothing was checked or stored.
            </p>
          )}
        </form>
        <div className="du-orders">
          <h2 className="du-label">Demo orders</h2>
          {orders.length ? (
            <ul>
              {orders.map((o) => (
                <li key={o.id}>
                  <strong>{o.id}</strong>
                  <span>{new Date(o.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span>
                    {o.lines.reduce((a, l) => a + l.qty, 0)} items, {aed(o.total)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="du-small">No demo orders yet.</p>
          )}
          <p className="du-small">
            {wish.length} saved in your <Link href={`${BASE}/wishlist`}>wishlist</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────── help ───────── */

export function Help() {
  return (
    <div className="du-sec du-help">
      <PageHead label="Help" title={<>Delivery, returns <em>and sizing</em></>} />
      <section id="delivery" className="du-help-block">
        <h2 className="du-label">Delivery</h2>
        <table className="du-table">
          <tbody>
            {DELIVERY.map((d) => (
              <tr key={d.id}>
                <th scope="row">{d.name}</th>
                <td>{d.note}</td>
                <td>{d.price ? aed(d.price) : "Free"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="du-small">GCC delivery would be free over {aed(FREE_SHIPPING)}. Returns within 30 days, unworn with tags, collected free in the UAE.</p>
      </section>
      <section id="sizes" className="du-help-block">
        <h2 className="du-label">Size guide, in centimetres</h2>
        <table className="du-table">
          <thead>
            <tr>
              <th scope="col">Size</th>
              <th scope="col">Chest</th>
              <th scope="col">Length</th>
              <th scope="col">Sleeve</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_GUIDE.map((r) => (
              <tr key={r.size}>
                <th scope="row">{r.size}</th>
                <td>{r.chest}</td>
                <td>{r.length}</td>
                <td>{r.sleeve}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section id="faq" className="du-help-block du-faq">
        <h2 className="du-label">Questions</h2>
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

/* ───────── contact ───────── */

export function Contact() {
  return (
    <div className="du-sec du-contact">
      <PageHead label="Contact" title={<>Write to <em>us</em></>} lead="Orders, sizing, press or wholesale. Messages from this concept reach Zenith Dubai, who designed it; DUNE itself is fictional." />
      <EnquiryForm
        site="dune"
        lang="en"
        prefix="du"
        interestOptions={["An order", "Sizing and fit", "Press", "Wholesale", "This website"]}
        labels={{
          name: "Your name",
          email: "Email",
          interest: "About",
          message: "Message",
          send: "Send message",
          sending: "Sending",
          sent: "Thank you. Your message reached Zenith Dubai, who built this concept; you’ll hear back by email.",
          errs: { missing: "Please fill in your name, email and message.", email: "Please check the email address.", rate: "Too many messages from this connection. Please try again later.", invalid: "Something in the form isn’t valid.", unavailable: "Messages can’t be sent right now. Please try again later." },
        }}
      />
    </div>
  );
}

/* ───────── checkout (demo) ───────── */

/** A short demo order number: base-36 time, so two orders never share one. */
function orderId() {
  return "DN-" + Date.now().toString(36).slice(-6).toUpperCase();
}

const PAY = [
  { id: "card", name: "Card", note: "Visa, Mastercard, Amex" },
  { id: "wallet", name: "Apple Pay or Google Pay", note: "On supported devices" },
  { id: "cod", name: "Cash on delivery", note: "UAE only" },
];

export function Checkout() {
  const { lines, subtotal, clear, saveOrder } = useDune();
  const router = useRouter();
  const [del, setDel] = useState("standard");
  const [pay, setPay] = useState("card");
  const [busy, setBusy] = useState(false);
  const d = DELIVERY.find((x) => x.id === del)!;
  const deliveryPrice = d.id === "gcc" && subtotal >= FREE_SHIPPING ? 0 : d.price;
  const total = subtotal + deliveryPrice;

  if (!lines.length)
    return (
      <div className="du-sec du-checkout-empty">
        <PageHead label="Checkout" title={<>Your bag is <em>empty</em></>} />
        <Link href={`${BASE}/shop`} className="du-btn">
          Shop the collection
        </Link>
      </div>
    );

  return (
    <div className="du-sec du-checkout">
      <PageHead label="Checkout" title={<>Almost <em>there</em></>} />
      <p className="du-demo-note" role="note">
        Demo checkout. No payment is taken, no card details are asked for, and no order is sent anywhere. The order is saved in this browser only.
      </p>
      <form
        className="du-checkout-grid"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setBusy(true);
          const id = orderId();
          saveOrder({
            id,
            at: new Date().toISOString(),
            lines: lines.map((l) => {
              const p = bySlug(l.slug)!;
              return { ...l, name: p.name, price: p.price, colourName: p.colours.find((c) => c.id === l.colour)?.name ?? l.colour };
            }),
            delivery: d.name,
            deliveryPrice,
            total,
            name: String(f.get("name") || ""),
            city: String(f.get("city") || ""),
          });
          clear();
          router.push(`${BASE}/checkout/confirmation?order=${id}`);
        }}
      >
        <div className="du-form">
          <fieldset>
            <legend className="du-label">Contact</legend>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </fieldset>
          <fieldset>
            <legend className="du-label">Delivery address</legend>
            <label>
              <span>Full name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Address</span>
              <input name="address" autoComplete="street-address" required />
            </label>
            <div className="du-form-row">
              <label>
                <span>City</span>
                <input name="city" autoComplete="address-level2" required />
              </label>
              <label>
                <span>Country</span>
                <select name="country" autoComplete="country-name" defaultValue="United Arab Emirates">
                  {["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              <span>Phone</span>
              <input name="phone" type="tel" autoComplete="tel" required />
            </label>
          </fieldset>
          <fieldset>
            <legend className="du-label">Delivery</legend>
            <div className="du-tiles">
              {DELIVERY.map((x) => (
                <label key={x.id} className="du-tile">
                  <input type="radio" name="delivery" value={x.id} checked={del === x.id} onChange={() => setDel(x.id)} />
                  <span>
                    <strong>{x.name}</strong>
                    <em>{x.note}</em>
                  </span>
                  <b>{(x.id === "gcc" && subtotal >= FREE_SHIPPING) || !x.price ? "Free" : aed(x.price)}</b>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="du-label">Payment</legend>
            <div className="du-tiles">
              {PAY.map((x) => (
                <label key={x.id} className="du-tile">
                  <input type="radio" name="pay" value={x.id} checked={pay === x.id} onChange={() => setPay(x.id)} />
                  <span>
                    <strong>{x.name}</strong>
                    <em>{x.note}</em>
                  </span>
                </label>
              ))}
            </div>
            <p className="du-small">A live store would hand payment to a payment provider here. This concept is not connected to one.</p>
          </fieldset>
        </div>
        <aside className="du-summary" aria-label="Order summary">
          <h2 className="du-label">Your order</h2>
          <BagLines />
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{aed(subtotal)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{deliveryPrice ? aed(deliveryPrice) : "Free"}</dd>
            </div>
            <div className="du-total">
              <dt>Total, VAT included</dt>
              <dd>{aed(total)}</dd>
            </div>
          </dl>
          <button type="submit" className="du-btn du-btn-full" disabled={busy}>
            Place demo order
          </button>
        </aside>
      </form>
    </div>
  );
}

export function Confirmation() {
  const q = useSearchParams();
  const { orders } = useDune();
  const o = orders.find((x) => x.id === q.get("order"));
  return (
    <div className="du-sec du-confirm">
      <Camel size={110} draw className="du-confirm-camel" />
      <PageHead label="Demo order" title={o ? <>Thank you{o.name ? `, ${o.name.split(" ")[0]}` : ""}. <em>{o.id}</em></> : <>Order <em>not found</em></>} lead={o ? "This order exists only in your browser. Nothing was charged and nothing will be delivered: DUNE is a concept store." : "Demo orders are kept in the browser they were placed in."} />
      {o && (
        <div className="du-confirm-box">
          <ul>
            {o.lines.map((l) => (
              <li key={l.key}>
                <span>
                  {l.qty} × {l.name}
                  <em>
                    {l.colourName}
                    {l.size !== "One size" ? `, ${l.size}` : ""}
                  </em>
                </span>
                <span>{aed(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <p>
            <span>{o.delivery}</span>
            <span>{o.deliveryPrice ? aed(o.deliveryPrice) : "Free"}</span>
          </p>
          <p className="du-total">
            <span>Total</span>
            <span>{aed(o.total)}</span>
          </p>
        </div>
      )}
      <Link href={`${BASE}/shop`} className="du-btn">
        Back to the shop
      </Link>
    </div>
  );
}
