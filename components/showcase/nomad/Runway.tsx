"use client";

// The six uniforms on the client's runway: they queue in the dark, scroll walks the front one off and brings the next into
// the lamp, and its pieces glide in beside it. Used on the home page and at the head of the uniforms page.
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import RunwayLookbookStage from "@/components/ui/runway-lookbook-stage";
import { LOOKS, ONE, aed, bySlug } from "@/lib/showcase/nomad/pieces";
import { ALL_VIEWS, pic, picSet } from "@/lib/showcase/nomad/photos";
import { Word } from "./brand";
import { useNomad } from "./store";
import { BASE, useCalm } from "./ui";

/** "The Ridge uniform" is "Ridge" in the row of names. */
const short = (name: string) => {
  const s = name.replace(/^The /, "").replace(/ uniform/, "");
  return s[0].toUpperCase() + s.slice(1);
};

export default function Runway({ title }: { title: string }) {
  const { add, setQuick, setLook, saved, toggleSaved, setPanel, count } = useNomad();
  const calm = useCalm();
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);
  const act = useRef({ add, setQuick });
  useEffect(() => {
    act.current = { add, setQuick };
  });
  // the site's own header goes dark while the stage is under it
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("nm-on-stage", e.isIntersecting), { rootMargin: "-8px 0px -94% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      root.classList.remove("nm-on-stage");
    };
  }, []);
  const looks = useMemo(
    () =>
      LOOKS.map((l) => ({
        src: pic(l.view, 840, true),
        srcSet: picSet(l.view, true),
        sizes: "26svh",
        alt: ALL_VIEWS[l.view].alt,
        name: short(l.name),
        note: `${l.name}. ${l.line}`,
        products: l.parts.map((x) => {
          const p = bySlug(x.slug)!;
          return { id: p.slug, name: p.name, price: aed(p.price), src: pic(p.stand, 420, true), href: `${BASE}/product/${p.slug}/`, onAdd: () => (p.sizes[0] === ONE ? act.current.add(p.slug, ONE) : act.current.setQuick(p.slug)) };
        }),
      })),
    [],
  );
  return (
    <div className="nm-stage-wrap" ref={wrap}>
      <RunwayLookbookStage
        looks={looks}
        height="100svh"
        brand={<Word title="NOMAD" />}
        tabs={[{ label: "Runway", href: `${BASE}/lookbook/` }, { label: "The mark", href: `${BASE}/craft/` }, { label: "The house", href: `${BASE}/about/` }]}
        cartCount={count}
        onNavigate={({ kind }) => {
          if (kind === "search") setPanel("search");
          if (kind === "cart") setPanel("bag");
          if (kind === "login") router.push(`${BASE}/account/`);
          if (kind === "wishlist") router.push(`${BASE}/wishlist/`);
        }}
        title={title}
        onShopLook={setLook}
        saved={saved}
        onSave={toggleSaved}
        calm={calm}
        loop={false}
        ariaLabel="The six NOMAD uniforms"
      />
    </div>
  );
}
