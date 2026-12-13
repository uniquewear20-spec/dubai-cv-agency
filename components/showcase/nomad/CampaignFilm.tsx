"use client";

// The campaign as a scroll film, built from the client-supplied Stone House scroll hero and taken further.
// Scroll is the playhead: each chapter's 4K still rises over the last from below (exposure lifting as it comes),
// the camera pushes slowly toward a chosen point, and the chapter's words, set into the photograph itself, rise out
// of their masks and travel with the camera, then leave more slowly than they came. An index beside the stage shows
// where you are and jumps to any chapter. Film grain, a hand-over into the next section, and an optional desert wind
// made live with WebAudio whose gusts follow how fast you scroll. Phones get their own framing; reduced motion gets
// cuts instead of moves.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CHAPTERS, type Chapter } from "@/lib/showcase/nomad-chapters";
import { Img } from "../kit/Img";
import { BASE } from "./Chrome";
import { useLessMotion } from "./motion";
import { MarkArt } from "./Shot";
import { createWind, type Wind } from "./wind";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** the share of a chapter's scroll the next one takes to rise over it */
const RISE = 0.42;

function useMedia(q: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(q);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(q).matches,
    () => false,
  );
}

type Geo = { W: number; H: number; ox: number; oy: number; px: number; py: number };

/** cover the stage with the photograph, keeping the focus as central as the edges allow; place the words */
function frame(sw: number, sh: number, a: number, focus: [number, number], at: [number, number], z0: number) {
  const W = Math.max(sw, sh * a), H = W / a;
  const ox = clamp(sw / 2 - focus[0] * W, sw - W, 0);
  const oy = clamp(sh / 2 - focus[1] * H, sh - H, 0);
  const px = focus[0] * W, py = focus[1] * H; // the push's origin, in the photograph
  // the words' point in the photograph, so that at the opening zoom they sit at `at` of what the stage shows
  const bx = (px + (at[0] * sw - ox - px) / z0) / W;
  const by = (py + (at[1] * sh - oy - py) / z0) / H;
  return { geo: { W, H, ox, oy, px, py } as Geo, bx, by };
}

export function CampaignFilm({ chapters = CHAPTERS }: { chapters?: Chapter[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const geos = useRef<Geo[]>([]);
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(false);
  const phone = useMedia("(max-width: 1000px)");
  const reduced = useLessMotion();
  const n = chapters.length;
  const pick = (c: Chapter) => ({
    src: phone && c.srcPhone ? c.srcPhone : c.src,
    aspect: phone && c.srcPhone ? (c.aspectPhone ?? c.aspect) : c.aspect,
    focus: phone ? (c.focusPhone ?? c.focus) : c.focus,
    at: phone ? (c.atPhone ?? ([0.06, 0.72] as [number, number])) : c.at,
  });

  // where each photograph and its words sit; again on every resize
  const layout = useCallback(() => {
    const s = stage.current;
    if (!s) return;
    const sw = s.clientWidth, sh = s.clientHeight;
    s.querySelectorAll<HTMLElement>("[data-film]").forEach((film, i) => {
      const c = chapters[i];
      const v = { aspect: Number(film.dataset.aspect), focus: JSON.parse(film.dataset.focus!), at: JSON.parse(film.dataset.at!) };
      const { geo, bx, by } = frame(sw, sh, v.aspect, v.focus, v.at, reduced ? 1 : c.zoom[0]);
      geos.current[i] = geo;
      Object.assign(film.style, { left: `${geo.ox}px`, top: `${geo.oy}px`, width: `${geo.W}px`, height: `${geo.H}px`, transformOrigin: `${geo.px}px ${geo.py}px` });
      film.style.setProperty("--bx", `${bx * 100}%`);
      film.style.setProperty("--by", `${by * 100}%`);
    });
  }, [chapters, reduced]);

  // the playhead
  const wind = useRef<Wind | null>(null);
  const state = useRef({ last: -1, y: 0, t: 0, gust: 0, view: 0, active: 0, head: 0 });
  useEffect(() => {
    const el = root.current, s = stage.current;
    if (!el || !s) return;
    const pin = el.querySelector<HTMLElement>("[data-pin]")!;
    const st = state.current;
    const measure = () => {
      layout();
      st.head = parseFloat(getComputedStyle(pin).top) || 0;
      st.last = -1;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(s);
    const figs = Array.from(s.querySelectorAll<HTMLElement>("[data-fig]"));
    const films = figs.map((f) => f.querySelector<HTMLElement>("[data-film]")!);
    const shades = figs.map((f) => f.querySelector<HTMLElement>("[data-shade]")!);
    let raf = 0, running = false;

    const tick = (now: number) => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const room = r.height - pin.offsetHeight;
      const p = clamp((st.head - r.top) / Math.max(1, room));
      // how much of the screen the film fills sets the wind's level; scroll speed raises the gusts, which settle when you stop
      st.view = clamp((Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / innerHeight);
      const dt = Math.max(1, now - (st.t || now));
      const v = Math.abs(scrollY - st.y) / dt;
      st.y = scrollY;
      st.t = now;
      st.gust += (clamp(v / 2.2) - st.gust) * 0.06;
      wind.current?.set(st.view, st.gust);
      if (p !== st.last) {
        st.last = p;
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--h", ramp(p, 0.9, 1).toFixed(3));
        const x = p * n;
        const sh = s.clientHeight;
        let on = 0;
        for (let k = 0; k < n; k++) {
          const rise = k === 0 ? 1 : reduced ? (x >= k - RISE / 2 ? 1 : 0) : smooth(ramp(x, k - RISE, k));
          const next = k < n - 1 ? (reduced ? (x >= k + 1 - RISE / 2 ? 1 : 0) : smooth(ramp(x, k + 1 - RISE, k + 1))) : 0;
          if (rise >= 0.5) on = k;
          const t = k === 0 ? ramp(x, 0, 1) : ramp(x, k - RISE, k + 1);
          const c = chapters[k];
          const z = reduced ? 1 : lerp(c.zoom[0], c.zoom[1], t) * (1 - 0.05 * next);
          const hidden = rise <= 0 || next >= 1;
          figs[k].style.visibility = hidden ? "hidden" : "visible";
          if (hidden) continue;
          figs[k].style.clipPath = rise >= 1 ? "none" : `inset(${((1 - rise) * 100).toFixed(2)}% 0 0 0)`;
          films[k].style.transform = `translate3d(0, ${((1 - rise) * sh * 0.14).toFixed(1)}px, 0) scale(${z.toFixed(4)})`;
          // exposure: a rising frame starts dark, a covered one sinks
          shades[k].style.opacity = (1 - lerp(0.5, 1, rise) * (1 - 0.55 * next)).toFixed(3);
        }
        if (on !== st.active) {
          st.active = on;
          setActive(on);
        }
      }
      if (running) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!e.isIntersecting && running) {
          running = false;
          wind.current?.set(0, 0);
        }
      },
    );
    io.observe(el);
    st.last = -1;
    raf = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [layout, n, chapters, reduced, phone]);

  useEffect(
    () => () => {
      wind.current?.close();
      wind.current = null;
    },
    [],
  );
  const toggleSound = () => {
    if (sound) {
      wind.current?.close();
      wind.current = null;
    } else {
      wind.current = createWind();
    }
    setSound(!sound);
  };

  const go = (k: number) => {
    const el = root.current;
    const pin = el?.querySelector<HTMLElement>("[data-pin]");
    if (!el || !pin) return;
    const r = el.getBoundingClientRect();
    const head = parseFloat(getComputedStyle(pin).top) || 0;
    const room = r.height - pin.offsetHeight;
    const p = Math.min(1, (k + (k === 0 ? 0 : 0.04)) / n);
    scrollTo({ top: r.top + scrollY - head + p * room + 1, behavior: reduced ? "auto" : "smooth" });
  };

  const cur = chapters[active];
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <section className="du-film" ref={root} aria-labelledby="du-film-h" style={{ ["--n" as string]: n }}>
      <div className="du-film-pin" data-pin>
        <div className="du-film-stage" ref={stage}>
          {chapters.map((c, i) => {
            const v = pick(c);
            return (
              <figure key={c.id} className="du-film-fig" data-fig style={i ? { clipPath: "inset(100% 0 0 0)" } : undefined}>
                <div className="du-film-frame" data-film data-aspect={v.aspect} data-focus={JSON.stringify(v.focus)} data-at={JSON.stringify(v.at)}>
                  <Img src={v.src} alt={c.alt} sizes={phone ? "260vw" : "100vw"} widths={[960, 1440, 1600]} eager={i === 0} />
                  {v.src === c.src && c.marks?.map((m, j) => <MarkArt key={j} m={m} src={c.src} aspect={c.aspect} />)}
                  <p
                    className={`du-film-words${i === active ? " is-on" : ""}${v.at[0] === 0.5 && !phone ? " is-mid" : v.at[0] > 0.5 ? " is-right" : ""}${c.tone === "ink" && !phone ? " is-ink" : ""}`}
                    style={{ ["--s" as string]: phone ? 1 : (c.size ?? 1) }}
                    aria-hidden
                  >
                    {c.words.map((w, j) => (
                      <span key={j} style={{ ["--i" as string]: j }}>
                        <span>{w}</span>
                      </span>
                    ))}
                  </p>
                </div>
                <div className="du-film-shade" data-shade aria-hidden />
              </figure>
            );
          })}
          <div className="du-film-grain" aria-hidden />
        </div>

        <div className="du-film-side">
          <h2 id="du-film-h" className="du-film-h">
            The campaign
          </h2>
          <ol className="du-film-index">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => go(i)}>
                  <span className="du-film-n">{pad(i + 1)}</span>
                  <span className="du-film-t">{c.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="du-film-copy" aria-live="polite">
            <p key={cur.id} className="du-film-line">
              <span className="du-sr">{cur.words.join(" ")} </span>
              {cur.line}
            </p>
            <Link href={`${BASE}${cur.href}`} className="du-cta">
              <span>{cur.cta}</span>
              <i aria-hidden />
            </Link>
          </div>
          <button type="button" className="du-film-sound" aria-pressed={sound} onClick={toggleSound}>
            <span className="du-film-bars" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
            {sound ? "Wind on" : "Wind off"}
          </button>
        </div>
        <div className="du-film-handover" aria-hidden />
      </div>
    </section>
  );
}
