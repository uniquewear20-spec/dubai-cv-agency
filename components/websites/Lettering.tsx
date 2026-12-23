// A website's name in its own lettering, from public/showcase/lettering.svg. Size it with --cap (the height of a
// capital letter); it never grows wider than its container. A name that has not been drawn is set in the page's serif.
import type { CSSProperties } from "react";
import { LETTERING } from "@/lib/showcase/lettering";

export default function Lettering({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const w = LETTERING[slug];
  if (!w) return <span className={`lt-text z-serif ${className}`} dir="ltr">{name}</span>;
  return (
    <svg className={`lt ${className}`} viewBox={`0 0 ${w} 960`} style={{ "--ar": (w / 700).toFixed(3) } as CSSProperties} role="img" aria-label={name} focusable="false">
      <use href={`/showcase/lettering.svg#${slug}`} />
    </svg>
  );
}
