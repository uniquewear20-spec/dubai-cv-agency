// components/site/Ticks.tsx — an allowance drawn at its true size: one mark for each AI application, fifty to a row,
// so 5, 50, 100 and 200 can be compared by eye. In the agent the used ones fade. The number is always written beside it.

const CSS = `
.z-ticks { display: block; width: 100%; overflow: visible; }
.z-ticks path { fill: var(--z-gold); }
.z-ticks .is-used { fill: var(--z-rule-strong); }
.z-ticks .is-empty { fill: none; stroke: var(--z-rule-strong); stroke-width: 1; vector-effect: non-scaling-stroke; }
[dir="rtl"] .z-ticks { transform: scaleX(-1); }
`;

const ROW = 50;
const marks = (from: number, to: number, h: number, gap: number) => {
  let d = "";
  for (let i = from; i < to; i++) d += `M${(i % ROW) * 2} ${Math.floor(i / ROW) * (h + gap)}h1v${h}h-1z`;
  return d;
};

export default function Ticks({ total, used = 0, height = 22, gap = 7, className = "" }: { total: number; used?: number; height?: number; gap?: number; className?: string }) {
  const rows = Math.max(1, Math.ceil(total / ROW)), tall = rows * (height + gap) - gap;
  return (
    <>
      <style href="z-ticks" precedence="default">{CSS}</style>
      <svg className={`z-ticks ${className}`} viewBox={`0 0 ${ROW * 2 - 1} ${tall}`} height={tall} preserveAspectRatio="none" aria-hidden>
        {total - used > 0 && <path d={marks(0, total - used, height, gap)} />}
        {used > 0 && <path className="is-used" d={marks(total - used, total, height, gap)} />}
      </svg>
    </>
  );
}
