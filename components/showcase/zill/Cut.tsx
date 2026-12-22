"use client";

// The five buildings in section, drawn in metres. What is cut is solid; what lies beyond is line. The light is a shaft
// from the edge of each opening, clipped to the room it falls in, so it lands where the real sun would put it.

import type { ReactNode } from "react";

export type Light = { up: boolean; dx: number; prof: number; side: number; alt: number };
type Shaft = { a: [number, number]; b: [number, number]; room: string };
type Draw = { box: [number, number, number, number]; shafts: (l: Light) => Shaft[]; cut: ReactNode; beyond: ReactNode; day: string[]; night: string[]; front?: ReactNode };

const S = 34;
const R = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c?: string }) => <rect x={x * S} y={(-y - h) * S} width={w * S} height={h * S} className={c ?? "zlc-cut"} />;
const path = (pts: [number, number][], close = true) => `M${pts.map(([x, y]) => `${(x * S).toFixed(1)} ${(-y * S).toFixed(1)}`).join("L")}${close ? "Z" : ""}`;
const man = (x: number, y = 0, flip = 1) => <g className="zlc-man" transform={`translate(${x * S} ${-y * S}) scale(${flip * S * 0.0168} ${S * 0.0168})`}><circle cx="0" cy="-92" r="8" /><path d="M-9 -80Q0 -86 9 -80L12 -44L6 -42L7 0H1L0 -36L-2 0H-8L-6 -42L-11 -46Z" /></g>;
const seat = (x: number, y = 0, flip = 1) => <g className="zlc-man" transform={`translate(${x * S} ${-y * S}) scale(${flip * S * 0.0168} ${S * 0.0168})`}><circle cx="2" cy="-72" r="8" /><path d="M-6 -62Q2 -66 9 -60L10 -32L34 -30L36 0H29L28 -22L-6 -22Z" /></g>;
const tree = (x: number, y: number, h: number, r: number) => <g className="zlc-tree"><path d={`M${x * S} ${-y * S}C${(x + 0.15) * S} ${-(y + h * 0.4) * S} ${(x - 0.2) * S} ${-(y + h * 0.6) * S} ${x * S} ${-(y + h * 0.8) * S}`} /><circle cx={x * S} cy={-(y + h) * S} r={r * S} /><circle cx={(x - r * 0.5) * S} cy={-(y + h - r * 0.4) * S} r={r * 0.62 * S} /><circle cx={(x + r * 0.55) * S} cy={-(y + h - r * 0.25) * S} r={r * 0.55 * S} /></g>;

export const CUTS: Record<string, Draw> = {
  "courtyard-house": {
    box: [-7.6, 13.4, 35, 16.2],
    shafts: () => [{ a: [6, 4.35], b: [14, 8.35], room: path([[6, 0], [14, 0], [14, 8], [14, 60], [6, 60]]) }],
    beyond: <><path d={path([[6, 0], [6, 8], [14, 8], [14, 0]])} className="zlc-far" /><path d={path([[15.8, 8.3], [15.8, 12.2], [19, 12.2], [19, 8.3]])} className="zlc-far is-lit" />{[16.5, 17.2, 17.9].map((x) => <R key={x} x={x} y={10} w={0.34} h={1.7} c="zlc-slot" />)}<R x={7.2} y={4.8} w={1.1} h={1.9} c="zlc-win" /><R x={11.6} y={4.8} w={1.1} h={1.9} c="zlc-win" /><R x={8.4} y={0} w={3.2} h={2.7} c="zlc-win" />{tree(10.4, 0, 3.6, 1.7)}</>,
    cut: <><path d={path([[-90, -0.44], [-90, 0], [-1, 0], [-1, -0.44]])} className="zlc-ground" /><path d={path([[21, -0.44], [21, 0], [90, 0], [90, -0.44]])} className="zlc-ground" /><R x={-90} y={-3} w={180} h={2.57} c="zlc-ground" /><R x={-1} y={-0.45} w={22} h={0.45} /><R x={-0.95} y={0} w={0.24} h={3.8} c="zlc-screen" />
      <R x={0} y={0} w={0.6} h={4} c="zlc-earth" /><R x={5.4} y={2.6} w={0.6} h={1.4} c="zlc-earth" /><R x={-0.2} y={4} w={6.2} h={0.35} /><R x={14} y={2.6} w={0.6} h={2.2} c="zlc-earth" /><R x={14} y={6.8} w={0.6} h={1.2} c="zlc-earth" /><R x={19.4} y={0} w={0.6} h={8} c="zlc-earth" /><R x={14.6} y={3.75} w={4.8} h={0.3} /><R x={14} y={8} w={6.2} h={0.35} /><R x={9.3} y={-0.36} w={1.8} h={0.3} c="zlc-water" /></>,
    front: <>{seat(3, 0)}{man(16.4, 0)}{man(17.4, 4.05, -1)}</>,
    day: ["M-2.6 -9.4C4 -10.6 10 -11.6 15.4 -11.1", "M17.4 -10.6C17.4 -8 17.4 -5 17.2 -2.4C16.6 -1.3 14.8 -1.2 12.6 -1.2"], night: ["M10 -0.8C9.4 -3 10.6 -5 10 -8.4", "M7.4 -0.6C7 -3 8 -5 7.4 -8", "M17.4 -10.6C17.4 -8 17.4 -5 17.2 -2.4C16.6 -1.3 14.8 -1.2 12.6 -1.2", "M-3 -1.3C-1 -1.3 2 -1.3 5 -1.2"],
  },
  "mountain-guesthouse": {
    box: [-12, 11.8, 32, 16.6],
    shafts: (l) => {
      const room = path([[-90, -4.5], [-4.6, -4.5], [-4.6, 0], [5.5, 0], [5.5, 2.5], [0, 2.5], [-1.3, 3.3], [-1.3, 60], [-90, 60]]);
      if (l.side <= 0) return [{ a: [0, 2.5], b: [-90, 2.5], room }];
      const edges: [number, number][] = [[-1.3, 3.62], [3.4, 8.2], [6.2, 8.2]], a = edges.reduce((m, e) => (e[0] + e[1] * l.dx < m[0] + m[1] * l.dx ? e : m));
      return [{ a, b: [-90, a[1]], room }];
    },
    beyond: <><path d={path([[-60, 6], [-40, 9], [-27, 5], [-19, 6.4], [-12, 3.2], [-9, 4.6], [-6.4, 3.8], [-3, 6.4], [1, 5], [4, 7.4], [8, 6.6], [11.6, 10.2], [14.4, 9.4], [20, 13]], false)} className="zlc-ridge" /><R x={1} y={0} w={1.5} h={2.1} c="zlc-win" /></>,
    cut: <><path d={path([[-90, -4.8], [-90, -1.6], [-24, -2.2], [-12, -2.7], [-10, -3.1], [-7.4, -3], [-5.4, -1.6], [-4.6, -0.3], [-4.6, 0], [6.2, 0], [6.2, 1], [8, 2.4], [10.4, 3.6], [13, 6], [16, 7.6], [20, 10.8], [30, 15], [90, 40], [90, -4.8]])} className="zlc-ground" /><R x={-4.6} y={-0.25} w={11} h={0.25} /><R x={-4.6} y={0} w={0.4} h={0.6} c="zlc-stone" />
      <R x={0} y={2.5} w={0.45} h={0.8} c="zlc-stone" /><R x={5.5} y={0} w={0.5} h={3.3} c="zlc-stone" /><R x={-1.3} y={3.3} w={5.2} h={0.32} /><R x={3.6} y={3.3} w={0.4} h={4.6} c="zlc-stone" /><R x={5.6} y={3.3} w={0.4} h={4.6} c="zlc-stone" /><R x={3.4} y={7.9} w={2.8} h={0.3} /></>,
    front: <>{seat(-3, 0)}{man(3, 0)}</>,
    day: ["M-10 -8.6C-5 -9.4 -1 -8.8 3.6 -7.2", "M4.8 -7C4.8 -5 4.8 -3.6 4.6 -2C4 -1.1 2.6 -1 -1.6 -1"], night: ["M12 -7.4C9 -5.4 7.4 -4.6 6.4 -4.4C5 -4.6 4.8 -4 4.8 -3C4.6 -1.6 3 -1 0.4 -1C-2 -1 -4.4 -0.9 -6.8 1", "M-1 -1.4C-0.6 -3 -1.8 -5 -1.4 -7.2"],
  },
  "earth-villa": {
    box: [-9, 10.2, 30, 14],
    shafts: (l) => (l.side > 0 ? [{ a: [10.1, 3.4], b: [90, 3.4], room: path([[0.5, 0], [90, 0], [90, 60], [10.1, 60], [10.1, 3.4], [0.5, 3.4]]) }] : [{ a: [10.1, 3.74], b: [90, 3.74], room: path([[10.1, 0], [90, 0], [90, 60], [10.1, 60]]) }]),
    beyond: <><path d="M-3000 -34H3400" className="zlc-sea" /><path d="M-3000 -24H3400M-3000 -15H3400" className="zlc-sea is-thin" /><R x={2.4} y={1} w={1.6} h={1.1} c="zlc-win" />{tree(14.6, 0, 3.4, 1.7)}{tree(18.6, 0, 2.7, 1.35)}</>,
    cut: <><path d={path([[-90, -3.8], [-90, -0.9], [-9, -0.6], [-4, -0.4], [-0.6, -0.3], [11, -0.3], [14, 0], [21, -0.4], [90, -0.7], [90, -3.8]])} className="zlc-ground" /><R x={-0.6} y={-0.3} w={11} h={0.3} /><R x={0} y={0} w={0.5} h={1.9} c="zlc-earth" /><R x={0} y={2.7} w={0.5} h={0.7} c="zlc-earth" /><R x={-0.7} y={3.4} w={10.8} h={0.34} /><R x={6.9} y={2.7} w={0.12} h={0.7} /></>,
    front: <>{man(4.8, 0)}{seat(8.2, 0)}<path d={path([[7, 0], [7, 2.7]], false)} className="zlc-glass" /></>,
    day: ["M-6 -2.3C-3 -2.4 -1 -2.3 1 -2.2C4 -2 6 -1.6 9 -1.8C11 -2 12 -2.6 13 -3.4"], night: ["M-6 -2.3C-3 -2.4 -1 -2.3 1 -2.2C3 -2 4.6 -1.8 6 -1.7", "M9 -1.6C9.4 -3 11 -4.4 11.4 -6.4"],
  },
  "arcade-cafe": {
    box: [-14.5, 9.8, 28, 13],
    shafts: (l) => {
      const street = path([[4.1, -0.2], [90, -0.2], [90, 60], [4.1, 60]]), inside = path([[-9, 0], [4.1, 0], [4.1, 3.9], [-9, 3.9]]);
      if (l.side <= 0) return [{ a: [4.1, 5.24], b: [90, 5.24], room: street }];
      // Below the screen the light is whole; between its slats it arrives as stripes.
      return [{ a: [4.1, 5.24], b: [90, 5.24], room: street }, { a: [4.1, 2.05], b: [4.1, 0], room: inside }, ...Array.from({ length: 9 }, (_, i): Shaft => ({ a: [4.1, Math.min(3.9, 2.25 + i * 0.2)], b: [4.1, 2.14 + i * 0.2], room: inside }))];
    },
    beyond: <><path d={path([[-9, 0], [-9, 4.2]], false)} className="zlc-far" />{[-7.6, -5.4, -3.2].map((x) => <R key={x} x={x} y={1.2} w={1.3} h={1.9} c="zlc-win" />)}<path d={`M${0.3 * S} 0V${-2.9 * S}Q${0.3 * S} ${-3.9 * S} ${2 * S} ${-3.9 * S}Q${3.7 * S} ${-3.9 * S} ${3.7 * S} ${-2.9 * S}V0`} className="zlc-far" />{tree(9.6, 0, 4.4, 1.5)}</>,
    cut: <><R x={-90} y={-3.2} w={180} h={3} c="zlc-ground" /><R x={-9.4} y={-0.2} w={13.9} h={0.2} /><R x={-9.4} y={0} w={0.4} h={5.2} c="zlc-stone" /><R x={-0.15} y={2.9} w={0.3} h={2.3} c="zlc-stone" /><R x={3.7} y={3.9} w={0.4} h={1.3} c="zlc-stone" /><R x={-9.4} y={4.9} w={13.5} h={0.34} /><R x={-1.9} y={4.35} w={0.1} h={0.5} /><path d={path([[-90, -0.2], [90, -0.2]], false)} className="zlc-line" /></>,
    front: <>{Array.from({ length: 9 }, (_, i) => <R key={i} x={3.84} y={2.05 + i * 0.2} w={0.14} h={0.09} c="zlc-cut" />)}{seat(1, 0)}{seat(3, 0, -1)}{man(-4, 0)}{man(7.4, -0.2, -1)}<R x={1.75} y={0} w={0.5} h={0.75} c="zlc-table" /></>,
    day: ["M10 -1.4C7 -1.4 4 -1.6 2 -1.7C0 -1.8 -3 -2 -6 -2.6", "M-7 -3.6C-3 -4.2 -1 -3.6 1.4 -3.3C3 -3.1 4.6 -4 5.6 -5.8"], night: ["M10 -1.4C7 -1.4 4 -1.5 2 -1.6C0 -1.7 -3 -1.9 -7 -2.4"],
  },
  "desert-pavilion": {
    box: [-14, 9.8, 28, 13],
    shafts: () => [{ a: [-1.5, 3.7], b: [1.5, 3.7], room: path([[-5, 0], [5, 0], [5, 3.7], [1.5, 3.7], [1.5, 60], [-1.5, 60], [-1.5, 3.7], [-5, 3.7]]) }],
    beyond: <><path d={path([[-90, 2], [-60, 4], [-40, 1.6], [-26, 3.2], [-14, 1], [-10, 2], [-6.6, 1.1], [7, 1.3], [10.4, 2.4], [14, 1.2], [28, 3.4], [44, 1.4], [70, 3.6], [90, 2]], false)} className="zlc-ridge" /><path d={path([[-5, 0], [-5, 3.4], [5, 3.4], [5, 0]])} className="zlc-far" /><R x={-1.1} y={0} w={2.2} h={2.5} c="zlc-win" /></>,
    cut: <><path d={path([[-90, -3.2], [-90, 1.4], [-30, 0.4], [-20, 1.2], [-14, 0.5], [-10.6, 0.9], [-7.4, 0.2], [-5.4, -0.25], [5.4, -0.25], [8, 0.4], [11, 1.1], [14, 0.3], [22, 1], [40, 0.2], [90, 1.2], [90, -3.2]])} className="zlc-ground" /><R x={-5.6} y={-0.3} w={11.2} h={0.3} /><R x={-5.4} y={0} w={0.4} h={3.4} c="zlc-stone" /><R x={5} y={0} w={0.4} h={3.4} c="zlc-stone" /><path d={path([[-5.6, 3.4], [-1.5, 3.4], [-1.5, 3.74], [-5.6, 4]])} className="zlc-cut" /><path d={path([[5.6, 3.4], [1.5, 3.4], [1.5, 3.74], [5.6, 4]])} className="zlc-cut" /><R x={-5} y={0} w={1.1} h={0.44} /><R x={3.9} y={0} w={1.1} h={0.44} /></>,
    front: <>{seat(-4.1, 0.05)}<g className="zlc-man" transform={`translate(${4.7 * S} ${-0.52 * S})`}><circle cx="2" cy="-6" r="4.6" /><path d="M-4 -9L-26 -7Q-46 -10 -52 -2L-50 0H-4Z" transform="translate(0 1)" /></g></>,
    day: ["M-10 -2.6C-7 -2.6 -6 -4.8 -4 -4.9C-1 -5 3 -5 8 -4.2"], night: ["M-2.6 -1C-1.6 -2 -0.4 -3 0 -6.8", "M2.6 -1C1.6 -2 0.8 -3 0.6 -6.4"],
  },
};

const air = (d: string) => d.replace(/-?\d+(\.\d+)?/g, (n) => (Number(n) * S).toFixed(1));

export function Cut({ slug, l, night, label }: { slug: string; l: Light; night: boolean; label: string }) {
  const D = CUTS[slug], [x, top, w, h] = D.box;
  // The mountain behind the guesthouse hides the morning sun.
  const hidden = slug === "mountain-guesthouse" && l.side > 0 && l.prof < 34;
  return (
    <svg className={`zlc${night ? " is-night" : ""}`} viewBox={`${x * S} ${-top * S} ${w * S} ${h * S}`} role="img" aria-label={label} direction="ltr">
      <defs>
        <pattern id="zlc-e" width="60" height="12" patternUnits="userSpaceOnUse"><rect width="60" height="12" fill="#a8744c" /><path d="M0 3Q15 1.500 30 3T60 3" stroke="#8d5c39" strokeWidth="1.5" fill="none" /><path d="M0 8.500Q15 10 30 8.500T60 8.500" stroke="#c39468" strokeWidth="1.300" fill="none" /></pattern>
        <pattern id="zlc-s" width="26" height="16" patternUnits="userSpaceOnUse"><rect width="26" height="16" fill="#8d8478" /><path d="M0 8H26M8 0V8M20 8V16" stroke="#6b6358" strokeWidth="1.200" /></pattern>
        {D.shafts(l).map((s, i) => <clipPath key={i} id={`zlc-r${i}`}><path d={s.room} /></clipPath>)}
      </defs>
      {night && <g className="zlc-stars">{Array.from({ length: 150 }, (_, i) => { const a = (i * 137.5) % 360, u = ((i * 61) % 100) / 100, v = ((i * 37 + 13) % 100) / 100; return <circle key={i} cx={((x - w * 0.5 + u * w * 2) * S).toFixed(1)} cy={((-top + v * h * 0.62) * S).toFixed(1)} r={(0.8 + ((a * 7) % 10) / 8).toFixed(1)} />; })}</g>}
      {D.beyond}
      {l.up && !hidden && D.shafts(l).map((s, i) => { const far = 90, mv = ([px, py]: [number, number]): [number, number] => [px + l.dx * far, py - far], up = ([px, py]: [number, number]): [number, number] => [px - l.dx * far, py + far]; return <path key={i} d={path([up(s.a), s.a, mv(s.a), mv(s.b), s.b, up(s.b)])} clipPath={`url(#zlc-r${i})`} className="zlc-light" />; })}
      {D.cut}{D.front}
      <g className="zlc-air">{(night ? D.night : D.day).map((d) => <path key={d} d={air(d)} />)}</g>
    </svg>
  );
}
