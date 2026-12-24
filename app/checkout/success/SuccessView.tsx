"use client";
// app/checkout/success/SuccessView.tsx — what the customer sees after PayPal.
import AiNotice from "@/components/site/AiNotice";
import Link from "next/link";
import { INFO, type ServiceId } from "@/lib/offer/services";
import { fontsFor } from "@/components/site/arabicFonts";
import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Clock, XCircle } from "lucide-react";
import type { TierKey } from "@/lib/checkout/catalog";
import { packageByKey } from "@/lib/packages";
import { nApps, nDays, type AgentPlan } from "@/lib/offer/plans";
import { CONTACT_EMAIL, LANGS, isLang, pick, waLink, type L10n, type Lang } from "@/lib/site";

export type OrderResult =
  | { status: "paid"; lang: Lang; ref: string; orderId: string; amountUsd: string; amountAed: number; tier: TierKey | null; bundle: string | null; items: string[]; ebook: boolean; plan: AgentPlan | null; brief: boolean }
  | { status: "pending"; lang: Lang; ref: string }
  | { status: "refunded"; lang: Lang; ref: string }
  | { status: "unfinished"; lang: Lang }
  | { status: "declined"; lang: Lang }
  | { status: "cancelled"; lang: Lang }
  | { status: "action"; lang: Lang; url: string }
  | { status: "error"; lang: Lang }
  | { status: "invalid" };

const T: Record<string, L10n> = {
  paidH1: { en: "Payment received. Thank you.", fr: "Paiement reçu. Merci.", ar: "تم استلام الدفع. شكراً لك." },
  paidBody: {
    en: "Your order is confirmed. PayPal is emailing you a receipt, and we've sent you an email with these next steps.",
    fr: "Votre commande est confirmée. PayPal vous envoie un reçu, et nous vous avons envoyé un e-mail avec les étapes suivantes.",
    ar: "تم تأكيد طلبك. يرسل إليك PayPal إيصالاً، وأرسلنا إليك بريداً بالخطوات التالية.",
  },
  order: { en: "Order", fr: "Commande", ar: "الطلب" },
  amount: { en: "Amount paid", fr: "Montant payé", ar: "المبلغ المدفوع" },
  ref: { en: "Order reference", fr: "Référence", ar: "رقم الطلب" },
  nextH: { en: "Next: send us your brief", fr: "Étape suivante : envoyez votre brief", ar: "الخطوة التالية: أرسل معلوماتك" },
  nextBody: {
    en: "Upload your current CV and tell us the roles and countries you're targeting. It takes about five minutes. Your first draft arrives within 48 hours of your complete brief.",
    fr: "Envoyez votre CV actuel et indiquez les postes et pays visés. Cela prend environ cinq minutes. Le premier jet arrive sous 48 heures après votre brief complet.",
    ar: "ارفع سيرتك الحالية وحدّد الوظائف والدول التي تستهدفها. يستغرق ذلك نحو خمس دقائق، وتصلك المسودة الأولى خلال 48 ساعة من استلام معلوماتك كاملة.",
  },
  brief: { en: "Send your brief", fr: "Envoyer mon brief", ar: "أرسل معلوماتك" },
  whatsapp: { en: "Ask us on WhatsApp", fr: "Nous écrire sur WhatsApp", ar: "راسلنا عبر واتساب" },
  ebook: {
    en: "Your package includes The Global Horizon ebook. We'll email you the PDF.",
    fr: "Votre formule inclut l'ebook The Global Horizon. Nous vous envoyons le PDF par e-mail.",
    ar: "تتضمن باقتك كتاب The Global Horizon الإلكتروني، وسنرسل إليك ملف PDF بالبريد.",
  },
  agentH: { en: "Your AI job agent is ready", fr: "Votre agent emploi IA est prêt", ar: "وكيل الوظائف جاهز" },
  coachH: { en: "Your interview coach is ready", fr: "Votre coach d'entretien est prêt", ar: "مدرّب المقابلات جاهز" },
  agentBody: {
    en: "{a} over {d}. Your days start when you first open it, so you can wait for your new CV if you prefer. The same link is in your order email.",
    fr: "{a} sur {d}. Vos jours commencent à votre première ouverture : vous pouvez attendre votre nouveau CV si vous préférez. Le même lien figure dans votre e-mail de commande.",
    ar: "{a} خلال {d}. تبدأ أيامك حين تفتحه أول مرة، فيمكنك انتظار سيرتك الجديدة إن أردت. والرابط نفسه في رسالة طلبك.",
  },
  coachBody: {
    en: "Open for {d}, counted from when you first open it. The same link is in your order email.",
    fr: "Ouvert pendant {d}, à compter de votre première ouverture. Le même lien figure dans votre e-mail de commande.",
    ar: "مفتوح لمدة {d} من أول فتح له. والرابط نفسه في رسالة طلبك.",
  },
  agent: { en: "Open the AI job agent", fr: "Ouvrir l'agent emploi IA", ar: "افتح وكيل الوظائف" },
  pendH1: { en: "Payment received, now under review.", fr: "Paiement reçu, en cours de vérification.", ar: "تم استلام الدفع وهو قيد المراجعة." },
  pendBody: {
    en: "PayPal is running a routine check on this payment and will email you once it's confirmed, usually within 24 hours. You can send your brief now.",
    fr: "PayPal effectue une vérification de routine et vous écrira dès la confirmation, généralement sous 24 heures. Vous pouvez déjà envoyer votre brief.",
    ar: "يُجري PayPal تحققاً روتينياً وسيراسلك فور التأكيد، عادةً خلال 24 ساعة. يمكنك إرسال معلوماتك الآن.",
  },
  unfinH1: { en: "Payment not completed.", fr: "Paiement non finalisé.", ar: "لم يكتمل الدفع." },
  unfinBody: {
    en: "This payment wasn't completed, so nothing has been charged. If you left PayPal early, go back to the packages and try again.",
    fr: "Ce paiement n'a pas été finalisé : rien n'a été débité. Si vous avez quitté PayPal avant la fin, revenez aux formules et réessayez.",
    ar: "لم تكتمل عملية الدفع، لذلك لم يُخصم أي مبلغ. إذا غادرت PayPal قبل الإتمام، عد إلى الباقات وحاول مجدداً.",
  },
  refH1: { en: "This payment was refunded.", fr: "Ce paiement a été remboursé.", ar: "تم استرداد هذه الدفعة." },
  refBody: {
    en: "PayPal shows this order as refunded, so it is closed. If you think this is a mistake, or you'd like to order again, message us.",
    fr: "PayPal indique que cette commande a été remboursée : elle est donc close. Si vous pensez qu'il s'agit d'une erreur, ou si vous souhaitez commander à nouveau, écrivez-nous.",
    ar: "يُظهر PayPal أن هذا الطلب مُسترد، لذا فهو مغلق. إن كنت تعتقد أن في ذلك خطأ أو ترغب في الطلب مجدداً، راسلنا.",
  },
  declH1: { en: "Payment declined.", fr: "Paiement refusé.", ar: "تم رفض الدفع." },
  declBody: {
    en: "Your bank or PayPal declined this payment, so nothing has been charged. Try another card or your PayPal balance, or message us and we'll help.",
    fr: "Votre banque ou PayPal a refusé ce paiement : rien n'a été débité. Essayez une autre carte ou votre solde PayPal, ou écrivez-nous.",
    ar: "رفض البنك أو PayPal هذه الدفعة، لذلك لم يُخصم أي مبلغ. جرّب بطاقة أخرى أو رصيد PayPal، أو راسلنا لنساعدك.",
  },
  cancH1: { en: "Payment not completed.", fr: "Paiement non finalisé.", ar: "لم يكتمل الدفع." },
  cancBody: {
    en: "You came back from PayPal before the payment went through, so nothing has been charged. If PayPal refused your card, the reason comes from your bank (for example, not enough available balance); PayPal doesn't share it with us. You can try again with another card or your PayPal balance, or pay by card, Apple Pay or Google Pay through Gumroad.",
    fr: "Vous êtes revenu de PayPal avant que le paiement aboutisse : rien n'a été débité. Si PayPal a refusé votre carte, le motif vient de votre banque (solde disponible insuffisant, par exemple) ; PayPal ne nous le communique pas. Vous pouvez réessayer avec une autre carte ou votre solde PayPal, ou payer par carte, Apple Pay ou Google Pay via Gumroad.",
    ar: "عدت من PayPal قبل إتمام الدفع، لذلك لم يُخصم أي مبلغ. إذا رفض PayPal بطاقتك فالسبب يأتي من بنكك (مثل عدم كفاية الرصيد المتاح)، ولا يشاركه PayPal معنا. يمكنك المحاولة مجدداً ببطاقة أخرى أو برصيد PayPal، أو الدفع بالبطاقة أو Apple Pay أو Google Pay عبر Gumroad.",
  },
  actH1: { en: "One more step on PayPal.", fr: "Encore une étape sur PayPal.", ar: "خطوة أخيرة على PayPal." },
  actBody: {
    en: "PayPal needs you to confirm this payment, for example with your bank's security check. Nothing has been charged yet.",
    fr: "PayPal vous demande de confirmer ce paiement, par exemple avec la vérification de sécurité de votre banque. Rien n'a encore été débité.",
    ar: "يطلب منك PayPal تأكيد هذه الدفعة، مثلاً عبر التحقق الأمني من بنكك. لم يُخصم أي مبلغ بعد.",
  },
  actBtn: { en: "Continue on PayPal", fr: "Continuer sur PayPal", ar: "المتابعة على PayPal" },
  errH1: { en: "We couldn't confirm this payment yet.", fr: "Nous n'avons pas encore pu confirmer ce paiement.", ar: "لم نتمكن من تأكيد هذه الدفعة بعد." },
  errBody: {
    en: "PayPal didn't answer in time, so we can't tell yet whether the payment went through. Please don't pay again: refresh this page in a minute. If it still can't confirm, message us and we'll check it in PayPal.",
    fr: "PayPal n'a pas répondu à temps : nous ne savons pas encore si le paiement a abouti. Ne payez pas une seconde fois : actualisez cette page dans une minute. Si la confirmation échoue encore, écrivez-nous et nous vérifierons dans PayPal.",
    ar: "لم يستجب PayPal في الوقت المحدد، لذلك لا نعرف بعد إن كانت الدفعة قد تمت. يُرجى عدم الدفع مجدداً: حدّث هذه الصفحة بعد دقيقة، وإن تعذّر التأكيد راسلنا وسنتحقق منها في PayPal.",
  },
  refresh: { en: "Refresh", fr: "Actualiser", ar: "تحديث" },
  declMail: {
    en: "If PayPal shared your email address with us, we've sent you this message by email too.",
    fr: "Si PayPal nous a transmis votre adresse e-mail, nous vous avons aussi envoyé ce message par e-mail.",
    ar: "إذا شارك PayPal بريدك الإلكتروني معنا فقد أرسلنا إليك هذه الرسالة بالبريد أيضاً.",
  },
  invH1: { en: "We couldn't find that order.", fr: "Commande introuvable.", ar: "لم نعثر على هذا الطلب." },
  invBody: {
    en: "This confirmation link is incomplete or has expired. If you paid, your payment is safe: message us with the email you paid with and we'll confirm it.",
    fr: "Ce lien de confirmation est incomplet ou a expiré. Si vous avez payé, votre paiement est en sécurité : écrivez-nous avec l'e-mail utilisé.",
    ar: "رابط التأكيد غير مكتمل أو منتهي الصلاحية. إن كنت قد دفعت فدفعتك محفوظة: راسلنا بالبريد الذي دفعت به وسنؤكدها.",
  },
  back: { en: "Back to the packages", fr: "Retour aux formules", ar: "العودة إلى الباقات" },
  home: { en: "Back to the homepage", fr: "Retour à l'accueil", ar: "العودة إلى الصفحة الرئيسية" },
  custom: { en: "Individual services", fr: "Services à l'unité", ar: "خدمات منفردة" },
};
const t = (k: string, l: Lang) => pick(T[k], l);

function orderLabel(o: Extract<OrderResult, { status: "paid" }>, l: Lang): string {
  if (o.tier) return pick(packageByKey(o.tier).name, l);
  return o.items.map(i => INFO[i as ServiceId]?.name[l]).filter(Boolean).join(l === "ar" ? "، " : ", ") || t("custom", l);
}

export default function SuccessView({ order }: { order: OrderResult }) {
  const [lang, setLang] = useState<Lang>(order.status === "invalid" ? "en" : order.lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    if (order.status !== "invalid") return;
    try { const saved = localStorage.getItem("z-lang"); if (isLang(saved)) window.requestAnimationFrame(() => setLang(saved)); } catch { /* ignore */ }
  }, [order.status]);

  const view = {
    paid: { Icon: CheckCircle, h1: "paidH1", body: "paidBody" },
    pending: { Icon: Clock, h1: "pendH1", body: "pendBody" },
    unfinished: { Icon: AlertCircle, h1: "unfinH1", body: "unfinBody" },
    declined: { Icon: XCircle, h1: "declH1", body: "declBody" },
    cancelled: { Icon: AlertCircle, h1: "cancH1", body: "cancBody" },
    action: { Icon: Clock, h1: "actH1", body: "actBody" },
    error: { Icon: AlertCircle, h1: "errH1", body: "errBody" },
    refunded: { Icon: AlertCircle, h1: "refH1", body: "refBody" },
    invalid: { Icon: AlertCircle, h1: "invH1", body: "invBody" },
  }[order.status];
  const Icon = view.Icon;
  const paid = order.status === "paid" ? order : null;
  const ref = order.status === "paid" || order.status === "pending" || order.status === "refunded" ? order.ref : null;
  const wa = waLink(ref ? `Hello Zenith Dubai CV. My order reference is ${ref}.` : "Hello Zenith Dubai CV. I need help with my order.");
  const briefHref = paid ? `/order/brief/?token=${encodeURIComponent(paid.orderId)}` : null;

  return (
    <div className="zs" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} style={fontsFor(lang)}>
      <style href="zenith-success" precedence="medium">{CSS}</style>
      <header className="ok-top z-wrap">
        <Link href="/" aria-label="Zenith Dubai CV">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-330.webp" alt="" width={92} height={52} className="ok-logo" />
        </Link>
        <div className="hd-lang" role="group" aria-label="Language">
          {LANGS.map(l => (
            <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code} aria-label={`${l.label} ${l.name}`} onClick={() => setLang(l.code)}>{l.label}</button>
          ))}
        </div>
      </header>

      <main className="z-wrap ok-main">
        <span className="ok-icon" data-status={order.status}><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
        <h1 className="z-h2">{t(view.h1, lang)}</h1>
        <p className="z-lede" style={{ marginTop: 14 }}>{t(view.body, lang)}</p>
        {order.status === "declined" && <p className="z-small" style={{ marginTop: 10 }}>{t("declMail", lang)}</p>}

        {(paid || ref) && (
          <dl className="ok-rows">
            {paid && <div><dt>{t("order", lang)}</dt><dd>{orderLabel(paid, lang)}</dd></div>}
            {paid && <div><dt>{t("amount", lang)}</dt><dd dir="ltr">US${paid.amountUsd}{paid.amountAed ? ` · AED ${paid.amountAed}` : ""}</dd></div>}
            {ref && <div><dt>{t("ref", lang)}</dt><dd dir="ltr">{ref}</dd></div>}
          </dl>
        )}

        {paid && (
          <>
          {paid.brief && <section className="ok-next" aria-labelledby="ok-next-h">
            <h2 id="ok-next-h" className="z-h3">{t("nextH", lang)}</h2>
            <p className="z-body" style={{ marginTop: 8 }}>{t("nextBody", lang)}</p>
            {paid.ebook && <p className="z-small" style={{ marginTop: 10 }}>{t("ebook", lang)}</p>}
            <div className="ok-actions">
              <a className="z-btn z-btn-primary" href={briefHref!}>{t("brief", lang)}</a>
              <a className="z-btn z-btn-quiet" href={wa} target="_blank" rel="noopener noreferrer">{t("whatsapp", lang)}</a>
            </div>
          </section>}
          {paid.plan && (
            <section className="ok-next" aria-labelledby="ok-agent-h">
              <h2 id="ok-agent-h" className="z-h3">{t(paid.plan.applications ? "agentH" : "coachH", lang)}</h2>
              <p className="z-body" style={{ marginTop: 8 }}>{t(paid.plan.applications ? "agentBody" : "coachBody", lang).replace("{a}", nApps(paid.plan.applications)[lang]).replace("{d}", nDays(paid.plan.days)[lang])}</p>
              {paid.plan.applications > 0 && <AiNotice lang={lang} />}
              <div className="ok-actions"><a className={`z-btn ${paid.brief ? "z-btn-quiet" : "z-btn-primary"}`} href={`/agent/?access=${encodeURIComponent(paid.orderId)}`}>{t("agent", lang)}</a></div>
            </section>
          )}
          {!paid.brief && paid.ebook && <p className="z-small" style={{ marginTop: 18 }}>{t("ebook", lang)}</p>}
          </>
        )}

        {!paid && (
          <div className="ok-actions">
            {order.status === "action" && <a className="z-btn z-btn-primary" href={order.url}>{t("actBtn", lang)}</a>}
            {order.status === "error" && <a className="z-btn z-btn-primary" href="">{t("refresh", lang)}</a>}
            {(order.status === "unfinished" || order.status === "declined" || order.status === "cancelled") && <Link className="z-btn z-btn-primary" href="/pricing/">{t("back", lang)}</Link>}
            <a className="z-btn z-btn-quiet" href={wa} target="_blank" rel="noopener noreferrer">{t("whatsapp", lang)}</a>
          </div>
        )}

        <p className="z-small" style={{ marginTop: 34 }}>
          <Link className="z-link" href="/">{t("home", lang)}</Link> · <a className="z-link" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
        </p>
      </main>
    </div>
  );
}

const CSS = `
.ok-top{display:flex;justify-content:space-between;align-items:center;height:72px}
.ok-logo{width:92px;height:auto;border-radius:6px}
html[data-theme="light"] .ok-logo{filter:brightness(0) saturate(0)}
.hd-lang{display:flex;padding:3px;border:1px solid var(--z-rule-strong);border-radius:999px}
.hd-lang button{min-width:36px;height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--z-fg-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.hd-lang button[aria-pressed="true"]{background:var(--z-fg);color:var(--z-bg)}
.ok-main{max-width:680px;padding-block:48px 96px}
.ok-icon{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:1px solid var(--z-rule-strong);color:var(--z-gold-text);margin-bottom:22px}
.ok-icon[data-status="declined"],.ok-icon[data-status="invalid"],.ok-icon[data-status="unfinished"],.ok-icon[data-status="cancelled"],.ok-icon[data-status="error"]{color:var(--z-error)}
.ok-rows{margin:28px 0 0;border-top:1px solid var(--z-rule)}
.ok-rows div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--z-rule);font-size:15px}
.ok-rows dt{color:var(--z-fg-2)}
.ok-rows dd{margin:0;font-weight:600;text-align:end}
.ok-next{margin-top:32px;padding:26px;border:1px solid var(--z-rule);border-radius:18px;background:var(--z-surface)}
.ok-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
`;
