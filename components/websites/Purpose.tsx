"use client";
// components/websites/Purpose.tsx — the same websites on paper, sorted by the job each does for the business. Every row
// is a name in its own lettering, the one thing to try on that website, and a picture of it.
import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { Concept } from "@/lib/showcase/catalog";
import { pick, type L10n, type Lang } from "@/lib/site";
import Lettering from "./Lettering";
import { GOALS, cover, siteHref } from "./sites";

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
const T = {
  h: L("What should your website do?", "Que doit faire votre site ?", "ماذا تريد من موقعك؟"),
  body: L("Look for the job you need done, then try it on a working website.", "Cherchez ce dont vous avez besoin, puis essayez-le sur un site qui fonctionne.", "ابحث عمّا تحتاج إليه، ثم جرّبه على موقع يعمل فعلاً."),
  open: L("Open the website", "Ouvrir le site", "افتح الموقع"),
  build: L("Build something like this", "Créer un site comme celui-ci", "أريد موقعاً مثل هذا"),
  demo: L(
    "Bags, checkouts and bookings on these concept websites are demonstrations: nothing is charged or reserved.",
    "Sur ces sites concepts, les paniers, paiements et réservations sont des démonstrations : rien n’est débité ni réservé.",
    "السلال والدفع والحجوزات في هذه المواقع النموذجية للعرض فقط: لا يُخصم أي مبلغ ولا يُحجز شيء.",
  ),
};

export default function Purpose({ lang, onBuild, onEnter }: { lang: Lang; onBuild: (c: Concept) => void; onEnter: (c: Concept) => void }) {
  const t = (k: keyof typeof T) => pick(T[k], lang);
  return (
    <section className="zs-paper lp-do" aria-labelledby="lp-do-h">
      <div className="z-wrap z-wrap-wide">
        <div className="lp-do-top">
          <h2 id="lp-do-h" className="z-serif">{t("h")}</h2>
          <p>{t("body")}</p>
        </div>
        {GOALS.map((g) => (
          <div className="lp-goal" key={g.id}>
            <div className="lp-goal-h">
              <h3 className="z-serif">{pick(g.name, lang)}</h3>
              <p>{pick(g.what, lang)}</p>
            </div>
            <ul>
              {g.sites.map((c) => (
                <li key={c.slug} className="lp-row">
                  <div className="lp-row-h">
                    <a className="lp-row-n" href={siteHref(c, lang)} target="_blank" rel="noopener" aria-label={`${t("open")}: ${c.name}`} onClick={() => onEnter(c)}>
                      <Lettering slug={c.slug} name={c.name} />
                    </a>
                    <button type="button" onClick={() => onBuild(c)} aria-label={`${t("build")}: ${c.name}`}>{t("build")}</button>
                  </div>
                  <p className="lp-row-t">{pick(c.feature, lang)}</p>
                  <span className="lp-row-d" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cover(c.slug, 720)} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.focus ?? "50% 50%" }} />
                    <ArrowUpRight size={18} className="lp-arrow" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="lp-demo">{t("demo")}</p>
      </div>
    </section>
  );
}
