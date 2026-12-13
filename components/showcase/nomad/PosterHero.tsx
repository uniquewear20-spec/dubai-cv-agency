"use client";

// The NOMAD hero as a film poster: one vast, golden frame of the desert with a lone figure walking out of the
// storm, the camera easing in, film grain, and the NOMAD wordmark set wide across the lower third with the sun
// in its O. Nothing else competes with it.

import Link from "next/link";
import { useEffect, useRef } from "react";
import { WORDMARK_IMG } from "@/lib/showcase/nomad-brand";
import { Img } from "../kit/Img";
import { MarkArt } from "./Shot";
import { BASE } from "./Chrome";
import { useLessMotion } from "./motion";

/** The wordmark with a clean, empty O: the eclipse in it is drawn live, so it can answer the scroll. */
const RING = "/showcase/nomad/brand/nomad-wordmark-ring.webp";
/** The sun in the storm photograph: its centre and its width, as fractions of the photograph. */
const SUN = { x: 0.443, y: 0.163, d: 0.0775 };

const STORM = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261213_002244_3dcf81ac-6382-4cab-b5bf-d65759e5c1a7_min.webp";

export function PosterHero() {
  const ref = useRef<HTMLElement>(null);
  const less = useLessMotion();
  // the eclipse in the O follows the scroll: the moon slides over the sun and the flare stretches across the word
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (less) {
      el.style.setProperty("--sp", "1");
      return;
    }
    const wm = el.querySelector<HTMLElement>(".du-poster-wm");
    const frame = el.querySelector<HTMLElement>(".du-poster-frame");
    const ease = (t: number) => t * t * (3 - 2 * t);
    const c01 = (v: number) => Math.min(1, Math.max(0, v));
    let raf = 0;
    // where the photograph's sun is on screen, and how far and how large the O must travel to hold it
    const measure = () => {
      if (!wm || !frame) return;
      wm.style.translate = "none";
      wm.style.scale = "none";
      const f = frame.getBoundingClientRect(), w = wm.getBoundingClientRect();
      wm.style.translate = "";
      wm.style.scale = "";
      const sx = f.left + SUN.x * f.width, sy = f.top + SUN.y * f.height, sd = SUN.d * f.width;
      const ok = w.width > 0 && sx > 40 && sx < window.innerWidth - 40;
      const k = ok ? Math.max(1, (1.6 * sd) / (0.0996 * w.width)) : 1;
      el.style.setProperty("--wm-dx", `${ok ? (sx - (w.left + 0.29814 * w.width)).toFixed(1) : 0}px`);
      el.style.setProperty("--wm-dy", `${ok ? (sy - (w.top + 0.48 * w.height)).toFixed(1) : 0}px`);
      el.style.setProperty("--wm-k", k.toFixed(3));
      el.style.setProperty("--disc-k", ok ? ((1.08 * sd) / (0.0095 * w.width * k)).toFixed(3) : "1");
    };
    const run = () => {
      raf = 0;
      const h = el.offsetHeight || 1;
      const y = Math.min(window.scrollY, h);
      const p = c01(y / (h * 0.8));
      el.style.setProperty("--pin", `${y.toFixed(1)}px`);
      el.style.setProperty("--sp", p.toFixed(3));
      el.style.setProperty("--sm", ease(c01(p / 0.6)).toFixed(3));
      el.style.setProperty("--se", ease(c01((p - 0.42) / 0.4)).toFixed(3));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    const again = () => {
      measure();
      on();
    };
    measure();
    run();
    const t = window.setTimeout(again, 2600);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", again);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", again);
      window.clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [less]);
  return (
    <section className="du-poster" ref={ref} aria-labelledby="du-poster-h">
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
          <span className="du-poster-wm">
            {/* eslint-disable-next-line @next/next/no-img-element -- the supplied wordmark artwork */}
            <img src={RING} alt="NOMAD" width={WORDMARK_IMG.w} height={WORDMARK_IMG.h} />
            <span className="du-sun" aria-hidden>
              <i className="du-sun-band" />
              <i className="du-sun-streak" />
              <i className="du-sun-core" />
              <i className="du-sun-rim" />
              <i className="du-sun-disc" />
            </span>
          </span>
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
