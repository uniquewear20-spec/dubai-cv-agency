"use client";

// DUNE's logo system. The camel is the client's own artwork, used exactly as supplied: the ivory thread PNG,
// or (tone "ink") its exact silhouette filled with currentColor where it has to take the surrounding ink.

import { useId, type CSSProperties } from "react";
import { CAMEL_IMG, LOCKUP, WORDMARK as W, WORDMARK_STYLE, type WordmarkStyle } from "@/lib/showcase/dune-brand";

type CamelProps = { size?: number | string; className?: string; title?: string; draw?: boolean; mark?: boolean; tone?: "thread" | "ink"; style?: CSSProperties };

/** The camel. `draw` reveals it left to right like a line of stitching (CSS in dune.css; instant for reduced motion). */
export function Camel({ size = 120, className = "", title, draw = false, mark = false, tone, style }: CamelProps) {
  const t = tone ?? (mark ? "ink" : "thread");
  return (
    <span
      className={`du-camel du-camel-${t}${draw ? " is-draw" : ""} ${className}`}
      style={{ width: size, aspectRatio: `${CAMEL_IMG.w} / ${CAMEL_IMG.h}`, ...style }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {t === "thread" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="du-camel-fill" src={CAMEL_IMG.src} alt="" draggable={false} decoding="async" />
      ) : (
        <span className="du-camel-fill du-camel-ink" />
      )}
    </span>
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
  const { w, camelW, gap } = LOCKUP.vertical;
  return (
    <span className={`du-lockup-v ${className}`} style={{ width, display: "inline-flex", flexDirection: "column", alignItems: "center" }} role="img" aria-label={title}>
      <Camel size={`${(camelW / w) * 100}%`} />
      <span aria-hidden style={{ display: "block", width: "100%", paddingTop: `${(gap / w) * 100}%` }} />
      <Wordmark width="100%" />
    </span>
  );
}

/** Wordmark, a hairline, then the camel. */
export function LogoHorizontal({ height = 40, className = "", title = "DUNE" }: { height?: number; className?: string; title?: string }) {
  return (
    <span className={`du-lockup-h ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: height * 0.6, height }} role="img" aria-label={title}>
      <Wordmark width={(height * W.w) / 140} />
      <span style={{ width: 1, alignSelf: "stretch", background: "currentColor", opacity: 0.45 }} />
      <Camel size={(height * CAMEL_IMG.w) / CAMEL_IMG.h} />
    </span>
  );
}
