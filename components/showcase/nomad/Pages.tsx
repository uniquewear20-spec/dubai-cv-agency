"use client";

// The mark, about, saved pieces, account, help, contact and the demo checkout.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { EnquiryForm } from "../kit/EnquiryForm";
import { DELIVERY, FAQ, FREE_SHIPPING, ONE, PIECES, aed, bySlug } from "@/lib/showcase/nomad/pieces";
import { Camel, Signature, Word } from "./brand";
import { BagLines, Card } from "./Chrome";
import Mark from "./Mark";
import { ShoeTable, SizeTable } from "./Product";
import { useNomad } from "./store";
import { BASE, Pic } from "./ui";

function Head({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="nm-head">
      <h1 className="nm-big">{title}</h1>
      {children && <div className="nm-lead">{children}</div>}
    </header>
  );
}

/* ------------------------------------------------------------------ the mark */

const PLACES = [
  { view: "ridge-hoodie-mark", title: "Over the heart", text: "On the wearer’s left chest, about nine centimetres wide, whatever the size of the piece. On the Erg hoodie, whose left chest is a pocket, it moves to the right.", slug: "ridge-hoodie" },
  { view: "wadi-cargo-mark", title: "On the flap of a pocket", text: "Trousers carry the camel alone, without the name, on the right thigh pocket.", slug: "wadi-cargo" },
  { view: "sirocco-shell-back", title: "Under the collar", text: "A second, smaller camel at the back of the neck, for whoever walks behind you.", slug: "sirocco-shell" },
  { view: "haboob-windbreaker-back", title: "Across the shoulders", text: "Once, on the lightest shell: NOMAD on the black yoke, where the wind hits it.", slug: "haboob-windbreaker" },
  { view: "medina-court-heel", title: "At the heel", text: "Shoes are marked low and at the back, in thread on suede.", slug: "medina-court" },
  { view: "liwa-duffel-strap", title: "On the strap", text: "Bags carry it in brass foil on the leather, small enough to be missed.", slug: "liwa-duffel" },
];

export function Craft() {
  return (
    <>
      <Mark page />
      <section className="nm-sec nm-official">
        <div>
          <h2 className="nm-mid">The camel and the name</h2>
          <p>A camel walking on the line of a dune, and five letters with the sun in the second one. Together they are the signature. Apart, the camel does the quiet work.</p>
          <p className="nm-small">The drawing and the lettering are used exactly as they were drawn, at every size.</p>
        </div>
        <Signature />
        <div className="nm-official-one">
          <Camel title="The camel on its own" />
          <Word title="The name on its own" sun />
        </div>
      </section>
      <section className="nm-sec nm-places">
        <h2 className="nm-mid">Where it goes</h2>
        <ul>
          {PLACES.map((x) => (
            <li key={x.view}>
              <Link href={`${BASE}/product/${x.slug}/`}>
                <Pic view={x.view} sizes="(max-width: 760px) 100vw, 32vw" />
              </Link>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <Link href={`${BASE}/product/${x.slug}/`} className="nm-link">
                {bySlug(x.slug)!.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="nm-sec nm-stuff">
        <h2 className="nm-mid">Six materials, five colours</h2>
        <table className="nm-table">
          <thead>
            <tr>
              <th scope="col">Cloth</th>
              <th scope="col">Used for</th>
              <th scope="col">Marked with</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Brushed cotton fleece, about 480 gsm", "Ridge and Liwa hoodies", "Stitching"],
              ["Cotton jersey, piqué and twill", "Tee, polo, overshirt, trousers, caps", "Stitching"],
              ["Matte shells and coated nylon", "Sirocco, Shamal, Haboob, Erg pack", "Heat transfer"],
              ["Lambswool and merino", "Dune Knit, scarf, beanies", "Stitching or a woven label"],
              ["Leather and suede", "Packs, weekender, shoes", "Brass foil or stitching"],
              ["Dense canvas", "Duffel, crossbody", "Stitching"],
            ].map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="nm-small">Design proposals for a concept brand: nothing has been produced or tested.</p>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ about */

export function About() {
  return (
    <>
      <header className="nm-about-top">
        <Pic view="desert-slope" sizes="100vw" eager style={{ objectPosition: "50% 70%" }} />
        <h1 className="nm-big">The desert has five climates, and they all happen today</h1>
      </header>
      <section className="nm-sec nm-about">
        <p className="nm-mid">Before sunrise you can see your breath. By noon the sand is too hot to sit on. At four the wind gets up, at six the colour goes, and by nine you want wool.</p>
        <div>
          <p>NOMAD starts from that day instead of a season. The range is twenty-six pieces and no more, sorted by the hour you would reach for them. A piece earns its place by working with the one before it and the one after.</p>
          <p>The colours are the ones already out there: sand, bone, olive, umber, charcoal and black. The mark is small, because the people who should know it will.</p>
          <p>Nothing is made to be new for long. When a piece can be better, it is changed; when it cannot, it stays.</p>
        </div>
      </section>
      <section className="nm-about-pair" aria-label="From the campaign">
        <Pic view="desert-camel" sizes="(max-width: 760px) 100vw, 60vw" />
        <Pic view="desert-her" sizes="(max-width: 760px) 100vw, 40vw" />
      </section>
      <section className="nm-sec nm-about-note" id="concept">
        <h2 className="nm-mid">About this website</h2>
        <p>NOMAD is a fictional brand. This is a concept website designed and built by Zenith Dubai to show what a fashion store can be: an opening that plays a whole day as you scroll, a range you walk through by the hour, cloth you can light yourself, and a complete shop behind it with search, filters, saved pieces, a bag and a checkout.</p>
        <p>The products, prices, stock and specifications are invented and the photographs are AI-generated. No order, payment or account is processed.</p>
        <Link href="/websites/" className="nm-btn">
          See the other concept websites
        </Link>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ saved */

export function Saved() {
  const { saved } = useNomad();
  const list = PIECES.filter((p) => saved.includes(p.slug));
  return (
    <>
      <Head title={list.length ? "Saved" : "Nothing saved yet"}>{list.length ? `${list.length} ${list.length === 1 ? "piece" : "pieces"}, kept in this browser.` : "Tap the heart on a piece and it waits for you here."}</Head>
      <div className="nm-shop-flat">
        {list.length ? (
          <ul className="nm-grid">
            {list.map((p) => (
              <li key={p.slug}>
                <Card p={p} />
              </li>
            ))}
          </ul>
        ) : (
          <Link href={`${BASE}/shop/`} className="nm-btn">
            Shop the range
          </Link>
        )}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ account (demonstration) */

export function Account() {
  const { orders, saved } = useNomad();
  const [told, setTold] = useState(false);
  return (
    <>
      <Head title="Your NOMAD">Accounts are not connected in this concept. Your bag, saved pieces and demo orders are kept in this browser only.</Head>
      <div className="nm-two">
        <form
          className="nm-form"
          onSubmit={(e) => {
            e.preventDefault();
            setTold(true);
          }}
        >
          <h2>Sign in</h2>
          <label>
            <span>Email</span>
            <input type="email" autoComplete="off" required />
          </label>
          <label>
            <span>Password</span>
            <input type="password" autoComplete="off" required />
          </label>
          <p className="nm-small">A demonstration: please don’t use a real password.</p>
          <button type="submit" className="nm-btn">
            Sign in
          </button>
          {told && (
            <p role="status" className="nm-told">
              Sign-in isn’t connected in this concept. Nothing was checked, sent or stored.
            </p>
          )}
        </form>
        <section aria-labelledby="nm-orders">
          <h2 id="nm-orders">Demo orders</h2>
          {orders.length ? (
            <ul className="nm-orders">
              {orders.map((o) => (
                <li key={o.id}>
                  <Link href={`${BASE}/checkout/confirmation/?order=${o.id}`} className="nm-link nm-num">
                    {o.id}
                  </Link>
                  <span>{new Date(o.at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                  <span className="nm-num">
                    {o.lines.reduce((a, l) => a + l.qty, 0)} items, {aed(o.total)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="nm-small">None yet. The checkout will make one.</p>
          )}
          <p>
            <Link href={`${BASE}/wishlist/`} className="nm-link">
              Saved pieces ({saved.length})
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ help */

export function Help() {
  const [inch, setInch] = useState(false);
  return (
    <>
      <Head title="Delivery, sizes, questions" />
      <div className="nm-help">
        <section id="delivery">
          <h2 className="nm-mid">Delivery and returns</h2>
          <table className="nm-table">
            <tbody>
              {DELIVERY.map((d) => (
                <tr key={d.id}>
                  <th scope="row">{d.name}</th>
                  <td>{d.note}</td>
                  <td className="nm-num">{d.price ? aed(d.price) : "Free"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>GCC delivery would be free over {aed(FREE_SHIPPING)}. Returns within 30 days, unworn and with the tags, collected free in the UAE.</p>
          <p className="nm-small">These are the terms of a concept store. Nothing is sold or sent.</p>
        </section>
        <section id="sizes">
          <h2 className="nm-mid">Sizes</h2>
          <div className="nm-picks" role="group" aria-label="Units">
            <button type="button" className="nm-pick" aria-pressed={!inch} onClick={() => setInch(false)}>
              Centimetres
            </button>
            <button type="button" className="nm-pick" aria-pressed={inch} onClick={() => setInch(true)}>
              Inches
            </button>
          </div>
          <h3>Clothing, measured on the garment</h3>
          <SizeTable inch={inch} />
          <h3>Footwear</h3>
          <ShoeTable inch={inch} />
        </section>
        <section id="faq">
          <h2 className="nm-mid">Questions</h2>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <Link href={`${BASE}/contact/`} className="nm-btn nm-btn-line">
            Ask something else
          </Link>
        </section>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ contact */

export function Contact() {
  return (
    <>
      <Head title="Write to us">NOMAD is fictional; messages from this page reach Zenith Dubai, who designed it.</Head>
      <div className="nm-two">
        <EnquiryForm
          site="nomad"
          lang="en"
          prefix="nm"
          interestOptions={["This website", "A website like this", "Sizing and fit", "Press"]}
          labels={{
            name: "Your name",
            email: "Email",
            interest: "About",
            message: "Message",
            send: "Send message",
            sending: "Sending",
            sent: "Thank you. Your message reached Zenith Dubai, who built this concept. You will hear back by email.",
            errs: { missing: "Please fill in your name, email and message.", email: "Please check the email address.", rate: "Too many messages from this connection. Please try again later.", invalid: "Something in the form isn’t valid.", unavailable: "Messages can’t be sent right now. Please try again later." },
          }}
        />
        <Pic view="desert-camel" sizes="(max-width: 1020px) 100vw, 45vw" className="nm-two-pic" />
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ checkout (demonstration) */

const orderId = () => `NM-${Date.now().toString(36).slice(-6).toUpperCase()}`;
const PAY = [
  { id: "card", name: "Card", note: "Visa, Mastercard, Amex" },
  { id: "wallet", name: "Apple Pay or Google Pay", note: "On supported devices" },
  { id: "cod", name: "Cash on delivery", note: "UAE only" },
];

export function Checkout() {
  const { lines, subtotal, clear, saveOrder } = useNomad();
  const router = useRouter();
  const [del, setDel] = useState("standard");
  const [pay, setPay] = useState("card");
  const [busy, setBusy] = useState(false);
  const d = DELIVERY.find((x) => x.id === del)!;
  const free = d.id === "gcc" && subtotal >= FREE_SHIPPING;
  const fee = free ? 0 : d.price;
  if (!lines.length && !busy)
    return (
      <>
        <Head title="Your bag is empty">There is nothing to check out yet.</Head>
        <div className="nm-shop-flat">
          <Link href={`${BASE}/shop/`} className="nm-btn">
            Shop the range
          </Link>
        </div>
      </>
    );
  return (
    <>
      <Head title="Demo checkout">
        <p role="note">No payment is taken, no card details are asked for and no order is sent anywhere. What you type stays in this browser.</p>
      </Head>
      <form
        className="nm-two nm-checkout"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setBusy(true);
          const id = orderId();
          saveOrder({ id, at: new Date().toISOString(), lines: lines.map((l) => ({ ...l, name: bySlug(l.slug)!.name, price: bySlug(l.slug)!.price, colourName: bySlug(l.slug)!.colour.name })), delivery: d.name, deliveryPrice: fee, total: subtotal + fee, name: String(f.get("name") || ""), city: String(f.get("city") || "") });
          clear();
          router.push(`${BASE}/checkout/confirmation/?order=${id}`);
        }}
      >
        <div className="nm-form">
          <fieldset>
            <legend>Where it would go</legend>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Full name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Address</span>
              <input name="address" autoComplete="street-address" required />
            </label>
            <div className="nm-form-row">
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
            <legend>Delivery</legend>
            {DELIVERY.map((x) => (
              <label key={x.id} className="nm-choice">
                <input type="radio" name="delivery" value={x.id} checked={del === x.id} onChange={() => setDel(x.id)} />
                <span>
                  <b>{x.name}</b>
                  {x.note}
                </span>
                <span className="nm-num">{!x.price || (x.id === "gcc" && subtotal >= FREE_SHIPPING) ? "Free" : aed(x.price)}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Payment</legend>
            {PAY.map((x) => (
              <label key={x.id} className="nm-choice">
                <input type="radio" name="pay" value={x.id} checked={pay === x.id} onChange={() => setPay(x.id)} />
                <span>
                  <b>{x.name}</b>
                  {x.note}
                </span>
              </label>
            ))}
            <p className="nm-small">A live store would hand over to a payment provider here. This concept is not connected to one.</p>
          </fieldset>
        </div>
        <aside className="nm-sum" aria-label="Order summary">
          <h2>Your order</h2>
          <BagLines still />
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd className="nm-num">{aed(subtotal)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd className="nm-num">{fee ? aed(fee) : "Free"}</dd>
            </div>
            <div>
              <dt>Total, VAT included</dt>
              <dd className="nm-num">{aed(subtotal + fee)}</dd>
            </div>
          </dl>
          <button type="submit" className="nm-btn nm-btn-full" disabled={busy}>
            Place demo order
          </button>
        </aside>
      </form>
    </>
  );
}

export function Confirmation() {
  const id = useSearchParams().get("order");
  const { orders } = useNomad();
  const o = orders.find((x) => x.id === id);
  return (
    <>
      <Head title={o ? `Thank you${o.name ? `, ${o.name.split(" ")[0]}` : ""}` : "No order here"}>
        {o ? (
          <>
            Demo order <b className="nm-num">{o.id}</b> is saved in this browser only. Nothing was charged and nothing will be delivered: NOMAD is a concept store.
          </>
        ) : (
          "Demo orders are kept in the browser they were placed in."
        )}
      </Head>
      <div className="nm-shop-flat nm-confirm">
        {o && (
          <dl className="nm-sum">
            {o.lines.map((l) => (
              <div key={l.key}>
                <dt>
                  {l.qty} × {l.name}
                  <span className="nm-small">
                    {l.colourName}
                    {l.size === ONE ? "" : `, ${l.size}`}
                  </span>
                </dt>
                <dd className="nm-num">{aed(l.price * l.qty)}</dd>
              </div>
            ))}
            <div>
              <dt>{o.delivery}</dt>
              <dd className="nm-num">{o.deliveryPrice ? aed(o.deliveryPrice) : "Free"}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd className="nm-num">{aed(o.total)}</dd>
            </div>
          </dl>
        )}
        <Link href={`${BASE}/shop/`} className="nm-btn">
          Back to the shop
        </Link>
      </div>
    </>
  );
}

