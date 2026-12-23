"use client";

// One ALBORA residence. You arrive at its own front door on the lane; scroll, or press the door, and it opens and you
// walk in. After that: the plan, a section of the hill that shows what you look over, and the other doors in the row.

import Link from "next/link";
import { useMemo, useRef, useId } from "react";
import { ALT, GRID, HOMES, IMG, KINDS, eur, type Home } from "@/lib/showcase/albora";
import { HILL, STORY, TREES, TX, clear, door, eye, horizonKm, type Door } from "@/lib/showcase/albora-doors";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { Plan } from "./Residences";
import { useAlbora, useScene } from "./state";

const href = (h: Home) => `/showcase/albora/${h.code.toLowerCase()}/`;
/** The opening, 200 wide and 330 high with its foot at y = 0, in the arch of this door. */
const ARCH: Record<Door["arch"], string> = {
  round: "M-100 0V-230A100 100 0 0 1 100 -230V0Z",
  horseshoe: "M-86 0V-196C-86 -206 -92 -206 -92 -214A104 104 0 1 1 92 -214C92 -206 86 -206 86 -196V0Z",
  pointed: "M-96 0V-214C-96 -284 -48 -322 0 -340C48 -322 96 -284 96 -214V0Z",
};
const STUDS: [number, number][][] = [
  [0, 1, 2, 3, 4, 5, 6].flatMap((r) => [22, 48, 74].map((x): [number, number] => [x, -26 - r * 30])),
  [0, 1, 2, 3, 4].flatMap((r) => [[48, -30 - r * 42], [28, -50 - r * 42], [68, -50 - r * 42]] as [number, number][]),
  Array.from({ length: 16 }, (_, i): [number, number] => [48 + Math.cos((i / 16) * Math.PI * 2) * 26, -120 + Math.sin((i / 16) * Math.PI * 2) * 26]).concat([[48, -120], [24, -34], [72, -34], [24, -200], [72, -200]]),
  Array.from({ length: 12 }, (_, i): [number, number] => [18 + (i % 2) * 60, -20 - i * 17]),
];

function Leaves({ d, open }: { d: Door; open?: boolean }) {
  const id = useId().replace(/\W/g, "");
  return (
    <g className={open ? "al-leaves" : undefined}>
      {!open && <defs><clipPath id={`al-c-${id}`}><path d={ARCH[d.arch]} /></clipPath></defs>}
      <g clipPath={open ? undefined : `url(#al-c-${id})`}>
        {[-1, 1].map((s) => (
          <g key={s} className={s < 0 ? "al-leaf is-l" : "al-leaf is-r"}>
            <rect x={s < 0 ? -110 : 0} y="-370" width="110" height="370" fill={d.paint} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${s * (4 + k * 26)} -370V0`} stroke={d.dark} strokeWidth="1.6" />)}
            <path d={`M${s * 4} -14H${s * 104}M${s * 4} -228H${s * 104}`} stroke={d.dark} strokeWidth="5" />
            {STUDS[d.studs].map(([x, y], i) => <circle key={i} cx={s * x} cy={y} r="3" fill="#1c2036" />)}
            <circle cx={s * 12} cy="-118" r="6.5" fill="none" stroke="#c9a14a" strokeWidth="2.6" />
          </g>
        ))}
        <path d="M0 -370V0" stroke="#101a34" strokeWidth="2.4" className="al-seam" />
      </g>
    </g>
  );
}

function Tile({ h, d, x, y, s = 1 }: { h: Home; d: Door; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-20" y="-20" width="40" height="40" fill="#fbfaf6" stroke={d.dark} strokeWidth="1.2" />
      {d.tile % 2 ? <path d="M0 -18L18 0 0 18 -18 0Z" fill="none" stroke={d.paint} strokeWidth="1.6" /> : <rect x="-15.5" y="-15.5" width="31" height="31" fill="none" stroke={d.paint} strokeWidth="1.6" />}
      {[[-20, -20], [20, -20], [20, 20], [-20, 20]].map(([a, b], i) => <circle key={i} cx={a * 0.8} cy={b * 0.8} r="2.4" fill={d.tile > 1 ? "#c21e64" : d.paint} />)}
      <text y="5.4" textAnchor="middle" fill={d.dark}>{h.code}</text>
    </g>
  );
}

/** Bougainvillea: three paper bracts to a flower, thicker near the wall, the same on every visit. */
function grow(seed: number) {
  let s = seed * 7919 + 13;
  const r = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 16777216; };
  const at = () => { const t = r() ** 1.35, w = 78 * (1 - t * 0.62); return [-330 + t * 420 + (r() - 0.5) * 60, -470 + Math.sin(t * 2.5) * -34 + t * 66 + (r() - 0.3) * w * 1.6]; };
  return { green: Array.from({ length: 74 }, () => [...at(), 7 + r() * 8, r() * 180]), flowers: Array.from({ length: 168 }, () => [...at(), 7 + r() * 7, r() * 120, r()]) };
}
function Bloom({ seed }: { seed: number }) {
  const { flowers, green } = useMemo(() => grow(seed), [seed]);
  const f = (v: number) => v.toFixed(1);
  return (
    <g aria-hidden>
      <path d="M-372 0C-352 -170 -384 -330 -330 -430S-120 -536 70 -424" fill="none" stroke="#6b5140" strokeWidth="6" strokeLinecap="round" />
      {green.map(([x, y, k, a], i) => <ellipse key={i} cx={f(x)} cy={f(y)} rx={f(k)} ry={f(k * 0.5)} fill={i % 3 ? "#5d7a45" : "#7c9656"} transform={`rotate(${f(a)} ${f(x)} ${f(y)})`} />)}
      {flowers.map(([x, y, k, a, c], i) => <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(a)})`} fill={c < 0.3 ? "#a4164f" : c < 0.72 ? "#c21e64" : "#dd4a8a"}>{[0, 120, 240].map((q) => <path key={q} d={`M0 0Q${f(k * 0.7)} ${f(-k * 0.5)} 0 ${f(-k * 1.25)}Q${f(-k * 0.7)} ${f(-k * 0.5)} 0 0`} transform={`rotate(${q})`} />)}<circle r="1.3" fill="#fbeec1" /></g>)}
    </g>
  );
}

function Arrive({ h }: { h: Home }) {
  const { lang, t } = useAlbora();
  const tx = TX[lang], d = door(h);
  const scene = useScene("pin");
  const box = useRef<HTMLElement | null>(null);
  const src = h.kind === "roof" ? IMG.terrace : h.kind === "garden" ? IMG.garden : IMG.living;
  const alt = h.kind === "roof" ? ALT.terrace : h.kind === "garden" ? ALT.garden : ALT.living;
  return (
    <section className="ald-arrive" aria-labelledby="ald-h" ref={(el) => { box.current = el; return scene(el); }}>
      <div className="ald-stage">
        <div className="ald-inside"><Img src={src} alt={alt[lang]} eager sizes="100vw" widths={[800, 1200, 1600]} /></div>
        {/* The leaves move and the wall does not, so each is its own picture: the wall is drawn once, however far you walk in. */}
        <div className="ald-cam" aria-hidden><svg viewBox="-800 -640 1600 900" preserveAspectRatio="xMidYMid slice"><Leaves d={d} open /></svg></div>
        <div className="ald-cam" aria-hidden><svg className="ald-wall" viewBox="-800 -640 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="ald-lime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf9f4" /><stop offset=".6" stopColor="#ece7dd" /><stop offset="1" stopColor="#d7d1c6" /></linearGradient>
            <mask id="ald-hole"><rect x="-2400" y="-1400" width="4800" height="2800" fill="#fff" /><path d={ARCH[d.arch]} fill="#000" /></mask>
          </defs>
          <g mask="url(#ald-hole)">
            <rect x="-2400" y="-1400" width="4800" height="2800" fill="url(#ald-lime)" />
            <image href="/showcase/albora/lime.webp" x="-800" y="-640" width="1600" height="900" preserveAspectRatio="none" transform={HOMES.indexOf(h) % 2 ? "scale(-1 1)" : undefined} />
            <path d={ARCH[d.arch]} fill="none" stroke="#c9c2b4" strokeWidth="26" />
            <path d="M-2400 0H2400V1400H-2400Z" fill="#cfc7b7" />
            <path d="M-170 0H170L196 44H-196ZM-206 44H206L236 96H-236Z" fill="#f1ede4" stroke="#b9b09d" strokeWidth="2" />
          </g>
          <g className="ald-tile"><Tile h={h} d={d} x={178} y={-196} s={1.35} /></g>
          <g transform="translate(-196 -216)"><path d="M0 -42V-26M-15 -26H15L19 14H-19ZM-22 14H22" fill="#f6d58a" stroke="#24304f" strokeWidth="3" /></g>
          <Bloom seed={HOMES.indexOf(h) + 1} />
        </svg></div>
        <div className="ald-out">
          <button type="button" className="al-btn al-btn-ink" onClick={() => { const r = box.current!.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>{tx.knock}</button>
          <p>{tx.steps}</p>
        </div>
        <div className="ald-in">
          <h1 id="ald-h" className="al-display">{h.code}<span className="al-script">{KINDS[h.kind].name[lang]}</span></h1>
          <p>{t.bedsN(h.beds)}, {h.inside} m². {h.view[lang]}.</p>
        </div>
      </div>
    </section>
  );
}

function Hill({ h }: { h: Home }) {
  const { lang } = useAlbora();
  const tx = TX[lang];
  const X = (m: number) => 60 + m * 5.2, Y = (m: number) => 330 - m * 7.2;
  const ground = `M-20 ${Y(31)}H${X(26)}${[1, 2, 3].map((i) => `L${X(HILL[i].at - 8)} ${Y(HILL[i].level)}H${X(HILL[i].at + 26)}`).join("")}L${X(128)} ${Y(4)}H${X(184)}L${X(204)} ${Y(0)}V380H-20Z`;
  const e = eye(h.row), sx = X(HILL[h.row].at + (h.row === 0 ? 14 : 23)), km = horizonKm(h.row), m = clear(h.row);
  return (
    <section className="ald-hill" aria-labelledby="ald-hill-h">
      <h2 id="ald-hill-h" className="al-display">{tx.hill}</h2>
      <svg viewBox="0 0 1360 380" direction="ltr" role="img" aria-label={h.row < 3 ? tx.over(km, m, h.row ? tx.terr : tx.roofT) : tx.overTrees(km, m)}>
        <rect x="-20" y={Y(0)} width="1400" height="60" className="ald-sea" />
        <path d={ground} className="ald-ground" />
        <rect x={X(142)} y={Y(4) - 1} width={X(172) - X(142)} height="12" className="ald-pool" />
        {[0, 6, 12].map((o) => <g key={o} className="ald-tree"><path d={`M${X(TREES.at + o - 2)} ${Y(4)}v-16`} /><ellipse cx={X(TREES.at + o - 2)} cy={Y(TREES.top) + 14} rx="17" ry="14" /></g>)}
        {HILL.map((r, i) => (
          <g key={i} className={i === h.row ? "ald-row is-me" : "ald-row"}>
            <rect x={X(r.at)} y={Y(r.level + r.high)} width={X(18) - X(0)} height={Y(0) - Y(r.high)} />
            {i === 0 && <path d={`M${X(r.at)} ${Y(r.level + 3.5)}h${X(18) - X(0)}`} />}
            <path d={`M${X(r.at + 4)} ${Y(r.level)}v-15a7 7 0 0 1 14 0v15M${X(r.at + 18)} ${Y(r.level + 3)}h26M${X(r.at + 23)} ${Y(r.level + 3)}V${Y(r.level)}`} />
            <text x={X(r.at + 9)} y={Y(r.level + r.high) - 10} textAnchor="middle">{"ABCD"[i]}</text>
          </g>
        ))}
        <path d={`M${sx} ${Y(e)}L1360 ${Y(e * 0.16)}`} className="ald-sight" />
        <g className="ald-you" transform={`translate(${sx} ${Y(e)})`}><circle r="4.6" /><path d={`M0 4V${Y(0) - Y(1.55)}`} /><text x="10" y="-9">{tx.you}</text></g>
        <text x={X(157)} y={Y(4) + 30} textAnchor="middle">{tx.pool}</text>
        <text x="1260" y={Y(0) + 32} textAnchor="middle" className="ald-sea-t">{tx.sea}</text>
      </svg>
      <p className="al-lede">{h.row < 3 ? tx.over(km, m, h.row ? tx.terr : tx.roofT) : tx.overTrees(km, m)}</p>
    </section>
  );
}

function Body({ h }: { h: Home }) {
  const { t, lang } = useAlbora();
  const tx = TX[lang];
  const row = HOMES.filter((x) => x.row === h.row);
  const inside = GRID.interiors.filter(Boolean);
  return (
    <>
      <Arrive h={h} />
      <section className="ald-plan">
        <div>
          <p className={`al-status is-${h.status}`}>{t.status[h.status]}</p>
          <h2 className="al-display">{KINDS[h.kind].name[lang]}</h2>
          <p className="ald-story">{STORY[h.kind][lang]}</p>
          <dl className="al-facts">
            <div><dt>{t.inside}</dt><dd>{h.inside} m²</dd></div>
            <div><dt>{t.outside}</dt><dd>{h.outside} m²</dd></div>
            <div><dt>{t.view}</dt><dd>{h.view[lang]}</dd></div>
            <div><dt>{t.price}</dt><dd>{h.status === "sold" ? t.status.sold : eur(h.price)}</dd></div>
          </dl>
          <p className="al-small">{h.status === "sold" ? t.soldOut : t.priceNote}</p>
          <Link href={`/showcase/albora/?home=${h.code}#call`} className="al-btn al-btn-bloom">{h.status === "sold" ? tx.wait : t.callAbout(h.code)}</Link>
        </div>
        <Plan h={h} />
      </section>
      <Hill h={h} />
      {inside.length > 0 && <ul className="ald-rooms">{inside.map((src, i) => <li key={src}><Img src={src} alt={t.interiorTabs[i]} sizes="(max-width: 800px) 50vw, 25vw" widths={[480, 800]} /></li>)}</ul>}
      <nav className="ald-lane" aria-labelledby="ald-lane-h">
        <h2 id="ald-lane-h" className="al-display">{tx.lane("ABCD"[h.row])}</h2>
        <ul>
          {row.map((x) => {
            const d = door(x);
            return (
              <li key={x.code}>
                <Link href={href(x)} aria-current={x.code === h.code ? "page" : undefined} aria-label={`${x.code}, ${t.bedsN(x.beds)}, ${t.status[x.status]}`}>
                  <svg viewBox="-150 -372 300 400" aria-hidden><path d={ARCH[d.arch]} fill="none" stroke="#cfc8ba" strokeWidth="16" /><Leaves d={d} /><path d="M-128 0H128V14H-128Z" fill="#f7f4ec" stroke="#b9b09d" /><Tile h={x} d={d} x={124} y={-150} s={0.9} /></svg>
                  <strong>{t.bedsN(x.beds)}</strong><span>{x.status === "available" ? eur(x.price) : t.status[x.status]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="ald-rows">{[0, 1, 2, 3].filter((r) => r !== h.row).map((r) => <Link key={r} href={href(HOMES.find((x) => x.row === r)!)}>{tx.lane("ABCD"[r])}</Link>)}</p>
      </nav>
    </>
  );
}

export default function HomePage({ code }: { code: string }) {
  return <Shell><Body h={HOMES.find((x) => x.code.toLowerCase() === code)!} /></Shell>;
}
