"use client";

// A product photograph with NOMAD's master logo laid onto it. The garments are photographed clean, then the
// exact camel and wordmark are embroidered on in the browser from the master vector: the same file on
// every piece, so the branding can never drift between images. Placement is per photograph, in fractions
// of the image, with a little rotation and perspective to sit on the cloth.

import { useEffect, useId, useState } from "react";
import { CAMEL_IMG, LOCKUP, WORDMARK_IMG as WM } from "@/lib/showcase/nomad-brand";
import type { Mark, Shot as ShotData } from "@/lib/showcase/nomad";
import { Img } from "../kit/Img";
import { shadeMap } from "./shade";

function Stitch({ id, tone, thread }: { id: string; tone: "cream" | "ink"; thread?: string }) {
  const ink = thread ?? (tone === "cream" ? "#e6dac6" : "#221812");
  return (
    <defs>
      <filter id={id} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
        {/* satin-stitch grain, raised thread and a soft shadow on the cloth */}
        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.42" numOctaves="2" seed="7" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" result="grainA" />
        <feFlood floodColor={ink} result="ink" />
        <feComposite in="ink" in2="SourceAlpha" operator="in" result="fill" />
        <feComposite in="grainA" in2="SourceAlpha" operator="in" result="grainIn" />
        <feBlend in="fill" in2="grainIn" mode="multiply" result="woven" />
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="bump" />
        <feSpecularLighting in="bump" surfaceScale="3.5" specularConstant="0.55" specularExponent="16" lightingColor="#fff6e8" result="sheen">
          <feDistantLight azimuth="225" elevation="48" />
        </feSpecularLighting>
        <feComposite in="sheen" in2="SourceAlpha" operator="in" result="sheenIn" />
        <feComposite in="woven" in2="sheenIn" operator="arithmetic" k1="0" k2="1" k3="0.45" k4="0" result="lit" />
        <feDropShadow in="lit" dx="0" dy="2.2" stdDeviation="1.6" floodColor="#000" floodOpacity="0.5" />
      </filter>
    </defs>
  );
}

/** The lockup (camel over wordmark), the camel alone or the wordmark alone, embroidered. */
/**
 * One mark, drawn from the master files. Given the photograph it sits on (`src`, `aspect` = width / height), it also
 * takes the cloth's light and folds onto its thread, so it reads as stitched into the garment, not laid on top.
 */
export function MarkArt({ m, src, aspect }: { m: Mark; src?: string; aspect?: number }) {
  const uid = useId().replace(/:/g, "");
  const tone = m.tone ?? "cream";
  // the lockup box, in wordmark letter-width units: camel above, NOMAD below
  const LW = WM.lx[1] - WM.lx[0], LH = WM.ly[1] - WM.ly[0];
  const camelW = LOCKUP.camelW * LW, camelX = (LW - camelW) / 2, gap = LOCKUP.gap * LW;
  const camelH = (camelW * CAMEL_IMG.h) / CAMEL_IMG.w;
  const box = m.kind === "text" ? { w: 1000, h: 420 } : m.kind === "camel" ? { w: CAMEL_IMG.w, h: CAMEL_IMG.h } : m.kind === "wordmark" ? { w: LW, h: LH } : { w: LW, h: camelH + gap + LH };
  const text = (fill?: string) => (
    <text x={500} y={318} textAnchor="middle" fontSize={330} fontWeight={500} letterSpacing={36} fill={fill} style={{ fontFamily: "var(--du-display), Georgia, serif" }}>
      {m.text}
    </text>
  );
  // the letters image placed so its letter box lands on [0, LW] x [y, y + LH]
  const letters = (y: number) => <image href={WM.letters} x={-WM.lx[0]} y={y - WM.ly[0]} width={WM.w} height={WM.h} />;
  const style: React.CSSProperties = {
    left: `${m.x * 100}%`,
    top: `${m.y * 100}%`,
    width: `${m.w * 100}%`,
    transform: `translate(-50%, -50%) perspective(600px) rotate(${m.rot ?? 0}deg) rotateY(${m.turn ?? 0}deg) skewY(${m.skew ?? 0}deg)`,
    opacity: m.alpha ?? 0.97,
  };
  // the camel is the client's embroidered artwork: shown as it is (with a shadow on the cloth) in cream; in dark
  // thread on light cloth its exact silhouette is stitched in the ink colour instead
  // in a chosen light thread, the artwork keeps its own stitches and takes the new colour
  const camelFilter = tone === "ink" ? `url(#${uid}-st)` : m.thread ? `url(#${uid}-tint)` : `url(#${uid}-cam)`;
  // the cloth's light under the mark (rotation is small enough to leave out)
  const [shade, setShade] = useState<string | null>(null);
  const hasCamel = m.kind === "camel" || !m.kind || m.kind === "lockup";
  const hasLetters = m.kind === "wordmark" || !m.kind || m.kind === "lockup";
  const isText = m.kind === "text";
  useEffect(() => {
    if (!src || !aspect) return;
    let alive = true;
    const h = m.w * (box.h / box.w) * aspect;
    shadeMap(src, { x: m.x, y: m.y, w: m.w, h })
      .then((u) => alive && setShade(u))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [src, aspect, m.x, m.y, m.w, box.h, box.w]);
  return (
    <svg className="du-mark" viewBox={`0 0 ${box.w} ${box.h}`} style={style} aria-hidden>
      <Stitch id={`${uid}-st`} tone={tone} thread={m.thread} />
      <defs>
        <filter id={`${uid}-cam`} x="-6%" y="-6%" width="112%" height="116%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.4" floodColor="#000" floodOpacity="0.45" />
        </filter>
        {m.thread && tone === "cream" && (
          <filter id={`${uid}-tint`} x="-6%" y="-6%" width="112%" height="116%" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.4 0.4 0.4 0 0  0.4 0.4 0.4 0 0  0.4 0.4 0.4 0 0  0 0 0 1 0" result="lum" />
            <feFlood floodColor={m.thread} result="ink" />
            <feBlend in="ink" in2="lum" mode="multiply" result="dyed" />
            <feComposite in="dyed" in2="SourceAlpha" operator="in" result="thread" />
            <feDropShadow in="thread" dx="0" dy="1.4" stdDeviation="1.4" floodColor="#000" floodOpacity="0.45" />
          </filter>
        )}
        {shade && (
          <mask id={`${uid}-thread`} maskUnits="userSpaceOnUse" x={0} y={0} width={box.w} height={box.h}>
            {hasCamel && <image href={CAMEL_IMG.mask} x={m.kind === "camel" ? 0 : camelX} y={0} width={m.kind === "camel" ? CAMEL_IMG.w : camelW} height={m.kind === "camel" ? CAMEL_IMG.h : camelH} />}
            {hasLetters && letters(m.kind === "wordmark" ? 0 : camelH + gap)}
            {isText && text("#fff")}
          </mask>
        )}
      </defs>
      {hasCamel && (
        <image href={CAMEL_IMG.src} x={m.kind === "camel" ? 0 : camelX} y={0} width={m.kind === "camel" ? CAMEL_IMG.w : camelW} height={m.kind === "camel" ? CAMEL_IMG.h : camelH} filter={camelFilter} />
      )}
      {hasLetters && <g filter={`url(#${uid}-st)`}>{letters(m.kind === "wordmark" ? 0 : camelH + gap)}</g>}
      {isText && <g filter={`url(#${uid}-st)`}>{text("#fff")}</g>}
      {shade && (
        <image
          href={shade}
          x={0}
          y={0}
          width={box.w}
          height={box.h}
          preserveAspectRatio="none"
          mask={`url(#${uid}-thread)`}
          style={{ mixBlendMode: tone === "ink" ? "multiply" : "soft-light" }}
          opacity={tone === "ink" ? 0.55 : 0.95}
        />
      )}
    </svg>
  );
}

/**
 * The photograph framed like object-fit: cover inside its box, with the marks riding on it. `aspect` is the
 * photograph's width / height (3 / 4 for the studio set).
 */
/** A cropped view shows the photograph 1/size times larger than its frame: ask the browser for that much. */
function zoomSizes(sizes: string, k: number) {
  if (k <= 1.001) return sizes;
  return sizes
    .split(",")
    .map((part) => {
      const p = part.trim();
      const m = p.match(/^(\(.*\))\s+(.+)$/);
      return m ? `${m[1]} calc(${m[2]} * ${k.toFixed(3)})` : `calc(${p} * ${k.toFixed(3)})`;
    })
    .join(", ");
}

export function ShotImg({ shot, sizes, widths, eager, alt }: { shot: ShotData; sizes: string; widths?: number[]; eager?: boolean; alt?: string }) {
  const aspect = shot.aspect ?? 3 / 4;
  // the visible part of the photograph: left, top and size as fractions (a square in fractions keeps the ratio)
  const [vx, vy, vs] = shot.view ?? [0, 0, 1];
  const zoom = 1 / vs;
  const ws = widths && zoom > 1.001 ? [...new Set([...widths, ...widths.map((w) => Math.min(3400, Math.round((w * zoom) / 100) * 100))])].sort((a, b) => a - b) : widths;
  const contain = shot.fit === "contain";
  return (
    <span className={`du-shot${contain ? " du-shot-contain" : ""}`} style={{ ["--a" as string]: aspect }}>
      {contain && shot.src && (
        <span className="du-shot-fill" aria-hidden>
          <Img src={shot.src} alt="" sizes="200px" widths={[320]} />
        </span>
      )}
      <span className="du-shot-frame">
        <span className="du-shot-view" style={{ left: `${(-vx / vs) * 100}%`, top: `${(-vy / vs) * 100}%`, width: `${100 / vs}%`, height: `${100 / vs}%` }}>
          <Img src={shot.src} alt={alt ?? shot.alt} sizes={zoomSizes(sizes, zoom)} widths={ws} eager={eager} />
          {shot.src && shot.marks?.map((m, i) => <MarkArt key={i} m={m} src={shot.src} aspect={aspect} />)}
        </span>
      </span>
    </span>
  );
}
