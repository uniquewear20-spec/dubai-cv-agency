"use client";

// NOMAD's logo system: the client's own camel and NOMAD wordmark, used exactly as supplied. The camel shows
// as ivory thread, or (tone "ink") as its exact silhouette in the surrounding ink colour.

import type { CSSProperties } from "react";
import { CAMEL_IMG, LOCKUP, WORDMARK_IMG as WM } from "@/lib/showcase/nomad-brand";

type CamelProps = { size?: number | string; className?: string; title?: string; draw?: boolean; mark?: boolean; tone?: "thread" | "ink"; style?: CSSProperties };

/** The camel. `draw` reveals it left to right like a line of stitching (CSS in nomad.css; instant for reduced motion). */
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

/** The NOMAD wordmark as supplied. `width` sizes the letters; the flare's glow may run past them. */
export function Wordmark({ width = 200, className = "", title = "NOMAD", style, letters = false }: { width?: number | string; className?: string; title?: string; style?: CSSProperties; letters?: boolean; glint?: boolean }) {
  const span = WM.lx[1] - WM.lx[0];
  return (
    <span className={`du-wm${letters ? " du-wm-letters" : ""} ${className}`} style={{ width, ...style }} role="img" aria-label={title}>
      {letters ? (
        <span className="du-wm-mask" style={{ width: `${(WM.w / span) * 100}%`, marginLeft: `${(-WM.lx[0] / span) * 100}%`, aspectRatio: `${WM.w} / ${WM.h}` }} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={WM.src} alt="" draggable={false} decoding="async" style={{ width: `${(WM.w / span) * 100}%`, marginLeft: `${(-WM.lx[0] / span) * 100}%` }} />
      )}
    </span>
  );
}

/** Kept for the layout: nothing global is needed. */
export function BrandDefs() {
  return null;
}

/** Camel over the wordmark: the primary lockup. */
export function LogoVertical({ width = 180, className = "", title = "NOMAD" }: { width?: number | string; className?: string; title?: string }) {
  return (
    <span className={`du-lockup-v ${className}`} style={{ width, display: "inline-flex", flexDirection: "column", alignItems: "center" }} role="img" aria-label={title}>
      <Camel size={`${LOCKUP.camelW * 100}%`} />
      <span aria-hidden style={{ display: "block", width: "100%", paddingTop: `${LOCKUP.gap * 100}%` }} />
      <Wordmark width="100%" />
    </span>
  );
}

/** Wordmark, a hairline, then the camel. */
export function LogoHorizontal({ height = 40, className = "", title = "NOMAD" }: { height?: number; className?: string; title?: string }) {
  return (
    <span className={`du-lockup-h ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: height * 0.6, height }} role="img" aria-label={title}>
      <Wordmark width={height * 4.6} />
      <span style={{ width: 1, alignSelf: "stretch", background: "currentColor", opacity: 0.45 }} />
      <Camel size={(height * CAMEL_IMG.w) / CAMEL_IMG.h} />
    </span>
  );
}
