"use client";

// A side-by-side check for the client: each garment from the original reference next to its 4K version,
// with the wordmark applied where the original lettering was. Not linked from the site.

import { PRODUCTS } from "@/lib/showcase/nomad";
import { ShotImg } from "./Shot";

const ORDER: [string, string, string][] = [
  ["hoodie", "ridge-hoodie", "Black hoodie"],
  ["tee", "caravan-tee", "Charcoal T-shirt"],
  ["polo", "oasis-polo", "Sand polo"],
  ["jacket", "sirocco-shell", "Black technical jacket"],
  ["pants", "wadi-cargo", "Black pants"],
  ["cap", "nomad-cap", "Black cap"],
  ["beanie", "rib-beanie", "Sand beanie"],
  ["backpack", "caravan-pack", "Black backpack"],
];

export default function Verify() {
  return (
    <div className="du-sec du-verify">
      <header className="du-page-head">
        <p className="du-label">For review</p>
        <h1 className="du-h2">
          Your originals, <em>recreated</em>
        </h1>
        <p className="du-lead">
          Left: the garment cut from your original image. Right: the same photograph sharpened to 4K, with the camel left exactly as it is. The only change is the
          lettering under it, which is now the NOMAD wordmark with the sunset E, in the same place and at the same size.
        </p>
      </header>
      <ol className="du-verify-list">
        {ORDER.map(([ref, slug, name]) => {
          const p = PRODUCTS.find((x) => x.slug === slug)!;
          const c = p.colours.find((x) => x.id === (slug === "oasis-polo" || slug === "rib-beanie" ? "sand" : x.id)) ?? p.colours[0];
          const shot = c.shots[0];
          return (
            <li key={ref}>
              <h2>{name}</h2>
              <figure>
                <span className="du-verify-img">
                  {/* the client's own reference, cropped */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/showcase/nomad/_ref/${ref}.jpg`} alt={`${name}, from the original reference`} />
                </span>
                <figcaption>Original</figcaption>
              </figure>
              <figure>
                <span className="du-verify-img">
                  <ShotImg shot={shot} sizes="(min-width: 900px) 40vw, 90vw" widths={[800, 1200, 1600]} eager />
                </span>
                <figcaption>{shot.src ? "On the site" : "Generating"}</figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
