"use client";

// The campaign as one walk: each scene comes up over the last like a dune over the horizon while the page is held.
import Link from "next/link";
import { useRef } from "react";
import { bySlug } from "@/lib/showcase/nomad/pieces";
import { BASE, Pic, clamp, useStage } from "./ui";

export type Scene = { view: string; tall?: string; title: string; text: string; worn: string[]; focus?: string };
export const WALK: Scene[] = [
  { view: "campaign-road", title: "They leave before the sun is up", text: "Two degrees on the road out of town. Everything on, zipped to the chin.", worn: ["haboob-windbreaker", "khamsin-jacket"], focus: "72% 50%" },
  { view: "campaign-storm", title: "By afternoon the wind has the dunes moving", text: "A funnel neck, a storm flap, and nowhere for the sand to get in.", worn: ["shamal-anorak", "wadi-cargo"], focus: "70% 50%" },
  { view: "campaign-crest", title: "The last light is the best of it", text: "Twenty minutes on the crest while the heat goes out of the sand.", worn: ["ridge-hoodie", "sirocco-shell"], focus: "66% 50%" },
  { view: "campaign-fire", title: "And then you sit very still", text: "A small fire, a heavy hoodie, more stars than you remember.", worn: ["ridge-hoodie", "caravan-pack"], focus: "88% 60%" },
];

export default function Film({ scenes = WALK, label = "The campaign" }: { scenes?: Scene[]; label?: string }) {
  const sec = useRef<HTMLElement>(null);
  const now = useRef(0);
  useStage(sec, (dt, _t, target) => {
    const el = sec.current;
    if (!el) return;
    now.current += (target - now.current) * (1 - Math.exp(-dt * 10));
    const f = now.current * (scenes.length - 0.25);
    el.querySelectorAll<HTMLElement>("[data-scene]").forEach((s, i) => {
      const come = i ? clamp((f - (i - 0.62)) / 0.62) : 1;
      const gone = clamp((f - (i + 0.38)) / 0.62);
      s.style.setProperty("--up", come.toFixed(4));
      s.style.setProperty("--z", (1.12 - 0.1 * clamp((f - i + 0.6) / 1.6) + gone * 0.05).toFixed(4));
      s.style.visibility = come > 0 && gone < 1 ? "visible" : "hidden";
      s.style.setProperty("--say", (clamp((come - 0.72) / 0.28) * (i === scenes.length - 1 ? 1 : 1 - clamp(gone / 0.3))).toFixed(3));
      s.inert = come < 0.7 || gone > 0.4;
    });
  });
  return (
    <section className="nm-film" ref={sec} style={{ "--n": scenes.length } as React.CSSProperties} aria-label={label}>
      <div className="nm-film-pin">
        {scenes.map((s, i) => (
          <article key={s.view} data-scene className={i ? undefined : "is-first"}>
            <div className="nm-film-pic">
              <Pic view={s.view} sizes="max(100vw, 178vh)" style={{ objectPosition: s.focus }} />
            </div>
            <div className="nm-film-say">
              <h2 className="nm-mid">{s.title}</h2>
              <p>{s.text}</p>
              <ul className="nm-row">
                {s.worn.map((w) => {
                  const p = bySlug(w)!;
                  return (
                    <li key={w}>
                      <Link href={`${BASE}/product/${w}/`} className="nm-link">
                        {p.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
