// components/site/ContactFooter.tsx — the footer of every page (links from lib/offer/nav.ts) and the brand signature.
import React from "react";
import { COMPANY, LEGAL, MORE, NAV, type NavLink } from "@/lib/offer/nav";
import { CONTACT_EMAIL, SOCIAL_LINKS, pick, waLink, type L10n, type Lang } from "@/lib/site";
import { SOCIAL_ICONS } from "./socialIcons";

const T: Record<string, L10n> = {
  tagline: {
    en: "We position professionals, build their digital presence and develop websites for businesses. In English, French and Arabic.",
    fr: "Nous positionnons les professionnels, construisons leur présence numérique et développons des sites pour les entreprises. En français, en anglais et en arabe.",
    ar: "نضع المهنيين في موقعهم الصحيح، ونبني حضورهم الرقمي، ونطوّر مواقع للشركات. بالعربية والإنجليزية والفرنسية.",
  },
  tools: { en: "Websites and tools", fr: "Sites et outils", ar: "المواقع والأدوات" },
  company: { en: "Zenith Dubai", fr: "Zenith Dubai", ar: "Zenith Dubai" },
  help: { en: "Help", fr: "Aide", ar: "المساعدة" },
  legal: { en: "Policies", fr: "Informations légales", ar: "السياسات" },
  follow: { en: "Follow", fr: "Suivre", ar: "تابعنا" },
  signature: { en: "Zenith Dubai, wherever you follow", fr: "Zenith Dubai, là où vous suivez", ar: "زينيث دبي حيث تتابع" },
  on: { en: "Zenith Dubai on", fr: "Zenith Dubai sur", ar: "زينيث دبي على" },
  newTab: { en: "(opens in a new tab)", fr: "(nouvel onglet)", ar: "(في علامة تبويب جديدة)" },
};
const t = (k: string, l: Lang) => pick(T[k], l);
const group = (id: string) => NAV.find(g => g.id === id)!;

/**
 * The brand signature: the accounts Zenith Dubai runs, set on a shallow arc under the closing
 * call to action. Each mark is the platform's own, in one colour; each links to the account
 * listed in lib/site.ts (SOCIAL_LINKS) and nowhere else.
 */
export function Signature({ lang }: { lang: Lang }) {
  const n = SOCIAL_LINKS.length;
  return (
    <nav className="sg" aria-label={t("follow", lang)}>
      <p className="sg-line z-serif">{t("signature", lang)}</p>
      <ul className="sg-arc">
        {SOCIAL_LINKS.map((s, i) => {
          const k = (i - (n - 1) / 2) / ((n - 1) / 2); // −1 … 1 across the arc
          return (
            <li key={s.id} style={{ "--lift": `${Math.round((1 - k * k) * 14)}px` } as React.CSSProperties}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="sg-link" aria-label={`${t("on", lang)} ${s.name} ${t("newTab", lang)}`}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS[s.id]} fill="currentColor" /></svg>
                <span className="sg-name" aria-hidden="true">{s.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Links({ title, links, lang, id }: { title: string; links: NavLink[]; lang: Lang; id: string }) {
  return (
    <nav aria-labelledby={`ft-${id}`}>
      <h2 className="ft-h" id={`ft-${id}`}>{title}</h2>
      {links.map(l => <a key={l.href} href={l.href}>{pick(l.name, lang)}</a>)}
    </nav>
  );
}

export default function SiteFooter({ lang }: { lang: Lang }) {
  const career = group("career"), ai = group("ai"), pricing = group("pricing"), about = group("about");
  return (
    <>
      <style href="zenith-footer" precedence="medium">{CSS}</style>
      <footer className="ft">
        <div className="z-wrap z-wrap-wide ft-grid">
          <div className="ft-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="Zenith Dubai CV" width={110} height={62} />
            <p className="z-small" style={{ marginTop: 14, maxWidth: "36ch" }}>{t("tagline", lang)}</p>
            <div className="ft-social" role="group" aria-label={t("follow", lang)}>
              {SOCIAL_LINKS.map(s => (
                <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${t("on", lang)} ${s.name} ${t("newTab", lang)}`}>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS[s.id]} fill="currentColor" /></svg>
                </a>
              ))}
            </div>
          </div>
          <Links id="career" title={pick(career.name, lang)} lang={lang} links={[...career.links!, MORE[0], { href: pricing.href!, name: pricing.name }]} />
          <Links id="tools" title={t("tools", lang)} lang={lang} links={[...group("websites").links!, ...ai.links!, { href: ai.href!, name: ai.all! }]} />
          <Links id="company" title={t("company", lang)} lang={lang} links={[{ href: about.href!, name: about.name }, ...COMPANY]} />
          <div>
            <h2 className="ft-h">{t("help", lang)}</h2>
            {MORE.slice(1).map(l => <a key={l.href} href={l.href}>{pick(l.name, lang)}</a>)}
            <a href={waLink("Hello Zenith Dubai CV.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
          </div>
        </div>
        <div className="z-wrap z-wrap-wide">
          <nav className="ft-base" aria-label={t("legal", lang)}>
            <p className="z-micro" suppressHydrationWarning>© {new Date().getFullYear()} Zenith Dubai CV</p>
            {LEGAL.map(l => <a key={l.href} href={l.href}>{pick(l.name, lang)}</a>)}
          </nav>
        </div>
      </footer>

      <aside aria-label="WhatsApp"><a className="ft-wa" href={waLink("Hello Zenith Dubai CV.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M12 22a10 10 0 0 0 8.66-15 10 10 0 0 0-16.9 10.6L3 22l4.56-.7A10 10 0 0 0 12 22Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9.35 8.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.1.8 2.6.7 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.3-.1-.2-.2-.3-.5-.4l-1.9-.9c-.2-.1-.4-.1-.6.1-.2.2-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.5l-.8-2Z" fill="white" /></svg>
      </a></aside>
    </>
  );
}

const CSS = `
.ft{border-top:1px solid var(--z-rule);padding:56px 0 28px}
.ft-grid{display:grid;grid-template-columns:1.5fr 1.2fr 1.1fr 1fr 1.15fr;gap:32px}
@media (max-width:1000px){.ft-grid{grid-template-columns:repeat(3,1fr)}.ft-brand{grid-column:1/-1}}
@media (max-width:640px){.ft-grid{grid-template-columns:1fr 1fr;gap:28px 20px}}
.ft-brand img{width:110px;height:auto;border-radius:6px}
html[data-theme="light"] .ft-brand img{filter:brightness(0) saturate(0)}
.ft nav,.ft-grid>div{display:flex;flex-direction:column;gap:3px}
.ft-h{font-size:14px;font-weight:600;color:var(--z-fg);margin-bottom:4px}
.ft a{font-size:14px;line-height:1.5;padding:4px 0;color:var(--z-fg-2);text-decoration:none;width:fit-content}
.ft-social{display:flex;gap:6px;margin-top:16px}
.ft .ft-social a{display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid var(--z-rule);border-radius:50%}
.ft .ft-social a:hover{border-color:var(--z-gold)}
.ft a:hover{color:var(--z-gold-text);text-decoration:underline;text-underline-offset:3px}
.ft .ft-base{display:flex;flex-flow:row wrap;gap:6px 24px;align-items:center;margin-top:40px;padding-top:18px;border-top:1px solid var(--z-rule)}
.ft-base p{margin-inline-end:auto}
.ft .ft-base a{font-size:13px}
.ft-wa{position:fixed;bottom:20px;inset-inline-end:20px;z-index:40;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#1f9d55;box-shadow:0 10px 26px -8px rgba(0,0,0,.5)}
.ft-wa:hover{background:#1a8a4a}
`;
