"use client";

// The client's runway lookbook (components/ui/runway-lookbook-stage, as supplied), dressed in NOMAD: the
// ambassadors' uniforms queue across the stage, and the rail beside it shows each look's pieces, cut from the
// figure itself, each with a link and a working add-to-bag.

import { useEffect, useMemo, useRef, useState } from "react";
import RunwayLookbookStage from "@/components/ui/runway-lookbook-stage";
import { CATEGORIES, aed, bySlug } from "@/lib/showcase/nomad";
import { LOOKS, type Look } from "@/lib/showcase/nomad-looks";
import { BASE } from "./Chrome";
import { keyGreen } from "./keyer";
import { stitchOnto } from "./stitch-canvas";
import { useNomad } from "./store";

/**
 * Every look ready to show: green-ground photographs cut out in the browser, the rest as they are. Resolves once,
 * when all have settled (a look that fails to load is left out), so the stage is built a single time.
 */
export function useCutLooks(looks: Look[] = LOOKS) {
  const [ready, setReady] = useState<(Look & { cut: string })[] | null>(null);
  useEffect(() => {
    let alive = true;
    Promise.allSettled(looks.map((l) => (l.keyed ? keyGreen(l.src, 1600).then((k) => (l.stitch?.length ? stitchOnto(k.url, l.stitch) : k.url)) : Promise.resolve(l.src)))).then((res) => {
      if (!alive) return;
      setReady(res.flatMap((r, i) => (r.status === "fulfilled" ? [{ ...looks[i], cut: r.value }] : [])));
    });
    return () => {
      alive = false;
    };
  }, [looks]);
  return ready;
}

export function NomadRunway({ title = "Collection 001", blurb }: { title?: string; blurb?: string }) {
  const { add, setQuick, lines } = useNomad();
  const act = useRef({ add, setQuick });
  useEffect(() => {
    act.current = { add, setQuick };
  });
  const cut = useCutLooks();
  const looks = useMemo(
    () =>
      (cut ?? []).map((l) => ({
        src: l.cut,
        alt: l.alt,
        products: l.pieces.flatMap((pc) => {
          const p = bySlug(pc.slug);
          if (!p) return [];
          return [
            {
              name: p.name,
              price: aed(p.price),
              crop: pc.crop,
              href: `${BASE}/product/${p.slug}`,
              onAdd: () => (p.sizes.length === 1 ? act.current.add(p.slug, p.colours[0].id, p.sizes[0]) : act.current.setQuick(p.slug)),
            },
          ];
        }),
      })),
    [cut],
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);
  if (!cut) return <div className="du-rwl du-rwl-wait" aria-busy="true" />;
  return (
    <div className="du-rwl">
      <RunwayLookbookStage
        looks={looks}
        header={false}
        height="calc(100svh - var(--head))"
        nav={CATEGORIES.map((c) => ({ label: c.name, href: `${BASE}/shop?c=${c.id}` }))}
        activeNav={-1}
        title={title}
        blurb={blurb ?? "Head to toe, the way the collection is meant to be worn. Scroll to bring the next uniform forward; its pieces wait on the right."}
        ctaLabel="Shop the look"
        onShopLook={(i) => {
          const l = cut[i];
          if (l) act.current.setQuick(l.pieces.find((pc) => bySlug(pc.slug)?.sizes.length !== 1)?.slug ?? l.pieces[0]?.slug ?? null);
        }}
        cartCount={count}
        loop={false}
        ariaLabel="NOMAD runway: the uniforms"
      />
    </div>
  );
}
