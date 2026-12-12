"use client";

// A product photograph with DUNE's master logo laid onto it. The garments are photographed clean, then the
// exact camel and wordmark are embroidered on in the browser from the master vector: the same file on
// every piece, so the branding can never drift between images. Placement is per photograph, in fractions
// of the image, with a little rotation and perspective to sit on the cloth.

import { useId } from "react";
import { CAMEL_IMG, LOCKUP, WORDMARK as W } from "@/lib/showcase/dune-brand";
import type { Mark, Shot as ShotData } from "@/lib/showcase/dune";
import { Img } from "../kit/Img";
import { WordmarkGlyphs } from "./Brand";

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
export function MarkArt({ m }: { m: Mark }) {
  const uid = useId().replace(/:/g, "");
  const tone = m.tone ?? "cream";
  const { w: LW, camelW, gap } = LOCKUP.vertical;
  const camelX = (LW - camelW) / 2;
  const camelH = (camelW * CAMEL_IMG.h) / CAMEL_IMG.w;
  const box = m.kind === "camel" ? { w: CAMEL_IMG.w, h: CAMEL_IMG.h } : m.kind === "wordmark" ? { w: W.w, h: 104 } : { w: LW, h: camelH + gap + 102 };
  const style: React.CSSProperties = {
    left: `${m.x * 100}%`,
    top: `${m.y * 100}%`,
    width: `${m.w * 100}%`,
    transform: `translate(-50%, -50%) perspective(600px) rotate(${m.rot ?? 0}deg) rotateY(${m.turn ?? 0}deg) skewY(${m.skew ?? 0}deg)`,
    opacity: m.alpha ?? 0.97,
  };
  return (
    <svg className="du-mark" viewBox={`0 0 ${box.w} ${box.h}`} style={style} aria-hidden>
      <Stitch id={`${uid}-st`} tone={tone} thread={m.thread} />
      <g filter={`url(#${uid}-st)`} fill="#fff" stroke="#fff" style={{ color: "#fff", ["--du-arm" as string]: "#fff" }}>
        {m.kind === "camel" && <image href={CAMEL_IMG.src} x={0} y={0} width={CAMEL_IMG.w} height={CAMEL_IMG.h} />}
        {m.kind === "wordmark" && <WordmarkGlyphs uid={uid} />}
        {(!m.kind || m.kind === "lockup") && (
          <>
            <image href={CAMEL_IMG.src} x={camelX} y={0} width={camelW} height={camelH} />
            <g transform={`translate(0 ${camelH + gap})`}>
              <WordmarkGlyphs uid={uid} />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}

/**
 * The photograph framed like object-fit: cover inside its box, with the marks riding on it. `aspect` is the
 * photograph's width / height (3 / 4 for the studio set).
 */
export function ShotImg({ shot, sizes, widths, eager, alt }: { shot: ShotData; sizes: string; widths?: number[]; eager?: boolean; alt?: string }) {
  const aspect = shot.aspect ?? 3 / 4;
  // the visible part of the photograph: left, top and size as fractions (a square in fractions keeps the ratio)
  const [vx, vy, vs] = shot.view ?? [0, 0, 1];
  return (
    <span className="du-shot" style={{ ["--a" as string]: aspect }}>
      <span className="du-shot-frame">
        <span className="du-shot-view" style={{ left: `${(-vx / vs) * 100}%`, top: `${(-vy / vs) * 100}%`, width: `${100 / vs}%`, height: `${100 / vs}%` }}>
          <Img src={shot.src} alt={alt ?? shot.alt} sizes={sizes} widths={widths} eager={eager} />
          {shot.src && shot.marks?.map((m, i) => <MarkArt key={i} m={m} />)}
        </span>
      </span>
    </span>
  );
}
