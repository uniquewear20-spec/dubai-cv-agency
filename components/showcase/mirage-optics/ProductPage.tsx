"use client";

// A MIRAGE frame page. The lenses you choose are the lenses you look through: move the glasses over the desert, the
// sea or the city and the view inside them takes the tint, with the glare gone when they are polarised.

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { EXTRAS, FRAMES, POLAR_PRICE, RX, TINTS, aed, type Shape } from "@/lib/showcase/mirage-optics";
import { FIT, VIEWS } from "@/lib/showcase/mirage-details";
import { sized } from "@/lib/showcase/media";
import { Img } from "../kit/Img";
import { useBag } from "../kit/useBag";
import { Bag, Footer, FrameArt, GOLD_FRAMES, Header, Notice, SHAPES, type Cfg, type Rx } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const swatch = (x: (typeof TINTS)[number]) => (x.mirror ? `linear-gradient(160deg, ${x.mirror}, ${x.swatch} 60%, #1d140c)` : x.gradient ? `linear-gradient(180deg, ${x.swatch}, rgba(255,255,255,.4))` : x.swatch);

function LookThrough({ cfg, set }: { cfg: Cfg; set: (c: Partial<Cfg>) => void }) {
  const [view, setView] = useState(0);
  const [at, setAt] = useState<[number, number]>([800, 380]);
  const svg = useRef<SVGSVGElement>(null);
  const v = VIEWS[view];
  const t = TINTS.find((x) => x.id === cfg.tint)!;
  const polar = cfg.polar && t.id !== "clear";
  const d = SHAPES[cfg.frame];
  const k = 1.45;
  const move = (e: React.PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    if (!m || (e.pointerType !== "mouse" && e.buttons === 0)) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    setAt([Math.min(1240, Math.max(360, p.x)), Math.min(560, Math.max(210, p.y))]);
  };
  const key = (e: React.KeyboardEvent) => {
    const s = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[e.key];
    if (!s) return;
    e.preventDefault();
    setAt(([x, y]) => [Math.min(1240, Math.max(360, x + s[0])), Math.min(560, Math.max(210, y + s[1]))]);
  };
  const place = `translate(${at[0].toFixed(1)} ${at[1].toFixed(1)}) scale(${k})`;
  const pic = { href: sized(v.src, 1600), width: 1600, height: 900, y: -70, preserveAspectRatio: "xMidYMid slice" };
  const gold = GOLD_FRAMES.includes(cfg.frame);
  return (
    <section className="mop-look" aria-labelledby="mop-look-h">
      <div className="mop-look-top">
        <h2 id="mop-look-h">Look through them</h2>
        <div className="mo-chips" role="group" aria-label="View">
          {VIEWS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === view} onClick={() => setView(i)}>{x.name}</button>)}
        </div>
      </div>
      <svg ref={svg} className="mop-view" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" onPointerMove={move} onPointerDown={move} tabIndex={0} onKeyDown={key} role="img" aria-label={`${v.name} seen through ${t.name.toLowerCase()} lenses${polar ? ", polarised" : ""}. Move the glasses with the pointer or the arrow keys.`}>
        <defs>
          <filter id="mop-tint" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={t.matrix} /></filter>
          <clipPath id="mop-lens"><path d={d} transform={place} /><path d={d} transform={`${place} scale(-1 1)`} /></clipPath>
          <radialGradient id="mop-glare" cx=".62" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".62" /><stop offset=".5" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="mop-fade-g" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stopColor="#fff" /><stop offset=".95" stopColor="#fff" stopOpacity=".12" /></linearGradient>
          <mask id="mop-fade"><rect x="0" y={at[1] - 110 * k} width="1600" height={220 * k} fill="url(#mop-fade-g)" /></mask>
          <linearGradient id="mop-mirror" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.mirror ?? "#fff"} stopOpacity={t.mirror ? 0.26 : 0.1} /><stop offset=".6" stopColor={t.mirror ?? "#fff"} stopOpacity="0" /></linearGradient>
        </defs>
        <image {...pic} />
        <rect width="1600" height="760" fill="url(#mop-glare)" />
        <g clipPath="url(#mop-lens)">
          <image {...pic} />
          <image {...pic} filter="url(#mop-tint)" mask={t.gradient ? "url(#mop-fade)" : undefined} />
          {!polar && <rect width="1600" height="760" fill="url(#mop-glare)" opacity=".55" />}
          <rect x="0" y={at[1] - 110 * k} width="1600" height={220 * k} fill="url(#mop-mirror)" />
        </g>
        <g transform={place} className="mop-rims" stroke={gold ? "#c99a3e" : "#4a2a12"}>
          {[1, -1].map((s) => <path key={s} d={d} transform={`scale(${s} 1)`} strokeWidth={gold ? 7 : 20} />)}
          <path d={cfg.frame === "dune" ? "M-56 -36C-32 -66 32 -66 56 -36" : cfg.frame === "falcon" ? "M-46 -98H46M-42 -52C-20 -70 20 -70 42 -52" : cfg.frame === "clip" ? "M-48 -100H48" : "M-44 -66C-20 -84 20 -84 44 -66"} strokeWidth={gold || cfg.frame === "dune" ? 7 : 20} />
        </g>
      </svg>
      <div className="mop-look-foot">
        <div className="mop-dots" role="group" aria-label="Lens colour">
          {TINTS.map((x) => <button key={x.id} type="button" aria-pressed={cfg.tint === x.id} aria-label={x.name} title={x.name} onClick={() => set({ tint: x.id, ...(x.id === "clear" ? { polar: false } : {}) })}><span style={{ background: swatch(x) }} /></button>)}
        </div>
        <p><strong>{t.name}, category {t.cat}.</strong> {v.tip}</p>
      </div>
    </section>
  );
}

function Measure({ cfg }: { cfg: Cfg }) {
  const f = FIT[cfg.frame];
  const y = 146;
  return (
    <div className="mop-measure">
      <FrameArt cfg={cfg} />
      <svg viewBox="-320 -150 640 340" aria-hidden="true">
        <path d={`M${-f.to} ${y - 8}v16M${-f.from} ${y - 8}v16M${-f.to} ${y}H${-f.from}`} />
        <text x={-(f.to + f.from) / 2} y={y + 28} textAnchor="middle">{cfg.size ? `${cfg.size} mm` : "Cut to yours"}</text>
        {f.bridge > 0 && (
          <>
            <path d={`M${-f.from + 6} ${y}H${f.from - 6}`} strokeDasharray="3 5" />
            <text x="0" y={y + 28} textAnchor="middle">{f.bridge} mm</text>
          </>
        )}
        <path d={`M${f.to + 22} -100V100M${f.to + 14} -100h16M${f.to + 14} 100h16`} />
        <text x={f.to + 30} y="5">{f.high}</text>
      </svg>
    </div>
  );
}

export default function MirageProduct({ id }: { id: string }) {
  const f = FRAMES.find((x) => x.id === id)!;
  const fit = FIT[id as Shape];
  const bag = useBag("mo-bag");
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [cfg, setCfg] = useState<Cfg>({ frame: id as Shape, tint: id === "falcon" ? "sky" : "brown", polar: false, rx: "none", size: f.sizes[Math.floor((f.sizes.length - 1) / 2)] });
  const set = (c: Partial<Cfg>) => setCfg((x) => ({ ...x, ...c }));
  const t = TINTS.find((x) => x.id === cfg.tint)!;
  const rx = RX.find((x) => x.id === cfg.rx)!;
  const polar = cfg.polar && t.id !== "clear";
  const total = f.price + t.price + (polar ? POLAR_PRICE : 0) + rx.price;
  const buy = () => {
    const words = [`${t.name}${polar ? ", polarised" : ""}`, cfg.rx !== "none" ? rx.name.toLowerCase() : "", cfg.size ? `${cfg.size} mm` : ""].filter(Boolean).join(", ");
    bag.add({ key: `${cfg.frame}-${cfg.tint}-${polar}-${cfg.rx}-${cfg.size}`, id: f.id, name: f.name, note: words, img: f.img, unit: total });
    setOpen(true);
  };
  const others = FRAMES.filter((x) => x.id !== id);
  return (
    <div className="mo mop">
      <a href="#choose" className="mo-skip">Skip to the choices</a>
      <Header count={bag.count} openBag={() => setOpen(true)} />
      <Link className="mo-concept" href="/showcase/mirage-optics/#faq">Concept website. MIRAGE OPTICS is fictional.</Link>
      <StepAside tag=".mo-concept" />
      <main>
        <section className="mop-top">
          <h1 style={{ "--len": f.name.length } as CSSProperties}>{f.name}</h1>
          <div className="mop-pic">
            <Img src={f.img} alt={f.alt} eager sizes="(min-width: 1000px) 46vw, 90vw" widths={[800, 1200, 1600]} />
          </div>
          <div className="mop-macro"><Img src={f.detail} alt="The material, close up" sizes="200px" widths={[480]} /></div>
          <div className="mop-choose" id="choose">
            <p className="mop-kind">{f.kind}</p>
            <p className="mop-line">{f.line}</p>
            <fieldset>
              <legend>Lenses: {t.name}{t.price ? `, + ${aed(t.price)}` : ""}</legend>
              <div className="mop-dots">
                {TINTS.map((x) => <button key={x.id} type="button" aria-pressed={cfg.tint === x.id} aria-label={x.name} title={x.name} onClick={() => set({ tint: x.id, ...(x.id === "clear" ? { polar: false } : {}) })}><span style={{ background: swatch(x) }} /></button>)}
              </div>
            </fieldset>
            {f.sizes[0] > 0 && (
              <fieldset>
                <legend>Lens width</legend>
                <div className="mo-chips">{f.sizes.map((s) => <button key={s} type="button" aria-pressed={cfg.size === s} onClick={() => set({ size: s })}>{s} mm</button>)}</div>
              </fieldset>
            )}
            <div className="mop-more">
              <label className="mo-switch"><input type="checkbox" checked={polar} disabled={t.id === "clear"} onChange={(e) => set({ polar: e.target.checked })} /><span>Polarised, + {aed(POLAR_PRICE)}</span></label>
              <label><span>Prescription</span><select value={cfg.rx} onChange={(e) => set({ rx: e.target.value as Rx })}>{RX.map((x) => <option key={x.id} value={x.id}>{x.name}{x.price ? `, + ${aed(x.price)}` : ""}</option>)}</select></label>
            </div>
            <button type="button" className="mo-btn mo-btn-wide" onClick={buy}>Add to bag, {aed(total)}</button>
            <p className="mo-small">Every lens is UV400. {cfg.rx !== "none" ? "We ask for your prescription after you order, or test your eyes in the store." : "Collect in the store or by courier."}</p>
          </div>
        </section>
        <LookThrough cfg={cfg} set={set} />
        <section className="mop-fit" aria-labelledby="mop-fit-h">
          <Measure cfg={cfg} />
          <div>
            <h2 id="mop-fit-h">The fit</h2>
            <p className="mo-lede">{fit.suits}</p>
            <dl>
              <div><dt>Weight</dt><dd>{fit.weight} g</dd></div>
              {fit.arm > 0 && <div><dt>Arms</dt><dd>{fit.arm} mm</dd></div>}
              <div><dt>Made of</dt><dd>{f.material}</dd></div>
              <div><dt>Guarantee</dt><dd>Two years on hinges and joints</dd></div>
            </dl>
            <p>{fit.story}</p>
          </div>
        </section>
        <section className="mop-extras" aria-labelledby="mop-ex-h">
          <h2 id="mop-ex-h">To go with them</h2>
          <ul className="mo-extras">
            {EXTRAS.map((x) => (
              <li key={x.id}>
                <span className="mo-extra-img"><Img src={x.img} alt={x.alt} sizes="(min-width: 1000px) 12vw, 30vw" widths={[480]} /></span>
                <span className="mo-extra-text"><strong>{x.name}</strong><span>{x.line}</span></span>
                <span className="mo-extra-buy">{aed(x.price)}<button type="button" className="mo-btn mo-btn-small" aria-label={`Add ${x.name} to bag`} onClick={() => { bag.add({ key: x.id, id: x.id, name: x.name, img: x.img, unit: x.price }); setOpen(true); }}>Add</button></span>
              </li>
            ))}
          </ul>
        </section>
        <nav className="mop-others" aria-label="The other frames">
          {others.map((x) => (
            <Link key={x.id} href={`/showcase/mirage-optics/${x.id}/`}>
              <span><Img src={x.img} alt="" sizes="(min-width: 900px) 20vw, 42vw" widths={[480]} /></span>
              <strong>{x.name}</strong>
              <em>{x.kind}, {aed(x.price)}</em>
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
      <div className="mop-buybar"><span>{f.name}<strong>{aed(total)}</strong></span><button type="button" className="mo-btn" onClick={buy}>Add to bag</button></div>
      <Bag open={open} close={() => setOpen(false)} bag={bag} onCheckout={(s) => { setOpen(false); setNote(s); }} />
      <Notice note={note} close={() => setNote(null)} />
    </div>
  );
}
