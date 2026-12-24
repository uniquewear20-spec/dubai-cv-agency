"use client";
// components/site/Checkout.tsx — the one place a purchase starts. A page says what is being bought (a package or
// single services); this sheet shows the exact amount, the two ways to pay and what happens next. Prices come from
// lib/checkout/catalog.ts, and the server works the amount out again before PayPal is opened.

import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronRight, Loader2, X } from "lucide-react";
import { aedToUsd, quotePackage, type TierKey } from "@/lib/checkout/catalog";
import { startCheckout } from "@/lib/checkout/client";
import { NO_BRIEF } from "@/lib/offer/brief";
import { L } from "@/lib/offer/l10n";
import { PLANS, SERVICE_PLANS, nApps, nDays } from "@/lib/offer/plans";
import { INFO, type ServiceId } from "@/lib/offer/services";
import { betterPackage, packageByKey, packagePrice } from "@/lib/packages";
import { waLink } from "@/lib/site";
import { PayLogo } from "./payLogos";
import { useSite } from "./SiteShell";

export type Purchase = { tier: TierKey } | { items: ServiceId[] };

const T = {
  selection: L("Your selection", "Votre sélection", "اختيارك"),
  close: L("Close", "Fermer", "إغلاق"),
  saving: L("Together you save {p}%", "Ensemble, vous économisez {p} %", "توفّر معاً {p}%"),
  total: L("Total", "Total", "الإجمالي"),
  charged: L("Charged in US dollars: US${usd}. One payment, no subscription.", "Débité en dollars US : {usd} $. Un seul paiement, sans abonnement.", "يُخصم بالدولار الأمريكي: {usd} دولاراً. دفعة واحدة بلا اشتراك."),
  how: L("How would you like to pay?", "Comment souhaitez-vous payer ?", "كيف تود الدفع؟"),
  card: L("Card, Apple\u00a0Pay or Google\u00a0Pay", "Carte, Apple\u00a0Pay ou Google\u00a0Pay", "بطاقة أو Apple\u00a0Pay أو Google\u00a0Pay"),
  cardVia: L("On Gumroad. Apple Pay and Google Pay appear on devices that support them. Tax may be added where it applies.", "Sur Gumroad. Apple Pay et Google Pay apparaissent sur les appareils compatibles. La TVA peut s'ajouter selon votre pays.", "عبر Gumroad. يظهر Apple Pay وGoogle Pay على الأجهزة التي تدعمهما. وقد تُضاف ضريبة حيث تنطبق."),
  paypal: L("PayPal", "PayPal", "PayPal"),
  paypalVia: L("Your PayPal balance, or a card where PayPal offers it.", "Votre solde PayPal, ou une carte lorsque PayPal le propose.", "رصيدك في PayPal، أو بطاقة حيث يتيح PayPal ذلك."),
  opening: L("Opening PayPal…", "Ouverture de PayPal…", "جارٍ فتح PayPal…"),
  next: L("What happens next", "La suite", "ماذا يحدث بعد ذلك"),
  s1: L("Your payment is confirmed by the payment provider, and you get an order reference.", "Votre paiement est confirmé par le prestataire et vous recevez une référence de commande.", "يؤكد مزوّد الدفع عمليتك وتحصل على رقم طلبك."),
  s2: L("You send your brief: your current CV and the roles and countries you want.", "Vous envoyez votre brief : votre CV actuel, les postes et les pays visés.", "ترسل معلوماتك: سيرتك الحالية والوظائف والدول التي تستهدفها."),
  s3: L("Your first draft arrives within 48 hours of your complete brief.", "Votre première version arrive sous 48 heures après votre brief complet.", "تصلك المسودة الأولى خلال 48 ساعة من اكتمال معلوماتك."),
  s3one: L("We start as soon as your brief is complete, and agree any session with you.", "Nous commençons dès que votre brief est complet, et fixons toute séance avec vous.", "نبدأ فور اكتمال معلوماتك، ونتفق معك على موعد أي جلسة."),
  s2open: L("The confirmation page and your email open it for you. Your days start when you first use it.", "La page de confirmation et votre e-mail vous l'ouvrent. Vos jours commencent à la première utilisation.", "تفتحه لك صفحة التأكيد والبريد. وتبدأ أيامك عند أول استخدام."),
  s2ebook: L("We email you the PDF of the ebook.", "Nous vous envoyons le PDF de l'ebook par e-mail.", "نرسل إليك ملف الكتاب بالبريد."),
  refund: L("Full refund within 7 days of purchase.", "Remboursement intégral dans les 7 jours suivant l'achat.", "استرداد كامل خلال 7 أيام من الشراء."),
  refundLink: L("Refund policy", "Politique de remboursement", "سياسة الاسترداد"),
  better: L("{name} includes all of this for {price}.", "{name} comprend tout cela pour {price}.", "باقة {name} تشمل كل هذا مقابل {price}."),
  instead: L("Choose {name} instead", "Choisir plutôt {name}", "اختر {name} بدلاً من ذلك"),
  error: L("PayPal could not be opened. Try again, or message us and we'll send you a payment link.", "PayPal n'a pas pu s'ouvrir. Réessayez, ou écrivez-nous et nous vous enverrons un lien de paiement.", "تعذّر فتح PayPal. حاول مجدداً، أو راسلنا لنرسل إليك رابط دفع."),
  wa: L("Message us on WhatsApp", "Écrire sur WhatsApp", "راسلنا عبر واتساب"),
  checking: L("Checking that AI applications are available right now…", "Vérification de la disponibilité des candidatures IA…", "نتحقق من توفر الطلبات بالذكاء الاصطناعي الآن…"),
  paused: L("AI applications aren't available right now, so this isn't on sale until they are. The agent's free tools work as usual.", "Les candidatures IA ne sont pas disponibles pour le moment : ce service n'est donc pas en vente d'ici là. Les outils gratuits de l'agent fonctionnent normalement.", "الطلبات بالذكاء الاصطناعي غير متاحة حالياً، لذلك لا تُباع هذه الخدمة حتى تعود. وتعمل أدوات الوكيل المجانية كالمعتاد."),
  pausedPack: L("AI applications aren't available right now. Your days in the agent start only when you first open it, so you don't lose any while you wait.", "Les candidatures IA ne sont pas disponibles pour le moment. Vos jours ne commencent qu'à votre première ouverture de l'agent : vous n'en perdez aucun en attendant.", "الطلبات بالذكاء الاصطناعي غير متاحة حالياً. ولا تبدأ أيامك إلا حين تفتح الوكيل أول مرة، فلا تفقد شيئاً أثناء الانتظار."),
  agent: L("{a} over {d}, counted from the day you first open the agent.", "{a} sur {d}, à compter du jour où vous ouvrez l'agent.", "{a} خلال {d}، تُحسب من يوم فتحك للوكيل أول مرة."),
};

/** Whether AI applications are switched on here, asked only when someone is about to buy them. */
function useAgentOpen(ask: boolean): "unknown" | "checking" | "ok" | "down" {
  const [state, setState] = useState<"unknown" | "ok" | "down">("unknown");
  useEffect(() => {
    if (!ask || state !== "unknown") return;
    let gone = false;
    fetch("/api/agent/status/")
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!gone) setState(d?.ai ? "ok" : "down"); })
      .catch(() => { if (!gone) setState("down"); });
    return () => { gone = true; };
  }, [ask, state]);
  return ask && state === "unknown" ? "checking" : state;
}

export default function Checkout({ what, onClose }: { what: Purchase | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (what && !d.open) d.showModal();
    if (!what && d.open) d.close();
  }, [what]);
  return (
    <dialog ref={ref} className="ck" onClose={onClose} onClick={e => { if (e.target === ref.current) ref.current?.close(); }} aria-labelledby="ck-title">
      <style href="zenith-checkout" precedence="medium">{CSS}</style>
      {what && <Sheet key={JSON.stringify(what)} what={what} close={() => ref.current?.close()} />}
    </dialog>
  );
}

function Sheet({ what, close }: { what: Purchase; close: () => void }) {
  const { t, lang, price, currency, buy } = useSite();
  const uid = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const tier = "tier" in what ? what.tier : null;
  const items = "items" in what ? what.items : [];
  const pkg = tier ? packageByKey(tier) : null;
  const quote = quotePackage(items);
  const aed = tier ? packagePrice(tier) : quote.total;
  const better = tier ? null : betterPackage(items, quote.total);
  const plan = tier ? PLANS[tier] : items.includes("pro-30") ? SERVICE_PLANS["pro-30"] : null;
  const hasPro = plan !== null;
  const sending = useAgentOpen(hasPro);
  const blocked = !tier && hasPro && sending !== "ok";
  const noBrief = !tier && items.length > 0 && items.every(i => NO_BRIEF.includes(i));

  // Coming back from PayPal with the Back button restores this page as it was left.
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => { if (e.persisted) setBusy(false); };
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function paypal() {
    if (busy || blocked) return;
    setBusy(true);
    setError(false);
    try { await startCheckout(tier ? { tier } : { items }, lang); }
    catch { setError(true); setBusy(false); }
  }

  return (
    <div className="ck-in">
      <button type="button" className="ck-x" onClick={close} aria-label={t(T.close)}><X size={18} aria-hidden="true" /></button>
      <h2 id="ck-title" className="z-serif ck-h">{pkg ? t(pkg.name) : items.length === 1 ? t(INFO[items[0]].name) : t(T.selection)}</h2>
      {pkg && <p className="ck-line">{t(pkg.line)}</p>}
      {!pkg && items.length === 1 && <p className="ck-line">{t(INFO[items[0]].short)}</p>}
      {plan && <p className="ck-agent">{t(T.agent, { a: t(nApps(plan.applications)), d: t(nDays(plan.days)) })}</p>}
      {!pkg && items.length > 1 && (
        <ul className="ck-items">
          {quote.services.map(s => <li key={s.id}><span>{t(INFO[s.id as ServiceId].name)}</span><span dir="ltr">AED {s.price}</span></li>)}
          {quote.discount > 0 && <li className="ck-save"><span>{t(T.saving, { p: Math.round(quote.discount * 100) })}</span><span dir="ltr">− AED {quote.savings}</span></li>}
        </ul>
      )}
      <p className="ck-price"><span className="z-serif" dir="ltr">AED {aed.toLocaleString("en-US")}</span>{currency !== "AED" && currency !== "USD" && <span className="ck-alt" dir="ltr">{price(aed)}</span>}</p>
      <p className="z-micro">{t(T.charged, { usd: aedToUsd(aed) })}</p>

      {better && (
        <div className="ck-better">
          <p>{t(T.better, { name: t(better.name), price: `AED ${packagePrice(better.key)}` })}</p>
          <button type="button" className="z-link" onClick={() => buy({ tier: better.key })}>{t(T.instead, { name: t(better.name) })}</button>
        </div>
      )}
      {hasPro && sending === "checking" && !tier && <p className="ck-note" role="status">{t(T.checking)}</p>}
      {hasPro && sending === "down" && <p className="ck-note" role="status">{t(tier ? T.pausedPack : T.paused)}</p>}

      <h3 className="ck-sub" id={`${uid}-how`}>{t(T.how)}</h3>
      <div className="ck-ways" role="group" aria-labelledby={`${uid}-how`}>
        {pkg?.gumroadUrl && (
          <a className="ck-way" href={pkg.gumroadUrl} rel="noopener">
            <span className="ck-way-t"><b>{t(T.card)}</b><small>{t(T.cardVia)}</small></span>
            <span className="ck-marks" aria-hidden="true"><i><PayLogo id="apple-pay" height={14} /></i><i><PayLogo id="google-pay" height={14} /></i></span>
            <ChevronRight size={18} aria-hidden="true" className="ck-go" />
          </a>
        )}
        <button type="button" className="ck-way" onClick={paypal} disabled={busy || blocked} aria-busy={busy}>
          <span className="ck-way-t"><b>{t(T.paypal)}</b><small>{busy ? t(T.opening) : t(T.paypalVia)}</small></span>
          <span className="ck-marks" aria-hidden="true"><i><PayLogo id="paypal" height={15} /></i></span>
          {busy ? <Loader2 size={18} aria-hidden="true" className="animate-spin" /> : <ChevronRight size={18} aria-hidden="true" className="ck-go" />}
        </button>
      </div>
      {error && <p className="ck-err" role="alert">{t(T.error)} <a className="z-link" href={waLink("Hello Zenith Dubai CV. PayPal did not open for my order.")} target="_blank" rel="noopener noreferrer">{t(T.wa)}</a></p>}

      <h3 className="ck-sub">{t(T.next)}</h3>
      <ol className="ck-steps">
        <li>{t(T.s1)}</li>
        {noBrief ? (
          <>
            {(items.includes("pro-30") || items.includes("coach-30")) && <li>{t(T.s2open)}</li>}
            {items.includes("ebook") && <li>{t(T.s2ebook)}</li>}
          </>
        ) : <><li>{t(T.s2)}</li><li>{t(tier ? T.s3 : T.s3one)}</li></>}
      </ol>
      <p className="z-micro">{t(T.refund)} <a className="z-link" href="/refund/">{t(T.refundLink)}</a></p>
    </div>
  );
}

const CSS = `
.ck{width:min(520px,calc(100vw - 32px));max-height:min(860px,calc(100dvh - 32px));margin:auto;padding:0;border:1px solid var(--z-rule-strong);border-radius:22px;background:var(--z-surface);color:var(--z-fg);box-shadow:var(--z-shadow);overflow:auto;overscroll-behavior:contain}
.ck::backdrop{background:rgba(5,4,3,.72);backdrop-filter:blur(4px)}
.ck[open]{animation:ck-in .28s cubic-bezier(.22,1,.36,1)}
@keyframes ck-in{from{opacity:0;transform:translateY(14px)}}
.ck-in{position:relative;padding:28px 28px 24px}
.ck-x{position:absolute;top:18px;inset-inline-end:18px;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--z-rule-strong);background:none;color:var(--z-fg);cursor:pointer}
.ck-x:hover{border-color:var(--z-gold)}
.ck-h{font-size:29px;line-height:1.15;font-weight:500;padding-inline-end:52px}
[dir="rtl"] .ck-h{font-size:25px;font-weight:700;line-height:1.45}
.ck-line{margin-top:6px;font-size:15px;line-height:1.55;color:var(--z-fg-2)}
.ck-agent{margin-top:12px;padding-inline-start:12px;border-inline-start:2px solid var(--z-gold);font-size:14.5px;line-height:1.5;color:var(--z-fg)}
.ck-items{list-style:none;margin:16px 0 0;padding:0}
.ck-items li{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-top:1px solid var(--z-rule);font-size:15px}
.ck-items .ck-save{color:var(--z-gold-text)}
.ck-price{display:flex;align-items:baseline;gap:12px;margin-top:16px;font-size:34px;line-height:1.2}
.ck-alt{font-size:15px;color:var(--z-fg-2)}
.ck-better{margin-top:16px;padding:14px 16px;border-radius:14px;background:var(--z-gold-wash);border:1px solid color-mix(in srgb,var(--z-gold) 40%,transparent);font-size:15px;line-height:1.5}
.ck-better button{margin-top:4px;padding:4px 0;border:0;background:none;font:inherit;font-weight:500;cursor:pointer;text-align:start}
.ck-note{margin-top:16px;padding:12px 16px;border-radius:14px;border:1px solid var(--z-rule-strong);font-size:14.5px;line-height:1.5;color:var(--z-fg-2)}
.ck-sub{margin-top:24px;font-size:15px;font-weight:600}
.ck-ways{display:grid;gap:10px;margin-top:10px}
.ck-way{display:flex;align-items:center;gap:12px;width:100%;min-height:72px;padding:12px 14px 12px 16px;border:1px solid var(--z-rule-strong);border-radius:14px;background:var(--z-surface-2);color:var(--z-fg);font:inherit;text-align:start;text-decoration:none;cursor:pointer;transition:border-color .2s}
.ck-way:hover:not(:disabled){border-color:var(--z-gold)}
.ck-way:disabled{cursor:not-allowed;opacity:.5}
.ck-way[aria-busy="true"]{opacity:1}
.ck-way-t{flex:1;min-width:0;display:grid;gap:2px}
.ck-way-t b{font-size:16px;font-weight:600;line-height:1.35}
.ck-way-t small{font-size:13px;line-height:1.45;color:var(--z-fg-2)}
.ck-marks{display:flex;gap:5px}
.ck-marks i{display:grid;place-items:center;height:28px;padding:0 8px;border-radius:7px;background:#fff}
.ck-go{flex:none;color:var(--z-gold-text)}
[dir="rtl"] .ck-go{transform:scaleX(-1)}
.ck-steps{margin:10px 0 16px;padding-inline-start:20px;display:grid;gap:6px;font-size:14.5px;line-height:1.5;color:var(--z-fg-2);list-style:decimal}
.ck-steps li::marker{color:var(--z-gold-text);font-weight:600}
.ck-err{margin-top:12px;font-size:14.5px;line-height:1.5;color:var(--z-error)}
@media (max-width:560px){
  .ck{width:100vw;max-width:100vw;max-height:92dvh;margin:auto 0 0;border-radius:22px 22px 0 0;border-inline:0;border-bottom:0}
  .ck-in{padding:24px 20px calc(22px + env(safe-area-inset-bottom))}
  .ck-marks{display:none}
}
@media (prefers-reduced-motion:reduce){.ck[open]{animation:none}}
`;
