"use client";
// components/site/parts.tsx — the pieces that pages are built from: the page opening with its specification card,
// package cards, the comparison table, single services, the steps after payment and the questions.
// What they say comes from lib/packages.ts and lib/offer; what a page adds is passed in.

import React, { useId, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Minus, Plus } from "lucide-react";
import { CURRENCIES, convertAed, currencySymbol, formatAmount, type Currency } from "@/lib/currency";
import { TIERS, aedToUsd, type TierKey } from "@/lib/checkout/catalog";
import { L, type L10n } from "@/lib/offer/l10n";
import type { Faq } from "@/lib/offer/faq";
import { INFO, SERVICE_GROUPS, servicePrice, type ServiceId } from "@/lib/offer/services";
import { COMPARE, PACKAGES, packagePrice, type Cell } from "@/lib/packages";
import { useSite } from "./SiteShell";
import { useMedia } from "./useMedia";

export const P = {
  from: L("From {a}", "Dès {a}", "ابتداءً من {a}"),
  approx: L("approx.", "env.", "تقريباً"),
  buy: L("Buy this package", "Acheter cette formule", "اشترِ هذه الباقة"),
  buyOne: L("Buy", "Acheter", "شراء"),
  yes: L("Included", "Inclus", "مشمول"),
  no: L("Not included", "Non inclus", "غير مشمول"),
  showIn: L("Show prices in", "Afficher les prix en", "عرض الأسعار بـ"),
  compare: L("Compare every inclusion", "Comparer tout ce qui est inclus", "قارن كل ما هو مشمول"),
  what: L("What you get", "Ce que vous recevez", "ما تحصل عليه"),
  first: L("First package", "Première formule", "الباقة الأولى"),
  second: L("Second package", "Deuxième formule", "الباقة الثانية"),
  details: L("What you receive", "Ce que vous recevez", "ما الذي تستلمه"),
  add: L("Add", "Ajouter", "أضف"),
  added: L("Added", "Ajouté", "أُضيفت"),
  learn: L("Read more", "En savoir plus", "اقرأ المزيد"),
};

/** A price set large: the exact AED amount, the exact US dollar charge, or an approximation in another currency. */
export function Price({ aed, className }: { aed: number; className?: string }) {
  const { currency, rates, t } = useSite();
  const [cur, amt] = currency === "AED" ? ["AED", formatAmount(aed)] : currency === "USD" ? ["US$", aedToUsd(aed)] : [`${t(P.approx)} ${currencySymbol(currency)}`, formatAmount(convertAed(aed, currency, rates))];
  return <span className={`pp${className ? ` ${className}` : ""}`} dir="ltr"><span className="pp-c">{cur}</span> <span className="pp-a z-serif">{amt}</span></span>;
}

export function CurrencySelect() {
  const { currency, setCurrency, t } = useSite();
  return (
    <label className="cur">
      <span className="z-small">{t(P.showIn)}</span>
      <select value={currency} onChange={e => setCurrency(e.target.value as Currency)}>
        {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
      </select>
    </label>
  );
}

// ── Page opening ─────────────────────────────────────────────────────────────

export function PageHead({ title, lede, children, aside }: { title: string; lede: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <header className="ph" data-aside={aside ? "" : undefined}>
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      <div className="z-wrap z-wrap-wide ph-grid">
        <div className="ph-text">
          <h1 className="z-h1 ph-h">{title}</h1>
          <p className="z-lede ph-lede">{lede}</p>
          {children && <div className="ph-more">{children}</div>}
        </div>
        {aside}
      </div>
    </header>
  );
}

/** The title block of a service, like the one in the corner of a drawing: what it costs and the terms it comes with. */
export function Spec({ name, price, rows, children }: { name: string; price?: React.ReactNode; rows: [string, React.ReactNode][]; children?: React.ReactNode }) {
  return (
    <aside className="sp" aria-label={name}>
      <div className="sp-top"><p className="sp-name">{name}</p>{price && <p className="sp-price">{price}</p>}</div>
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {children && <div className="sp-act">{children}</div>}
    </aside>
  );
}

export function Section({ id, title, intro, children, tone, className, side }: {
  id: string; title: string; intro?: string; children: React.ReactNode; tone?: "paper"; className?: string;
  /** A small control beside the title. */
  side?: React.ReactNode;
}) {
  const body = (
    <section id={id} className={`z-section sc${className ? ` ${className}` : ""}`} aria-labelledby={`${id}-h`}>
      <div className="z-wrap z-wrap-wide">
        <div className="sc-head">
          <div>
            <h2 id={`${id}-h`} className="z-h2">{title}</h2>
            {intro && <p className="z-lede sc-intro">{intro}</p>}
          </div>
          {side}
        </div>
        {children}
      </div>
    </section>
  );
  return tone === "paper" ? <div className="zs-paper">{body}</div> : body;
}

// ── Packages ─────────────────────────────────────────────────────────────────

function Value({ v }: { v: Cell }) {
  const { t } = useSite();
  if (v === true) return <><Check size={18} strokeWidth={2} aria-hidden="true" className="cp-y" /><span className="z-sr">{t(P.yes)}</span></>;
  if (v === false) return <><Minus size={18} aria-hidden="true" className="cp-n" /><span className="z-sr">{t(P.no)}</span></>;
  return <>{t(v)}</>;
}

/** Every inclusion side by side. On a phone, the two packages chosen above the table. */
export function CompareTable() {
  const { t, buy } = useSite();
  const uid = useId();
  const phone = useMedia("(max-width: 859px)"); // two packages at a time, so a group's heading spans three columns
  const [pair, setPair] = useState<[number, number]>([0, 1]);
  const off = (i: number) => (pair.includes(i) ? undefined : "");
  const pick = (which: 0 | 1, i: number) => setPair(p => {
    const next: [number, number] = [...p];
    if (next[1 - which] === i) next[1 - which] = p[which];
    next[which] = i;
    return next;
  });
  return (
    <div className="cp">
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      <div className="cp-pick">
        {([0, 1] as const).map(w => (
          <label key={w}><span className="z-sr">{t(w ? P.second : P.first)}</span>
            <select value={pair[w]} onChange={e => pick(w, Number(e.target.value))}>
              {PACKAGES.map((p, i) => <option key={p.key} value={i}>{t(p.name)}</option>)}
            </select>
          </label>
        ))}
      </div>
      <table>
        <caption className="z-sr">{t(P.compare)}</caption>
        <thead>
          <tr>
            <th scope="col"><span className="z-sr">{t(P.what)}</span></th>
            {PACKAGES.map((p, i) => (
              <th key={p.key} scope="col" data-off={off(i)} id={`${uid}-${p.key}`}>
                <span className="cp-h z-serif">{t(p.name)}</span>
                <Price aed={packagePrice(p.key)} className="cp-p" />
              </th>
            ))}
          </tr>
        </thead>
        {COMPARE.map(g => (
          <tbody key={g.id}>
            <tr className="cp-g"><th scope="rowgroup" colSpan={phone ? 3 : 5}>{t(g.name)}</th></tr>
            {g.rows.map(r => (
              <tr key={r.id}>
                <th scope="row">{t(r.label)}{r.note && <small>{t(r.note)}</small>}</th>
                {r.cells.map((c, i) => <td key={i} data-off={off(i)}><Value v={c} /></td>)}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot>
          <tr>
            <td />
            {PACKAGES.map((p, i) => (
              <td key={p.key} data-off={off(i)}>
                <button type="button" className={`z-btn z-btn-small ${p.recommended ? "z-btn-primary" : "z-btn-quiet"}`} aria-label={`${t(P.buyOne)}: ${t(p.name)}`} onClick={() => buy({ tier: p.key })}>{t(P.buyOne)}</button>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/** "What do you need help with?": the answers lead to the smallest package that covers all of them. */
const NEEDS: { id: string; name: L10n; tier: TierKey; alone?: ServiceId }[] = [
  { id: "cv", name: L("My CV", "Mon CV", "سيرتي الذاتية"), tier: "foundation" },
  { id: "linkedin", name: L("My LinkedIn", "Mon LinkedIn", "ملفي على لينكدإن"), tier: "growth", alone: "linkedin" },
  { id: "practice", name: L("Interview practice", "M'entraîner aux entretiens", "التدرّب على المقابلات"), tier: "growth", alone: "coach-30" },
  { id: "applying", name: L("Applying to some jobs", "Postuler à quelques offres", "التقديم إلى بعض الوظائف"), tier: "growth", alone: "pro-30" },
  { id: "search", name: L("A complete job search", "Une recherche complète", "بحث كامل عن عمل"), tier: "executive" },
  { id: "session", name: L("One-to-one coaching", "Un coaching individuel", "تدريب فردي"), tier: "executive" },
  { id: "brand", name: L("My personal brand", "Mon image professionnelle", "علامتي الشخصية"), tier: "executive", alone: "linkedin-full" },
  { id: "site", name: L("A website about me", "Un site à mon nom", "موقع عنّي"), tier: "apex", alone: "branding" },
  { id: "consultant", name: L("A consultant beside me", "Un consultant à mes côtés", "مستشار إلى جانبي"), tier: "apex" },
];
const ORDER: TierKey[] = ["foundation", "growth", "executive", "apex"];
const F = {
  hint: L("Choose everything that applies.", "Choisissez tout ce qui s'applique.", "اختر كل ما ينطبق عليك."),
  covers: L("{name} covers that.", "{name} couvre ce besoin.", "باقة {name} تغطي ذلك."),
  coversAll: L("{name} is the smallest package that covers all of that.", "{name} est la plus petite formule qui couvre tout cela.", "باقة {name} هي أصغر باقة تغطي كل ذلك."),
  alone: L("Only this? {name} on its own costs {price}.", "Seulement cela ? {name} seul coûte {price}.", "هذا فقط؟ {name} وحدها بسعر {price}."),
  see: L("See this service", "Voir ce service", "اطّلع على هذه الخدمة"),
};

export function FindPackage() {
  const { t, buy, price } = useSite();
  const [on, setOn] = useState<string[]>([]);
  const chosen = NEEDS.filter(n => on.includes(n.id));
  const tier = chosen.length ? ORDER[Math.max(...chosen.map(n => ORDER.indexOf(n.tier)))] : null;
  const pkg = tier ? PACKAGES.find(p => p.key === tier)! : null;
  const alone = chosen.length === 1 ? chosen[0].alone : undefined;
  return (
    <div className="fp">
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      <div className="fp-chips" role="group" aria-label={t(F.hint)}>
        {NEEDS.map(n => (
          <button key={n.id} type="button" className="z-chip fp-chip" aria-pressed={on.includes(n.id)} onClick={() => setOn(s => (s.includes(n.id) ? s.filter(x => x !== n.id) : [...s, n.id]))}>{t(n.name)}</button>
        ))}
      </div>
      <div className="fp-out" aria-live="polite" data-on={pkg ? "" : undefined}>
        {pkg ? (
          <>
            <div>
              <p className="fp-line z-serif">{t(chosen.length > 1 ? F.coversAll : F.covers, { name: t(pkg.name) })}</p>
              <p className="z-body">{t(pkg.line)}</p>
              {alone && <p className="z-small fp-alone">{t(F.alone, { name: t(INFO[alone].name), price: price(servicePrice(alone)) })} <a className="z-link" href={INFO[alone].page}>{t(F.see)}</a></p>}
            </div>
            <div className="fp-act"><Price aed={packagePrice(pkg.key)} /><button type="button" className="z-btn z-btn-primary" onClick={() => buy({ tier: pkg.key })}>{t(P.buy)}</button></div>
          </>
        ) : <p className="z-small">{t(F.hint)}</p>}
      </div>
    </div>
  );
}

// ── Single services ──────────────────────────────────────────────────────────

const S = {
  bar: L("{n} chosen", "{n} choisis", "تم اختيار {n}"),
  one: L("1 service chosen", "1 service choisi", "تم اختيار خدمة واحدة"),
  many: L("{n} services chosen", "{n} services choisis", "تم اختيار {n} خدمات"),
  review: L("Review and pay", "Vérifier et payer", "مراجعة ودفع"),
};

export function ServiceShop() {
  const { t, buy } = useSite();
  const [chosen, setChosen] = useState<ServiceId[]>([]);
  const toggle = (id: ServiceId) => setChosen(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]));
  return (
    <div className="ss">
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      {SERVICE_GROUPS.map(g => (
        <section key={g.id} className="ss-group" aria-labelledby={`ss-${g.id}`}>
          <h3 id={`ss-${g.id}`} className="ss-gh">{t(g.name)}</h3>
          <ul>
            {g.ids.map(id => {
              const s = INFO[id], is = chosen.includes(id);
              return (
                <li key={id} id={`service-${id}`} data-on={is || undefined}>
                  <details className="z-details ss-item">
                    <summary><span className="ss-name">{t(s.name)}<ChevronDown size={15} aria-hidden="true" /></span><span className="ss-short">{t(s.short)}</span></summary>
                    <div className="ss-more">
                      <ul>{s.get.map(x => <li key={x.en}><Check size={15} strokeWidth={2} aria-hidden="true" />{t(x)}</li>)}</ul>
                      {s.not && <p>{t(s.not)}</p>}
                      <a className="z-link" href={s.page} aria-label={`${t(P.learn)}: ${t(s.name)}`}>{t(P.learn)}</a>
                    </div>
                  </details>
                  <Price aed={servicePrice(id)} className="ss-price" />
                  <button type="button" className="ss-add" aria-pressed={is} aria-label={`${t(is ? P.added : P.add)}: ${t(s.name)}`} onClick={() => toggle(id)}>
                    {is ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}{t(is ? P.added : P.add)}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <div className="ss-bar" data-on={chosen.length ? "" : undefined} aria-live="polite">
        {chosen.length > 0 && (
          <><span>{chosen.length === 1 ? t(S.one) : t(S.many, { n: chosen.length })}</span><button type="button" className="z-btn z-btn-primary z-btn-small" onClick={() => buy({ items: chosen })}>{t(S.review)}</button></>
        )}
      </div>
    </div>
  );
}

// ── After payment, and questions ─────────────────────────────────────────────

const N = {
  a: [L("Pay once", "Payez en une fois", "ادفع مرة واحدة"), L("By card, Apple Pay, Google Pay or PayPal. You get an order reference as soon as the payment is confirmed.", "Par carte, Apple Pay, Google Pay ou PayPal. Vous recevez une référence dès que le paiement est confirmé.", "بالبطاقة أو Apple Pay أو Google Pay أو PayPal. تحصل على رقم طلبك فور تأكيد الدفع.")],
  b: [L("Send your brief", "Envoyez votre brief", "أرسل معلوماتك"), L("Upload your current CV and name the roles and countries you want. It takes about five minutes.", "Déposez votre CV actuel et indiquez les postes et pays visés. Comptez environ cinq minutes.", "ارفع سيرتك الحالية وحدّد الوظائف والدول التي تريدها. يستغرق ذلك نحو خمس دقائق.")],
  c: [L("Read your first draft", "Lisez votre première version", "اقرأ المسودة الأولى"), L("It arrives within 48 hours of your complete brief. Sessions and LinkedIn work follow on dates we agree.", "Elle arrive sous 48 heures après votre brief complet. Les séances et LinkedIn suivent à des dates convenues.", "تصلك خلال 48 ساعة من اكتمال معلوماتك. وتأتي الجلسات ولينكدإن في مواعيد نتفق عليها.")],
  d: [L("Ask for changes", "Demandez des changements", "اطلب التعديلات"), L("As many as you need for 30 days, within your brief. If it isn't for you, ask for a full refund within 7 days of purchase.", "Autant que nécessaire pendant 30 jours, dans le cadre du brief. Si cela ne vous convient pas, remboursement intégral sous 7 jours après l'achat.", "بقدر ما تحتاج لمدة 30 يوماً ضمن معلوماتك. وإن لم يناسبك العمل فاطلب استرداداً كاملاً خلال 7 أيام من الشراء.")],
} satisfies Record<string, [L10n, L10n]>;

export function Steps() {
  const { t } = useSite();
  return (
    <ol className="st">
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      {Object.values(N).map(([a, b]) => <li key={a.en}><h3 className="z-h3">{t(a)}</h3><p className="z-body">{t(b)}</p></li>)}
    </ol>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  const { t } = useSite();
  return (
    <div className="fq">
      <style href="zenith-parts" precedence="medium">{CSS}</style>
      {items.map(f => (
        <details key={f.id} id={f.id} className="z-details">
          <summary><span>{t(f.q)}</span><ChevronDown size={18} aria-hidden="true" /></summary>
          <div className="fq-a"><p>{t(f.a)}</p>{f.link && <p><a className="z-link" href={f.link.href}>{t(f.link.name)}</a></p>}</div>
        </details>
      ))}
    </div>
  );
}

/** A row that leads somewhere: a name, one line, a price or a word, and the whole row is the link. */
export function RowLink({ href, name, line, value }: { href: string; name: string; line: string; value?: React.ReactNode }) {
  return (
    <li className="rl"><Link href={href}><span className="rl-name z-serif">{name}</span><span className="rl-line">{line}</span>{value && <span className="rl-v">{value}</span>}</Link></li>
  );
}
export function Rows({ children }: { children: React.ReactNode }) {
  return <ul className="rls"><style href="zenith-parts" precedence="medium">{CSS}</style>{children}</ul>;
}

/** The lowest package price that holds a service, for "also in" lines. */
export const inPackage = (key: TierKey) => ({ pkg: PACKAGES.find(p => p.key === key)!, price: TIERS[key].price });

const CSS = `
.pp{white-space:nowrap}
.pp-c{font-size:.5em;font-weight:500;color:var(--z-fg-2)}
.pp-a{letter-spacing:-.01em}
.cur{display:flex;align-items:center;gap:10px}
.cur select,.cp-pick select{min-height:44px;padding:0 34px 0 14px;border-radius:999px;border:1px solid var(--z-rule-strong);background:var(--z-surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%23C8A96E' stroke-width='1.5' fill='none'/%3E%3C/svg%3E") no-repeat right 12px center;color:var(--z-fg);font:inherit;font-size:14px;appearance:none;cursor:pointer}
[dir="rtl"] .cur select,[dir="rtl"] .cp-pick select{padding:0 14px 0 34px;background-position:left 12px center}

.ph{padding:clamp(48px,6.4vw,88px) 0 clamp(44px,5.6vw,76px)}
.ph-grid{display:grid;gap:clamp(32px,5vw,72px);align-items:end}
.ph-h{font-size:clamp(40px,5.6vw,72px);max-width:15ch;text-wrap:balance}
[dir="rtl"] .ph-h{max-width:18ch}
.ph-lede{margin-top:22px;text-wrap:pretty}
.ph-more{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin-top:28px}
@media (min-width:900px){.ph[data-aside] .ph-grid{grid-template-columns:minmax(0,1fr) 372px}.ph-grid:has(>.sp){align-items:start}}

.sp{border:1px solid var(--z-rule-strong);background:var(--z-surface);border-radius:4px}
.sp-top{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:18px 20px 14px}
.sp-name{font-size:16px;font-weight:600;line-height:1.35}
.sp-price{font-size:32px;line-height:1.1}
.sp dl{border-top:1px solid var(--z-rule-strong)}
.sp dl>div{display:grid;grid-template-columns:140px 1fr;border-bottom:1px solid var(--z-rule)}
.sp dt,.sp dd{padding:11px 20px;font-size:14.5px;line-height:1.5}
.sp dt{color:var(--z-fg-2);padding-inline-end:10px}
.sp dd{border-inline-start:1px solid var(--z-rule);padding-inline-start:14px}
.sp-act{display:grid;gap:10px;padding:18px 20px 20px}
.sp-act .z-small{text-align:center}

.sc-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px 32px;flex-wrap:wrap;margin-bottom:clamp(28px,3.6vw,46px)}
.sc-intro{margin-top:14px}
.sc.z-section{padding-block:clamp(64px,8vw,112px)}

.cp table{width:100%;border-collapse:collapse;table-layout:fixed}
.cp th,.cp td{padding:13px 12px;text-align:start;vertical-align:top;font-size:14.5px;line-height:1.5;font-weight:400}
.cp thead th{position:sticky;top:68px;z-index:2;background:var(--z-bg);padding-block:16px 14px;border-bottom:1px solid var(--z-rule-strong)}
.cp thead th:first-child,.cp tbody th[scope="row"]{padding-inline-start:0}
.cp thead th:first-child{width:27%}
.cp-h{display:block;font-size:19px;line-height:1.25;font-weight:500}
.cp-p{display:block;margin-top:4px;font-size:21px}
.cp-p .pp-c{font-size:.62em}
.cp tbody tr{border-bottom:1px solid var(--z-rule)}
.cp tbody th small{display:block;margin-top:2px;font-size:13px;color:var(--z-fg-3)}
.cp tbody td{color:var(--z-fg-2)}
.cp .cp-g{border-bottom:1px solid var(--z-rule-strong)}
.cp .cp-g th{padding:30px 0 10px;font-size:15px;font-weight:600;color:var(--z-gold-text)}
.cp-y{color:var(--z-gold-text)}
.cp-n{color:var(--z-fg-3);opacity:.7}
.cp tfoot td{padding-top:20px;border:0}
.cp-pick{display:none}
@media (max-width:859px){
  .cp-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:8px}
  .cp-pick select{width:100%}
  .cp [data-off]{display:none}
  .cp thead th:first-child{width:38%}
  .cp th,.cp td{padding-inline:8px}
}

.fp{border:1px solid var(--z-rule-strong);border-radius:20px;background:var(--z-surface);padding:clamp(20px,2.6vw,32px)}
.fp-chips{display:flex;flex-wrap:wrap;gap:10px}
.fp-chip{min-height:46px;font-size:15px}
.fp-out{margin-top:20px;padding-top:18px;border-top:1px solid var(--z-rule);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:18px 32px;min-height:58px}
.fp-line{font-size:clamp(21px,2vw,27px);line-height:1.3;margin-bottom:4px}
[dir="rtl"] .fp-line{font-weight:700;font-size:clamp(20px,1.9vw,24px)}
.fp-alone{margin-top:8px}
.fp-act{display:flex;align-items:center;gap:20px;font-size:32px}
.fp-act .pp-c{font-size:.45em}

.ss-group{padding:22px 0 4px;border-top:1px solid var(--z-rule-strong)}
.ss-gh{font-size:15px;font-weight:600;color:var(--z-gold-text);margin-bottom:4px}
.ss-group>ul{list-style:none;margin:0;padding:0}
.ss-group>ul>li{display:grid;grid-template-columns:minmax(0,1fr) 118px 116px;gap:16px;align-items:start;padding:14px 0;border-top:1px solid var(--z-rule)}
.ss-group>ul>li:first-child{border-top:0}
.ss-item summary{display:grid;gap:2px;padding:4px 0}
.ss-name{display:inline-flex;align-items:center;gap:8px;font-size:17px;font-weight:500;line-height:1.4}
.ss-name svg{color:var(--z-fg-3);transition:transform .2s}
.ss-item[open] .ss-name svg{transform:rotate(180deg)}
.ss-short{font-size:14.5px;line-height:1.5;color:var(--z-fg-2)}
.ss-more{padding:10px 0 6px;font-size:14.5px;line-height:1.55;color:var(--z-fg-2);max-width:62ch}
.ss-more ul{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:6px}
.ss-more li{display:grid;grid-template-columns:15px 1fr;gap:10px}
.ss-more p{margin-bottom:8px}
.ss-price{justify-self:end;font-size:23px;line-height:44px}
.ss-price .pp-c{font-size:.6em}
.ss-add{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;border-radius:999px;border:1px solid var(--z-rule-strong);background:none;color:var(--z-fg);font:inherit;font-size:14.5px;font-weight:500;cursor:pointer}
.ss-add:hover{border-color:var(--z-gold)}
.ss-add[aria-pressed="true"]{background:var(--z-gold);border-color:var(--z-gold);color:var(--z-on-gold)}
.ss-bar{position:sticky;bottom:0;display:none}
.ss-bar[data-on]{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:16px;padding:12px 14px 12px 20px;padding-inline-end:84px;border:1px solid color-mix(in srgb,var(--z-gold) 55%,transparent);border-radius:16px 16px 0 0;background:var(--z-surface-2);font-size:15px;box-shadow:0 -18px 40px -26px rgba(0,0,0,.7)}
@media (max-width:640px){
  .ss-group>ul>li{grid-template-columns:minmax(0,1fr) auto;gap:4px 14px}
  .ss-item{grid-column:1/-1}
  .ss-price{justify-self:start}
  .ss-add{min-width:112px}
}

.st{list-style:none;margin:0;padding:0;counter-reset:st;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.st li{counter-increment:st;padding-top:16px;border-top:1px solid var(--z-rule-strong)}
.st li::before{content:counter(st);display:block;font-family:var(--font-serif),Georgia,serif;font-size:21px;color:var(--z-gold-text);margin-bottom:10px}
.st .z-body{margin-top:6px;font-size:15px;line-height:1.6}
@media (max-width:900px){.st{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.st{grid-template-columns:1fr;gap:22px}}

.fq{border-top:1px solid var(--z-rule-strong)}
.fq details{border-bottom:1px solid var(--z-rule);scroll-margin-top:96px}
.fq summary{display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:64px;padding:14px 0;font-size:17.5px;line-height:1.45;font-weight:500}
.fq summary svg{flex:none;color:var(--z-gold-text);transition:transform .2s}
.fq details[open] summary svg{transform:rotate(180deg)}
.fq-a{padding:0 0 22px;max-width:70ch;display:grid;gap:10px;font-size:16px;line-height:1.7;color:var(--z-fg-2)}

.rls{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.rl{border-bottom:1px solid var(--z-rule)}
.rl a{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,6fr) minmax(104px,auto);gap:8px 28px;align-items:baseline;padding:18px 0;text-decoration:none;color:var(--z-fg);transition:padding .25s cubic-bezier(.22,1,.36,1),color .2s}
.rl a:hover{color:var(--z-gold-text);padding-inline-start:10px}
.rl-name{font-size:23px;line-height:1.3;font-weight:500}
[dir="rtl"] .rl-name{font-size:21px;font-weight:700}
.rl-line{font-size:15.5px;line-height:1.55;color:var(--z-fg-2)}
.rl-v{font-size:19px;text-align:end;white-space:nowrap}
.rl-v .pp-c{font-size:.68em}
@media (max-width:760px){.rl a{grid-template-columns:minmax(0,1fr) auto}.rl-line{grid-column:1/-1;grid-row:2}}
@media (prefers-reduced-motion:reduce){.rl a,.fq summary svg,.ss-name svg{transition:none}}
`;
