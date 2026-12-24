"use client";
// components/site/pages/PricingPage.tsx — choosing and buying: the four packages, what one AI application is, how the
// allowance works, every inclusion side by side, going further later, and services bought one by one.

import { faqs } from "@/lib/offer/faq";
import { L } from "@/lib/offer/l10n";
import SiteShell, { useSite } from "../SiteShell";
import { Allowance, BoardKey, MoreLater, OneApplication, PackageBoard } from "../Packages";
import { CompareTable, CurrencySelect, FaqList, FindPackage, PageHead, Section, ServiceShop, Steps } from "../parts";

const T = {
  h: L("Choose how far the agent takes you.", "Choisissez jusqu'où l'agent vous mène.", "اختر إلى أي مدى يصل بك الوكيل."),
  lede: L(
    "Every package gives you a CV written by a specialist and the AI job agent. What changes is how many applications it writes for you, for how long, and how much of our time comes with it.",
    "Chaque formule vous donne un CV écrit par un spécialiste et l'agent emploi IA. Ce qui change : le nombre de candidatures qu'il écrit pour vous, la durée, et le temps que nous vous consacrons.",
    "تمنحك كل باقة سيرة يكتبها مختص ووكيل الوظائف بالذكاء الاصطناعي. ما يتغيّر هو عدد الطلبات التي يكتبها لك، ومدتها، ومقدار الوقت الذي نخصّصه لك.",
  ),
  one: L("One payment, no subscription", "Un seul paiement, sans abonnement", "دفعة واحدة بلا اشتراك"),
  board: L("The four packages", "Les quatre formules", "الباقات الأربع"),
  findH: L("Not sure which one?", "Vous hésitez ?", "لست متأكداً؟"),
  findI: L("Say what you need help with, and see the smallest package that covers it.", "Dites ce dont vous avez besoin et voyez la plus petite formule qui y répond.", "قل ما الذي تحتاج المساعدة فيه وشاهد أصغر باقة تغطيه."),
  appH: L("What one AI application is", "Ce qu'est une candidature IA", "ما هو الطلب الواحد بالذكاء الاصطناعي"),
  appI: L("Finding and ranking jobs is free for everyone. A package pays for the writing.", "Trouver et classer des offres est gratuit pour tous. Une formule paie la rédaction.", "إيجاد الوظائف وترتيبها مجاني للجميع، والباقة مقابل الكتابة."),
  alH: L("How the allowance works", "Comment fonctionne le quota", "كيف يعمل الرصيد"),
  cmpH: L("Everything, side by side", "Tout, côte à côte", "كل شيء جنباً إلى جنب"),
  moreH: L("If you need more later", "S'il vous en faut plus ensuite", "إن احتجت إلى المزيد لاحقاً"),
  svcH: L("One service at a time", "Un service à la fois", "خدمة واحدة في كل مرة"),
  svcI: L("Two or more together cost less. If a package holds the same for less, we show it before you pay.", "Deux services ou plus coûtent moins cher ensemble. Si une formule contient la même chose pour moins cher, nous vous la montrons avant le paiement.", "خدمتان أو أكثر معاً بتكلفة أقل. وإن كانت باقة تضم الشيء نفسه بسعر أقل نعرضها عليك قبل الدفع."),
  stepsH: L("After you pay", "Après le paiement", "بعد الدفع"),
  faqH: L("Before you decide", "Avant de vous décider", "قبل أن تقرر"),
};

function Body() {
  const { t } = useSite();
  return (
    <>
      <PageHead title={t(T.h)} lede={t(T.lede)} aside={<BoardKey />}><CurrencySelect /><p className="z-small">{t(T.one)}</p></PageHead>
      <section id="packages" className="pk-section" aria-labelledby="packages-h"><div className="z-wrap z-wrap-wide"><h2 id="packages-h" className="z-sr">{t(T.board)}</h2><PackageBoard /></div></section>
      <Section id="find" title={t(T.findH)} intro={t(T.findI)}><FindPackage /></Section>
      <Section id="application" title={t(T.appH)} intro={t(T.appI)}><OneApplication /></Section>
      <Section id="allowance" title={t(T.alH)}><Allowance /></Section>
      <Section id="compare" title={t(T.cmpH)}><CompareTable /></Section>
      <Section id="upgrade" title={t(T.moreH)}><MoreLater /></Section>
      <Section id="services" title={t(T.svcH)} intro={t(T.svcI)}><ServiceShop /></Section>
      <Section id="after" title={t(T.stepsH)}><Steps /></Section>
      <Section id="questions" title={t(T.faqH)}><FaqList items={faqs("which-package", "applications", "used-up", "ai-drafts", "pay", "speed", "revisions", "refund")} /></Section>
      <style href="zenith-pricing" precedence="medium">{".pk-section{padding-bottom:clamp(24px,3vw,44px)}#main .ph:has(+ .pk-section){padding-bottom:clamp(40px,4.4vw,60px)}"}</style>
    </>
  );
}

export default function PricingPage() {
  return <SiteShell current="/pricing/"><Body /></SiteShell>;
}
