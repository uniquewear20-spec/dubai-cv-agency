"use client";
// components/websites/WebsitesApp.tsx — /websites/, the landing page for business websites: the hall of doors, the same
// websites sorted by what they do, and four answers that start a brief. Language, theme and currency follow the
// choices made anywhere else on the site.
import React, { useCallback, useEffect, useLayoutEffect, useState } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/ContactFooter";
import WebsiteBrief from "@/components/site/WebsiteBrief";
import type { Concept } from "@/lib/showcase/catalog";
import { CURRENCIES, FALLBACK_RATES, isCurrency, priceText, type Currency, type Rates } from "@/lib/currency";
import { isLang, pick, type L10n, type Lang } from "@/lib/site";
import Doors from "./Doors";
import Purpose from "./Purpose";
import Start from "./Start";
import { TYPE_OF, type BriefStart } from "./sites";

const SKIP: L10n = { en: "Skip to content", fr: "Aller au contenu", ar: "انتقل إلى المحتوى" };
const CTA: L10n = { en: "Start my website", fr: "Démarrer mon site", ar: "ابدأ موقعي" };
const FROM: L10n = { en: "From {a}", fr: "Dès {a}", ar: "ابتداءً من {a}" };
const APPROX: L10n = { en: "approx.", fr: "env.", ar: "تقريباً" };

export default function WebsitesApp() {
  const [dark, setDark] = useState(true);
  const [lang, setLangState] = useState<Lang>("en");
  const [currency, setCurrency] = useState<Currency>("AED");
  const [rates, setRates] = useState<Rates>(FALLBACK_RATES);
  const [brief, setBrief] = useState<BriefStart | null>(null);
  const [visited, setVisited] = useState("");
  const [inHall, setInHall] = useState(true);

  useLayoutEffect(() => {
    // Browser-only preferences, read after hydration so the server and client render the same first.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.dataset.theme !== "light");
    const fromLink = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromLink)) setLangState(fromLink);
    try {
      if (isLang(fromLink)) localStorage.setItem("z-lang", fromLink);
      else { const saved = localStorage.getItem("z-lang"); if (isLang(saved)) setLangState(saved); }
      const cur = localStorage.getItem("z-currency");
      if (isCurrency(cur)) setCurrency(cur);
    } catch { /* storage blocked: keep defaults */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Live exchange rates for display only, and only when the visitor reads prices in another currency.
  useEffect(() => {
    if (currency === "AED") return;
    let cancelled = false;
    fetch("https://open.er-api.com/v6/latest/AED")
      .then((r) => r.json())
      .then((d) => {
        if (cancelled || d?.result !== "success" || !d.rates) return;
        const next: Rates = { ...FALLBACK_RATES };
        CURRENCIES.forEach((c) => { if (typeof d.rates[c.code] === "number") next[c.code] = d.rates[c.code]; });
        setRates(next);
      })
      .catch(() => { /* keep fallback rates */ });
    return () => { cancelled = true; };
  }, [currency]);

  // The WhatsApp button stands clear of the doors while the hall is on screen.
  useEffect(() => {
    const hall = document.getElementById("hall");
    if (!hall) return;
    const io = new IntersectionObserver(([e]) => setInHall(e.intersectionRatio > 0.4), { threshold: [0, 0.4, 0.8] });
    io.observe(hall);
    return () => io.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    setDark((d) => {
      const next = !d;
      document.documentElement.dataset.theme = next ? "dark" : "light";
      try { localStorage.setItem("z-theme", next ? "dark" : "light"); } catch { /* ignore */ }
      return next;
    });
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("z-lang", l); } catch { /* ignore */ }
  }, []);
  const closeBrief = useCallback(() => setBrief(null), []);

  const amount = priceText(1000, currency, rates, pick(APPROX, lang));
  const build = (c: Concept) => setBrief({ type: TYPE_OF[c.category], inspired: { name: c.name, slug: c.slug } });
  const enter = (c: Concept) => setVisited(c.slug);

  return (
    <div className="zs lp" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} data-hall={inHall ? "" : undefined}>
      <a href="#main" className="z-skip">{pick(SKIP, lang)}</a>
      <SiteHeader lang={lang} setLang={setLang} dark={dark} toggleTheme={toggleTheme} onHome={false} current="#websites" cta={{ href: "#start", label: pick(CTA, lang) }} />
      <main id="main" tabIndex={-1}>
        <Doors lang={lang} price={pick(FROM, lang).replace("{a}", amount)} onBuild={build} onEnter={enter} />
        <Purpose lang={lang} onBuild={build} onEnter={enter} />
        <Start lang={lang} price={amount} visited={visited} onStart={setBrief} />
      </main>
      <SiteFooter lang={lang} onHome={false} />
      <WebsiteBrief
        key={brief ? JSON.stringify(brief) : "closed"}
        open={brief !== null}
        preset={brief?.type}
        style={brief?.style}
        languages={brief?.languages}
        inspired={brief?.inspired}
        onClose={closeBrief}
        lang={lang}
        currency={currency}
        rates={rates}
      />
    </div>
  );
}
