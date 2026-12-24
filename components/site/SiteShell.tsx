"use client";
// components/site/SiteShell.tsx — the frame of every page: language, theme and currency (remembered on this
// device), the header, the footer and the checkout. Pages read what they need with useSite().

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { CURRENCIES, FALLBACK_RATES, isCurrency, priceText, type Currency, type Rates } from "@/lib/currency";
import { say, type L10n, type Lang } from "@/lib/offer/l10n";
import { INFO, type ServiceId } from "@/lib/offer/services";
import { packageBySlug } from "@/lib/packages";
import { fontsFor } from "./arabicFonts";
import SiteFooter from "./ContactFooter";
import SiteHeader from "./SiteHeader";
import Checkout, { type Purchase } from "./Checkout";
import { useSitePrefs } from "./useSitePrefs";

export interface Site {
  lang: Lang;
  dark: boolean;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  rates: Rates;
  /** Text in the visitor's language, with {name} filled from `vars`. */
  t: (v: L10n, vars?: Record<string, string | number>) => string;
  /** An AED price in the visitor's currency, for running text. */
  price: (aed: number) => string;
  /** Opens the checkout for a package or for single services. */
  buy: (what: Purchase) => void;
}

const Ctx = createContext<Site | null>(null);
export function useSite(): Site {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite needs <SiteShell>");
  return v;
}

const SKIP: L10n = { en: "Skip to content", fr: "Aller au contenu", ar: "انتقل إلى المحتوى" };
const APPROX: L10n = { en: "approx.", fr: "env.", ar: "تقريباً" };

export default function SiteShell({ current, cta, className, children }: {
  /** This page's path, marked in the navigation. */
  current: string;
  /** The page's own main action in the header, instead of "Get started". */
  cta?: { href: string; label: L10n };
  className?: string;
  children: React.ReactNode;
}) {
  const { dark, lang, setLang, toggleTheme } = useSitePrefs();
  const [currency, setCurrencyState] = useState<Currency>("AED");
  const [rates, setRates] = useState<Rates>(FALLBACK_RATES);
  const [purchase, setPurchase] = useState<Purchase | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("z-currency");
      // Read after hydration, so the server and the browser draw the same page first.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (isCurrency(saved)) setCurrencyState(saved);
    } catch { /* storage blocked: AED */ }
  }, []);

  // A link such as /pricing/?buy=pro-30 (from the agent or an email) opens the checkout.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("buy");
    if (!id) return;
    const pkg = packageBySlug(id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (pkg) setPurchase({ tier: pkg.key }); else if (id in INFO) setPurchase({ items: [id as ServiceId] });
    window.history.replaceState(null, "", window.location.pathname + window.location.hash);
  }, []);

  // Today's exchange rates, for display only and only when they are needed. Checkout charges from the AED price list.
  useEffect(() => {
    if (currency === "AED") return;
    let gone = false;
    fetch("https://open.er-api.com/v6/latest/AED")
      .then(r => r.json())
      .then(d => {
        if (gone || d?.result !== "success" || !d.rates) return;
        const next: Rates = { ...FALLBACK_RATES };
        CURRENCIES.forEach(c => { if (typeof d.rates[c.code] === "number") next[c.code] = d.rates[c.code]; });
        setRates(next);
      })
      .catch(() => { /* keep the fallback rates */ });
    return () => { gone = true; };
  }, [currency]);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try { localStorage.setItem("z-currency", c); } catch { /* ignore */ }
  }, []);

  const site = useMemo<Site>(() => ({
    lang, dark, currency, setCurrency, rates,
    t: (v, vars) => say(v, lang, vars),
    price: aed => priceText(aed, currency, rates, say(APPROX, lang)),
    buy: setPurchase,
  }), [lang, dark, currency, setCurrency, rates]);

  return (
    <MotionConfig reducedMotion="user">
      <Ctx.Provider value={site}>
        <div className={`zs${className ? ` ${className}` : ""}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} style={fontsFor(lang)}>
          <a href="#main" className="z-skip">{say(SKIP, lang)}</a>
          <SiteHeader lang={lang} setLang={setLang} dark={dark} toggleTheme={toggleTheme} current={current} cta={cta && { href: cta.href, label: say(cta.label, lang) }} />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter lang={lang} />
          <Checkout what={purchase} onClose={() => setPurchase(null)} />
        </div>
      </Ctx.Provider>
    </MotionConfig>
  );
}
