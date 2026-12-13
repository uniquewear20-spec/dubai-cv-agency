"use client";

// The NOMAD hero as a film poster: one vast, golden frame of the desert with a lone figure walking out of the
// storm, the camera easing in, film grain, and the NOMAD wordmark set wide across the lower third with the sun
// in its O. Nothing else competes with it.

import Link from "next/link";
import { WORDMARK_IMG } from "@/lib/showcase/nomad-brand";
import { Img } from "../kit/Img";
import { MarkArt } from "./Shot";
import { BASE } from "./Chrome";

const STORM = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261213_002244_3dcf81ac-6382-4cab-b5bf-d65759e5c1a7_min.webp";

export function PosterHero() {
  return (
    <section className="du-poster" aria-labelledby="du-poster-h">
      <div className="du-poster-media">
        <div className="du-poster-frame">
          <Img src={STORM} alt="A NOMAD ambassador walking out of a desert sandstorm toward the camera, the sun a pale disc behind the dust" sizes="100vw" widths={[1600, 2400, 3200]} eager />
          {/* the logo, small and stitched into what he wears: the lockup on the anorak's left chest, the camel on the trousers */}
          <MarkArt m={{ kind: "lockup", x: 0.719, y: 0.353, w: 0.019, alpha: 0.9, thread: "#c2b090" }} src={STORM} aspect={16 / 9} />
          <MarkArt m={{ kind: "camel", x: 0.7, y: 0.752, w: 0.0105, alpha: 0.88, thread: "#c2b090" }} src={STORM} aspect={16 / 9} />
        </div>
      </div>
      <div className="du-poster-grade" aria-hidden />
      <div className="du-poster-grain" aria-hidden />
      <div className="du-poster-copy">
        <p className="du-poster-kicker">Collection 001, Desert Winter 26</p>
        <h1 id="du-poster-h" className="du-poster-title">
          {/* eslint-disable-next-line @next/next/no-img-element -- the supplied wordmark artwork */}
          <img src={WORDMARK_IMG.src} alt="NOMAD" width={WORDMARK_IMG.w} height={WORDMARK_IMG.h} />
        </h1>
        <p className="du-poster-line">Built for those who go further</p>
        <div className="du-poster-ctas">
          <Link className="du-cta" href={`${BASE}/shop`} data-cursor="Shop">
            <span>Shop the collection</span>
            <i aria-hidden />
          </Link>
          <Link className="du-cta" href={`${BASE}/lookbook`} data-cursor="Look">
            <span>See the lookbook</span>
            <i aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
