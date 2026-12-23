"use client";

// The lookbook. The client's runway stage carries the six uniforms: scroll brings the next one forward, its pieces wait
// beside it. Under it, the campaign as a walk from the road at dawn to the fire.
import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import RunwayLookbookStage from "@/components/ui/runway-lookbook-stage";
import { HOURS, LOOKS, ONE, aed, bySlug } from "@/lib/showcase/nomad/pieces";
import { ALL_VIEWS, pic } from "@/lib/showcase/nomad/photos";
import { useNomad } from "./store";
import { BASE, Pic, useIn } from "./ui";

export default function Walk() {
  const { add, setQuick, count } = useNomad();
  const act = useRef({ add, setQuick });
  useEffect(() => {
    act.current = { add, setQuick };
  });
  const looks = useMemo(
    () =>
      LOOKS.map((l) => ({
        src: pic(l.view, 1400, true),
        alt: ALL_VIEWS[l.view].alt,
        products: l.parts.map((x) => {
          const p = bySlug(x.slug)!;
          return { name: p.name, price: aed(p.price), src: pic(p.stand, 420, true), href: `${BASE}/product/${p.slug}/`, onAdd: () => (p.sizes[0] === ONE ? act.current.add(p.slug, ONE) : act.current.setQuick(p.slug)) };
        }),
      })),
    [],
  );
  return (
    <>
      <h1 className="nm-vh">Uniforms and campaign</h1>
      <div className="nm-stage-wrap">
        <RunwayLookbookStage
          looks={looks}
          header={false}
          height="100svh"
          nav={HOURS.map((h) => ({ label: h.name, href: `${BASE}/shop/?hour=${h.id}` }))}
          activeNav={-1}
          title="Uniforms"
          blurb="Six ways to be dressed for the desert, head to foot. Scroll to bring the next one forward; its pieces wait on the right."
          ctaLabel="Shop the look"
          onShopLook={(i) => act.current.setQuick(LOOKS[i]?.parts.find((x) => bySlug(x.slug)!.sizes[0] !== ONE)?.slug ?? null)}
          cartCount={count}
          loop={false}
          fontSrc={null}
          ariaLabel="The six NOMAD uniforms"
        />
      </div>
      <Campaign />
    </>
  );
}

type Plate = { view: string; text?: string; slug?: string; kind: "full" | "wide" | "tall"; focus?: string };
const PLATES: Plate[][] = [
  [{ view: "desert-above", kind: "full", text: "Seen from high up, the desert has already been drawn. We only followed the lines." }],
  [
    { view: "campaign-road", kind: "wide", text: "05:50. The Haboob and the Khamsin on the road out.", slug: "haboob-windbreaker" },
    { view: "desert-rider", kind: "tall", text: "Wool against the cold: where the scarf comes from." },
  ],
  [
    { view: "desert-slope", kind: "tall", text: "Noon and night on one dune." },
    { view: "campaign-storm", kind: "wide", text: "16:40. The Shamal in the wind it is named after.", slug: "shamal-anorak" },
  ],
  [{ view: "desert-away", kind: "full", text: "Sand, umber, bone, black. The range has the colours it was found in." }],
  [
    { view: "campaign-crest", kind: "wide", text: "18:05. Ridge Hoodie and Sirocco Shell.", slug: "ridge-hoodie", focus: "68% 50%" },
    { view: "desert-her", kind: "tall", text: "A cape, a camel, no hurry." },
  ],
  [
    { view: "desert-camel", kind: "wide", text: "The one the mark is drawn from." },
    { view: "dune-knit-worn", kind: "tall", text: "The Dune Knit under the Shamal Scarf.", slug: "dune-knit" },
  ],
  [{ view: "desert-camp", kind: "full", text: "Somebody else’s fire, a long way off." }],
  [
    { view: "campaign-city", kind: "wide", text: "And back in town, the same clothes in the rain.", slug: "wadi-wide-cargo", focus: "56% 50%" },
    { view: "sirocco-shell-back", kind: "tall", text: "The small camel under the collar.", slug: "sirocco-shell" },
  ],
];

function Campaign() {
  return (
    <section className="nm-walk" aria-label="The campaign">
      <header className="nm-sec">
        <h2 className="nm-big">From the road to the fire</h2>
        <p className="nm-lead">Two people, one day, everything they need on their backs.</p>
      </header>
      {PLATES.map((row, i) => (
        <Row key={i} row={row} />
      ))}
      <div className="nm-sec nm-walk-end">
        <p className="nm-mid">Everything they wear is in the range.</p>
        <Link href={`${BASE}/shop/`} className="nm-btn">
          Shop the range
        </Link>
      </div>
    </section>
  );
}
function Row({ row }: { row: Plate[] }) {
  const ref = useIn<HTMLDivElement>();
  return (
    <div className="nm-walk-row" data-n={row.length} data-first={row[0].kind} ref={ref}>
      {row.map((x) => (
        <figure key={x.view} data-kind={x.kind}>
          <div>
            <Pic view={x.view} sizes={x.kind === "full" ? "100vw" : x.kind === "wide" ? "(max-width: 760px) 100vw, 64vw" : "(max-width: 760px) 100vw, 34vw"} style={{ objectPosition: x.focus }} />
          </div>
          {x.text && (
            <figcaption>
              {x.text}{" "}
              {x.slug && (
                <Link href={`${BASE}/product/${x.slug}/`} className="nm-link">
                  {bySlug(x.slug)!.name}
                </Link>
              )}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
