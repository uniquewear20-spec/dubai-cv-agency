"use client";
// components/websites/WebsitesApp.tsx — /websites/, the landing page for business websites: a screen on which the real
// websites run, the same websites sorted by what they do, and four answers that start a brief.
import { useCallback, useState } from "react";
import SiteShell, { useSite } from "@/components/site/SiteShell";
import Viewer from "@/components/site/Viewer";
import WebsiteBrief from "@/components/site/WebsiteBrief";
import { L } from "@/lib/offer/l10n";
import { WEBSITE_FROM } from "@/lib/offer/services";
import type { Concept } from "@/lib/showcase/catalog";
import Purpose from "./Purpose";
import Reel, { FILM } from "./Reel";
import Start from "./Start";
import { TYPE_OF, industry, siteHref, type BriefStart } from "./sites";

const CTA = L("Start my website", "Démarrer mon site", "ابدأ موقعي");
const FROM = L("From {a}.", "Dès {a}.", "ابتداءً من {a}.");

function Body() {
  const { lang, t, price, currency, rates } = useSite();
  const [brief, setBrief] = useState<BriefStart | null>(null);
  const [visited, setVisited] = useState("");
  const [inside, setInside] = useState<Concept | null>(null);
  const closeBrief = useCallback(() => setBrief(null), []);
  const amount = price(WEBSITE_FROM);
  const build = (c: Concept) => setBrief({ type: TYPE_OF[c.category], inspired: { name: c.name, slug: c.slug } });
  const enter = (c: Concept) => setVisited(c.slug);
  const step = (c: Concept) => { setInside(c); setVisited(c.slug); };
  return (
    <>
      <Reel lang={lang} price={t(FROM, { a: amount })} busy={brief !== null || inside !== null} onBuild={build} onInside={step} onEnter={enter} />
      <Purpose lang={lang} onBuild={build} onEnter={enter} />
      <Start lang={lang} price={amount} visited={visited} onStart={setBrief} />
      <Viewer lang={lang} site={inside && { id: inside.slug, name: inside.name, what: industry(inside.category, lang), href: siteHref(inside, lang) }} onClose={() => setInside(null)}
        onBuild={id => build(FILM.find(c => c.slug === id)!)} onMove={by => step(FILM[(FILM.indexOf(inside!) + by + FILM.length) % FILM.length])} />
      <WebsiteBrief key={brief ? JSON.stringify(brief) : "closed"} open={brief !== null} preset={brief?.type} style={brief?.style} languages={brief?.languages} inspired={brief?.inspired} onClose={closeBrief} lang={lang} currency={currency} rates={rates} />
    </>
  );
}

export default function WebsitesApp() {
  return <SiteShell current="/websites/" cta={{ href: "#start", label: CTA }} className="lp"><Body /></SiteShell>;
}
