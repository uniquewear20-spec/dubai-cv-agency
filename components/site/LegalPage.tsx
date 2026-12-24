"use client";
// components/site/LegalPage.tsx — shared layout for the privacy policy, terms and refund policy.

import { Mail, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, waLink, type Lang } from "@/lib/site";
import type { LegalDoc } from "@/lib/legal/docs";
import SiteShell, { useSite } from "./SiteShell";

type Kind = "privacy" | "terms" | "refund";

const UI: Record<Lang, {
  contents: string; questions: string; refundCta: string;
}> = {
  en: { contents: "Contents", questions: "Questions about this page? Write to us and we'll answer.", refundCta: "Request a refund" },
  fr: { contents: "Sommaire", questions: "Une question sur cette page ? Écrivez-nous, nous vous répondrons.", refundCta: "Demander un remboursement" },
  ar: { contents: "المحتويات", questions: "لديك سؤال عن هذه الصفحة؟ راسلنا وسنجيبك.", refundCta: "اطلب استرداداً" },
};

export default function LegalPage({ kind, docs }: { kind: Kind; docs: Record<Lang, LegalDoc> }) {
  return <SiteShell current={`/${kind}/`}><Policy kind={kind} docs={docs} /></SiteShell>;
}

function Policy({ kind, docs }: { kind: Kind; docs: Record<Lang, LegalDoc> }) {
  const { lang } = useSite();
  const doc = docs[lang];
  const ui = UI[lang];

  return (
    <div className="z-wrap z-wrap-wide lg-main">
        <style href="zenith-legal" precedence="medium">{CSS}</style>
        <h1 className="z-h1 lg-h1">{doc.title}</h1>
        <p className="z-micro">{doc.updated}</p>
        <p className="z-lede lg-intro">{doc.intro}</p>
        {doc.highlight && <p className="lg-highlight">{doc.highlight}</p>}
        {kind === "refund" && (
          <p style={{ marginTop: 20 }}>
            <a className="z-btn z-btn-primary" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Refund request")}`}><Mail size={16} aria-hidden /> {ui.refundCta}</a>
          </p>
        )}

        <div className="lg-grid">
          <nav className="lg-toc" aria-label={ui.contents}>
            <p className="z-micro">{ui.contents}</p>
            <ol>
              {doc.sections.map(s => <li key={s.id}><a href={`#s-${s.id}`}>{s.title}</a></li>)}
            </ol>
          </nav>
          <div className="lg-body">
            {doc.sections.map(s => (
              <section key={s.id} id={`s-${s.id}`} aria-labelledby={`h-${s.id}`}>
                <h2 id={`h-${s.id}`} className="lg-h2"><span aria-hidden>{s.id}</span>{s.title}</h2>
                {s.body.map((p, i) => <p key={i} className="z-body">{p}</p>)}
              </section>
            ))}
            <div className="lg-contact">
              <p className="z-body">{ui.questions}</p>
              <div className="lg-contact-actions">
                <a className="z-btn z-btn-quiet z-btn-small" href={`mailto:${CONTACT_EMAIL}`}><Mail size={15} aria-hidden /> <span dir="ltr">{CONTACT_EMAIL}</span></a>
                <a className="z-btn z-btn-quiet z-btn-small" href={waLink("Hello. I have a question about your policies.")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} aria-hidden /> <span dir="ltr">+{WHATSAPP_NUMBER}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

const CSS = `
.lg-main{padding-top:clamp(40px,5vw,72px);padding-bottom:96px}
.lg-h1{margin:10px 0 8px}
.lg-intro{margin-top:18px}
.lg-highlight{margin-top:22px;padding:16px 18px;border-radius:14px;border:1px solid color-mix(in srgb,var(--z-gold) 55%,transparent);background:var(--z-gold-wash);color:var(--z-fg);font-size:16px;max-width:62ch}
.lg-grid{display:grid;grid-template-columns:240px minmax(0,1fr);gap:56px;margin-top:56px;align-items:start}
.lg-toc{position:sticky;top:100px}
.lg-toc ol{list-style:none;margin-top:10px;display:flex;flex-direction:column;gap:2px}
.lg-toc a{display:block;padding:6px 0;font-size:14px;color:var(--z-fg-2);text-decoration:none;line-height:1.45}
.lg-toc a:hover{color:var(--z-gold-text)}
.lg-body{max-width:72ch}
.lg-body section{padding-bottom:28px;margin-bottom:28px;border-bottom:1px solid var(--z-rule);scroll-margin-top:90px}
.lg-h2{display:flex;gap:14px;align-items:baseline;font-family:var(--font-serif),Georgia,serif;font-size:24px;font-weight:500;line-height:1.3;color:var(--z-fg);margin-bottom:12px}
[dir="rtl"] .lg-h2{font-family:var(--font-arabic-serif),var(--font-arabic),serif}
.lg-h2 span{font-family:var(--font-sans),sans-serif;font-size:13px;color:var(--z-gold-text);font-variant-numeric:tabular-nums}
.lg-body .z-body+.z-body{margin-top:12px}
.lg-contact{padding:22px;border-radius:16px;background:var(--z-surface);border:1px solid var(--z-rule)}
.lg-contact-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
@media (max-width:900px){.lg-grid{grid-template-columns:minmax(0,1fr);gap:28px}.lg-toc{position:static;padding:16px 18px;border:1px solid var(--z-rule);border-radius:14px}}
`;
