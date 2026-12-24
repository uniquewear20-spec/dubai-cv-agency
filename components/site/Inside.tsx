"use client";
// components/site/Inside.tsx — what the customer will actually have in front of them: real screens of the agent and the
// coach in the reader's language, the CV designs and a portfolio. The screens are taken from the working agent with an
// invented candidate and invented employers, and the page says so.

import React from "react";
import { CV_CONCEPTS } from "@/lib/cv-concepts";
import { L, type L10n } from "@/lib/offer/l10n";
import { ScaledCv } from "./CvDocument";
import { useSite } from "./SiteShell";

type Screen = "reads" | "kit" | "list" | "coach";
export type InsideId = Screen | "cv" | "site";

const WORDS: Record<InsideId, { name: L10n; text: L10n }> = {
  reads: {
    name: L("Where to apply first", "Où postuler d'abord", "أين تقدّم أولاً"),
    text: L("The AI reads your twelve best matches and says what fits and what is missing.", "L'IA lit vos douze meilleures offres et dit ce qui correspond et ce qui manque.", "يقرأ الذكاء الاصطناعي أفضل اثنتي عشرة وظيفة لك ويقول ما يناسبك وما ينقصك."),
  },
  kit: {
    name: L("An application, written for one job", "Une candidature, écrite pour une offre", "طلب مكتوب لوظيفة واحدة"),
    text: L("A complete CV and a letter, from your own CV. Change any line, then approve it.", "Un CV complet et une lettre, à partir de votre CV. Modifiez ce que vous voulez, puis validez.", "سيرة كاملة وخطاب من سيرتك أنت. عدّل أي سطر ثم وافق."),
  },
  list: {
    name: L("What was sent, and what waits for you", "Ce qui est envoyé, et ce qui vous attend", "ما أُرسل وما ينتظرك"),
    text: L("Every application keeps its stage, its date and the day to follow up.", "Chaque candidature garde son étape, sa date et le jour de la relance.", "يحتفظ كل طلب بمرحلته وتاريخه ويوم متابعته."),
  },
  coach: {
    name: L("The interview, before the interview", "L'entretien, avant l'entretien", "المقابلة قبل المقابلة"),
    text: L("An animated interviewer asks about your role and follows up on your answers. Then you get a scored report.", "Une recruteuse animée vous interroge sur votre métier et rebondit sur vos réponses. Vous recevez ensuite un rapport noté.", "محاوِرة متحركة تسألك عن وظيفتك وتتابع إجاباتك، ثم تستلم تقريراً بالدرجات."),
  },
  cv: {
    name: L("Your CV, readable by software and by people", "Votre CV, lisible par les logiciels et par les personnes", "سيرتك، تقرؤها الأنظمة والأشخاص"),
    text: L("ATS-friendly for online applications, or an executive design from our collection.", "Compatible ATS pour les candidatures en ligne, ou un design exécutif de notre collection.", "متوافقة مع الفرز الآلي للتقديم عبر الإنترنت، أو بتصميم تنفيذي من مجموعتنا."),
  },
  site: {
    name: L("A website about you", "Un site sur vous", "موقع عنك"),
    text: L("One from our collection, for an invented chief executive. Yours is designed around you.", "L'un de notre collection, pour une dirigeante fictive. Le vôtre est conçu autour de vous.", "أحد مواقع مجموعتنا لرئيسة تنفيذية متخيَّلة. أما موقعك فيُصمَّم حولك."),
  },
};
const NOTE = L("The candidate, the jobs and the employers in these pictures are invented.", "Le candidat, les offres et les employeurs de ces images sont fictifs.", "المرشّح والوظائف وأصحاب العمل في هذه الصور خياليون.");

function Picture({ id }: { id: InsideId }) {
  const { t, lang } = useSite();
  const alt = `${t(WORDS[id].name)}. ${t(WORDS[id].text)}`;
  if (id === "cv") return (
    <span className="in-cv" role="img" aria-label={alt}>
      {["ledger", "maison"].map(c => <span key={c}><ScaledCv concept={CV_CONCEPTS.find(x => x.id === c)!} decorative /></span>)}
    </span>);
  if (id === "site") return (
    <picture><source media="(max-width:640px)" srcSet="/samples/previews/hannah-becker-m.webp" /><img src="/samples/previews/hannah-becker-d.webp" alt={alt} width={1280} height={800} loading="lazy" decoding="async" /></picture>);
  return (
    <picture><source media="(max-width:640px)" srcSet={`/images/agent/${id}-${lang}-m.webp`} width={780} height={1040} /><img src={`/images/agent/${id}-${lang}-d.webp`} alt={alt} width={1480} height={1011} loading="lazy" decoding="async" /></picture>);
}

/** One picture in its frame, without words. */
export const Shot = ({ id }: { id: InsideId }) => <span className="in-pic" data-id={id}><style href="zenith-inside" precedence="medium">{CSS}</style><Picture id={id} /></span>;

/** Two pictures side by side, the first one larger. */
export default function Inside({ ids, flip }: { ids: [InsideId, InsideId]; flip?: boolean }) {
  const { t } = useSite();
  return (
    <div className="in" data-flip={flip || undefined}>
      {ids.map(id => (
        <figure key={id}>
          <Shot id={id} />
          <figcaption><h3>{t(WORDS[id].name)}</h3><p>{t(WORDS[id].text)}</p></figcaption>
        </figure>
      ))}
      {ids.some(id => id in SCREENS) && <p className="z-micro in-note">{t(NOTE)}</p>}
    </div>
  );
}
const SCREENS: Record<Screen, true> = { reads: true, kit: true, list: true, coach: true };

const CSS = `
.in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:20px clamp(20px,2.6vw,40px);align-items:start}
.in[data-flip]{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}
.in figure{margin:0;display:grid;gap:18px}
.in-pic{display:block;overflow:hidden;border:1px solid var(--z-rule-strong);border-radius:10px;background:#0a0907}
.in-pic img{display:block;width:100%;height:auto}
.in-pic{position:relative}
.in-pic[data-id="reads"]::after,.in-pic[data-id="list"]::after{content:"";position:absolute;inset:auto 0 0;height:12%;background:linear-gradient(rgba(10,9,7,0),#0a0907);pointer-events:none}
.in h3{font-size:18px;line-height:1.4;font-weight:600}
.in figcaption p{margin-top:4px;max-width:52ch;font-size:16px;line-height:1.6;color:var(--z-fg-2)}
.in-note{grid-column:1/-1}
.in-cv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(12px,1.8vw,26px);aspect-ratio:1480/1011;overflow:hidden;padding:clamp(14px,2vw,30px) clamp(14px,2vw,30px) 0;background:linear-gradient(160deg,#e9e2d6,#d8cdbd)}
.in-cv>span{display:block;overflow:hidden;box-shadow:0 18px 40px rgba(46,34,20,.24)}
.in-cv>span:last-child{margin-top:clamp(20px,3vw,48px)}
@media (max-width:799px){.in,.in[data-flip]{grid-template-columns:minmax(0,1fr);gap:36px}.in-cv{aspect-ratio:auto;align-items:start;padding-bottom:22px}.in-cv>span:last-child{margin-top:26px}}
@media (max-width:640px){.in-pic[data-id="coach"]::after{content:"";position:absolute;inset:auto 0 0;height:14%;background:linear-gradient(rgba(10,9,7,0),#0a0907);pointer-events:none}.in-pic[data-id="site"] img{aspect-ratio:780/1040;object-fit:cover;object-position:top}}
`;
