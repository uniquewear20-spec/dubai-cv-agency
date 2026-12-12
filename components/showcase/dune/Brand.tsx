"use client";

// DUNE's logo system, drawn from the master geometry in lib/showcase/dune-brand.ts: the camel traced from
// the client's reference and the original wordmark. Everything uses currentColor, so a parent sets the ink.

import { useId, type CSSProperties } from "react";
import { CAMEL, CAMEL_MARK, LOCKUP, WORDMARK as W, WORDMARK_STYLE, type WordmarkStyle } from "@/lib/showcase/dune-brand";

type CamelProps = { size?: number | string; className?: string; title?: string; draw?: boolean; mark?: boolean; style?: CSSProperties };

/** The camel emblem. `draw` traces its outline, then fills it (CSS in dune.css; skipped for reduced motion). */
export function Camel({ size = 120, className = "", title, draw = false, mark = false, style }: CamelProps) {
  const g = mark ? CAMEL_MARK : { x: 0, y: 0, ...CAMEL };
  return (
    <svg
      viewBox={`${g.x} ${g.y} ${g.w} ${g.h}`}
      width={size}
      className={`du-camel${draw ? " is-draw" : ""} ${className}`}
      style={{ aspectRatio: `${g.w} / ${g.h}`, height: "auto", ...style }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path className="du-camel-fill" d={g.d} fill="currentColor" fillRule="evenodd" />
      {draw && <path className="du-camel-line" d={g.d} pathLength={1} fill="none" stroke="currentColor" strokeWidth={5} />}
    </svg>
  );
}

/** The letters as SVG children in the 722 x 100 wordmark space, for use inside another SVG. */
export function WordmarkGlyphs({ variant = WORDMARK_STYLE, uid }: { variant?: WordmarkStyle; uid: string }) {
  const shape = variant === "facet" ? W.facet : W.mono;
  const cut = variant === "cut";
  return (
    <g className="du-wm-glyphs">
      <defs>
        <clipPath id={`${uid}-n`}>
          <rect x="0" y="0" width="80" height="100" />
        </clipPath>
        {cut && (
          <mask id={`${uid}-cut`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="760" height="130">
            <rect x="-10" y="-10" width="760" height="130" fill="#fff" />
            <rect x="-10" y="45" width="650" height="10" fill="#000" />
          </mask>
        )}
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth={W.stroke} strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit={8} mask={cut ? `url(#${uid}-cut)` : undefined}>
        <path d={shape.d} />
        <path transform="translate(216 0)" d={shape.u} />
        <g transform="translate(436 0)" clipPath={`url(#${uid}-n)`}>
          <path d={W.n} />
        </g>
        <path transform="translate(656 0)" d={W.e} />
        <path transform="translate(656 0)" d={W.arm} />
      </g>
      <g className="du-wm-arm">
        <path d={W.horizon} fill="none" strokeWidth={3} style={{ stroke: "var(--du-arm, #D4AF6A)" }} />
        <path className="du-wm-sun" d={W.sun} stroke="none" style={{ fill: "var(--du-arm, #D4AF6A)" }} />
      </g>
    </g>
  );
}

type WordmarkProps = { width?: number | string; className?: string; title?: string; glint?: boolean; variant?: WordmarkStyle; style?: CSSProperties };

/** DUNE in the master wordmark. The sun setting inside the D is the brand's one gold element. */
export function Wordmark({ width = 160, className = "", title, glint = false, variant, style }: WordmarkProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={`0 -2 ${W.w} 104`}
      width={width}
      className={`du-wm${glint ? " is-glint" : ""} ${className}`}
      style={{ aspectRatio: `${W.w} / 104`, height: "auto", ...style }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <WordmarkGlyphs variant={variant} uid={uid} />
    </svg>
  );
}

/** Kept for the layout: nothing global is needed now that the gold is a plain stroke. */
export function BrandDefs() {
  return null;
}

/** Camel over the wordmark: the primary lockup. */
export function LogoVertical({ width = 180, className = "", title = "DUNE" }: { width?: number | string; className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const { w, camelW, camelX, gap } = LOCKUP.vertical;
  const camelH = (camelW * CAMEL.h) / CAMEL.w;
  const h = camelH + gap + 102;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={width} className={`du-lockup-v ${className}`} style={{ aspectRatio: `${w} / ${h}`, height: "auto" }} role="img" aria-label={title}>
      <g transform={`translate(${camelX} 0) scale(${camelW / CAMEL.w})`}>
        <path d={CAMEL.d} fill="currentColor" fillRule="evenodd" />
      </g>
      <g transform={`translate(0 ${camelH + gap})`}>
        <WordmarkGlyphs uid={uid} />
      </g>
    </svg>
  );
}

/** Wordmark, a hairline, then the camel. */
export function LogoHorizontal({ height = 40, className = "", title = "DUNE" }: { height?: number; className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const { h, gap } = LOCKUP.horizontal;
  const camelW = (h * CAMEL.w) / CAMEL.h;
  const x = W.w + gap * 2 + 4;
  const total = x + camelW;
  return (
    <svg viewBox={`0 0 ${total} ${h}`} height={height} className={`du-lockup-h ${className}`} style={{ aspectRatio: `${total} / ${h}`, width: "auto" }} role="img" aria-label={title}>
      <g transform={`translate(0 ${(h - 100) / 2})`}>
        <WordmarkGlyphs uid={uid} />
      </g>
      <path d={`M${W.w + gap} 0V${h}`} stroke="currentColor" strokeOpacity={0.45} strokeWidth={3} />
      <g transform={`translate(${x} 0) scale(${h / CAMEL.h})`}>
        <path d={CAMEL.d} fill="currentColor" fillRule="evenodd" />
      </g>
    </svg>
  );
}
