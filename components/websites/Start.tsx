"use client";
// components/websites/Start.tsx — four answers that open the website brief with everything already filled in, or go
// out as a WhatsApp message. The lists are the brief's own.
import React, { useId, useState } from "react";
import { MessageCircle } from "lucide-react";
import { STYLES, TYPES, optLabel } from "@/components/site/WebsiteBrief";
import { SITE_URL, pick, waLink, type L10n, type Lang } from "@/lib/site";
import { SITES, TYPE_OF, type BriefStart } from "./sites";

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
const T = {
  h: L("Tell us about yours", "Parlez-nous du vôtre", "حدّثنا عن موقعك"),
  body: L(
    "Business websites start from {a}. Send us four answers and we reply within one working day with a quote and a timeline.",
    "Les sites d’entreprise commencent à {a}. Envoyez-nous quatre réponses : nous répondons sous un jour ouvré avec un devis et un délai.",
    "تبدأ مواقع الأعمال من {a}. أرسل لنا أربع إجابات وسنرد خلال يوم عمل واحد بعرض سعر وجدول زمني.",
  ),
  field: L("My field", "Mon secteur", "مجالي"),
  style: L("The style", "Le style", "الأسلوب"),
  langs: L("Languages", "Langues", "اللغات"),
  like: L("One I like", "Un que j’aime", "موقع أعجبني"),
  choose: L("Choose", "Choisir", "اختر"),
  unsure: L("Not sure yet", "Pas encore sûr", "لم أقرر بعد"),
  go: L("Continue to the brief", "Continuer vers le brief", "تابع إلى الملخص"),
  wa: L("Send it on WhatsApp", "L’envoyer sur WhatsApp", "أرسلها عبر واتساب"),
};
const LANGUAGES: { id: string; label: L10n; list: string[] }[] = [
  { id: "en", label: L("English", "Anglais", "الإنجليزية"), list: ["English"] },
  { id: "ar-en", label: L("Arabic and English", "Arabe et anglais", "العربية والإنجليزية"), list: ["Arabic", "English"] },
  { id: "fr-en", label: L("French and English", "Français et anglais", "الفرنسية والإنجليزية"), list: ["French", "English"] },
  { id: "ar-fr-en", label: L("Arabic, French and English", "Arabe, français et anglais", "العربية والفرنسية والإنجليزية"), list: ["Arabic", "French", "English"] },
  { id: "ar", label: L("Arabic", "Arabe", "العربية"), list: ["Arabic"] },
  { id: "fr", label: L("French", "Français", "الفرنسية"), list: ["French"] },
];

function Line({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  const id = useId();
  return (
    <div className="lp-ans">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="z-serif" value={value} data-empty={value ? undefined : ""} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </div>
  );
}

export default function Start({ lang, price, visited, onStart }: { lang: Lang; price: string; /** The website the visitor opened last, offered as the one they like. */ visited: string; onStart: (b: BriefStart) => void }) {
  const t = (k: keyof typeof T) => pick(T[k], lang).replace("{a}", price);
  const [field, setField] = useState("");
  const [style, setStyle] = useState("");
  const [languages, setLanguages] = useState("en");
  const [like, setLike] = useState<string | null>(null);

  const site = SITES.find((c) => c.slug === (like ?? visited));
  const type = field || (site ? TYPE_OF[site.category] : "");
  const list = LANGUAGES.find((x) => x.id === languages)?.list ?? ["English"];
  const message = [
    "Hello Zenith Dubai CV, I'd like a website for my business.",
    `Field: ${type || "Not sure yet"}`,
    `Style: ${style || "Not sure yet"}`,
    `Languages: ${list.join(", ")}`,
    ...(site ? [`One I like: ${site.name} (${SITE_URL}/showcase/${site.slug}/)`] : []),
  ].join("\n");

  return (
    <section className="lp-start" id="start" aria-labelledby="lp-start-h">
      <div className="z-wrap z-wrap-wide lp-start-g">
        <div className="lp-start-t">
          <h2 id="lp-start-h" className="z-serif">{t("h")}</h2>
          <p>{t("body")}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onStart({ type: type || "Other", style: style || undefined, languages: list, inspired: site ? { name: site.name, slug: site.slug } : undefined }); }}>
          <Line label={t("field")} value={type} onChange={setField}>
            <option value="" disabled>{t("choose")}</option>
            {TYPES.map((x) => <option key={x} value={x}>{optLabel(x, lang)}</option>)}
          </Line>
          <Line label={t("style")} value={style} onChange={setStyle}>
            <option value="">{t("unsure")}</option>
            {STYLES.map((x) => <option key={x} value={x}>{optLabel(x, lang)}</option>)}
          </Line>
          <Line label={t("langs")} value={languages} onChange={setLanguages}>
            {LANGUAGES.map((x) => <option key={x.id} value={x.id}>{pick(x.label, lang)}</option>)}
          </Line>
          <Line label={t("like")} value={site?.slug ?? ""} onChange={setLike}>
            <option value="">{t("unsure")}</option>
            {[...SITES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </Line>
          <div className="lp-acts">
            <button type="submit" className="z-btn z-btn-primary">{t("go")}</button>
            <a className="z-btn z-btn-quiet" href={waLink(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> {t("wa")}</a>
          </div>
        </form>
      </div>
    </section>
  );
}
