"use client";
// components/site/Viewer.tsx — stepping inside one of our websites without leaving the page: the real website, working,
// in a full window, with one slim bar to ask for something similar, change to phone width, or open it in its own tab.

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Monitor, Smartphone, X } from "lucide-react";
import { L, say, type Lang } from "@/lib/offer/l10n";

export interface Shown { id: string; name: string; what: string; href: string }

const T = {
  build: L("Build something similar", "Créer un site similaire", "أريد موقعاً مشابهاً"), tab: L("Open in its own tab", "Ouvrir dans un onglet", "افتح في تبويب جديد"),
  close: L("Close", "Fermer", "إغلاق"), next: L("Next website", "Site suivant", "الموقع التالي"), prev: L("Previous website", "Site précédent", "الموقع السابق"),
  wide: L("Computer width", "Largeur ordinateur", "عرض الحاسوب"), phone: L("Phone width", "Largeur téléphone", "عرض الهاتف"), load: L("Opening {name}…", "Ouverture de {name}…", "جارٍ فتح {name}…"),
};

export default function Viewer({ site, lang, onClose, onBuild, onMove }: { site: Shown | null; lang: Lang; onClose: () => void; onBuild: (id: string) => void; onMove?: (by: 1 | -1) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [phone, setPhone] = useState(false);
  const [ready, setReady] = useState<string | null>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (site && !d.open) { d.showModal(); document.documentElement.style.overflow = "hidden"; }
    if (!site && d.open) d.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [site]);
  const t = (v: Parameters<typeof say>[0], vars?: Record<string, string>) => say(v, lang, vars);
  return (
    <dialog ref={ref} className="vw" aria-label={site?.name} onClose={() => { setPhone(false); onClose(); }}>
      <style href="zenith-viewer" precedence="medium">{CSS}</style>
      {site && (
        <>
          <div className="vw-bar" dir={lang === "ar" ? "rtl" : "ltr"}>
            <button type="button" className="vw-i" onClick={() => ref.current?.close()} aria-label={t(T.close)}><X size={18} aria-hidden="true" /></button>
            <p className="vw-name"><b>{site.name}</b><span>{site.what}</span></p>
            {onMove && <span className="vw-move"><button type="button" className="vw-i" onClick={() => onMove(-1)} aria-label={t(T.prev)}><ChevronLeft size={18} aria-hidden="true" /></button><button type="button" className="vw-i" onClick={() => onMove(1)} aria-label={t(T.next)}><ChevronRight size={18} aria-hidden="true" /></button></span>}
            <span className="vw-size" role="group"><button type="button" className="vw-i" aria-pressed={!phone} onClick={() => setPhone(false)} aria-label={t(T.wide)}><Monitor size={17} aria-hidden="true" /></button><button type="button" className="vw-i" aria-pressed={phone} onClick={() => setPhone(true)} aria-label={t(T.phone)}><Smartphone size={17} aria-hidden="true" /></button></span>
            <a className="vw-tab" href={site.href} target="_blank" rel="noopener"><span>{t(T.tab)}</span><ExternalLink size={16} aria-hidden="true" /></a>
            <button type="button" className="vw-build" onClick={() => { const id = site.id; ref.current?.close(); onBuild(id); }}>{t(T.build)}</button>
          </div>
          <div className="vw-room" data-phone={phone || undefined}>
            {ready !== site.id && <p className="vw-load" role="status">{t(T.load, { name: site.name })}</p>}
            <iframe key={site.id} src={site.href} title={site.name} data-on={ready === site.id || undefined} onLoad={() => setReady(site.id)} allow="autoplay; fullscreen" />
          </div>
        </>
      )}
    </dialog>
  );
}

const CSS = `
.vw{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0a0907;color:#ede8e0;overflow:hidden}
.vw::backdrop{background:#0a0907}
.vw[open]{display:flex;flex-direction:column;animation:vw-in .5s cubic-bezier(.22,1,.36,1)}
@keyframes vw-in{from{clip-path:inset(12% 9% round 18px);opacity:0}}
.vw-bar{flex:none;display:flex;align-items:center;gap:10px;height:62px;padding:0 14px;border-bottom:1px solid rgba(237,232,224,.16)}
.vw-i{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:1px solid rgba(237,232,224,.26);background:none;color:inherit;cursor:pointer}
.vw-i:hover{border-color:#c8a96e;color:#e2c98e}
.vw-i[aria-pressed="true"]{background:#ede8e0;color:#0a0907}
.vw-name{flex:1;min-width:0;display:flex;align-items:baseline;gap:12px;padding-inline:6px;white-space:nowrap;overflow:hidden}
.vw-name b{font-size:17px;font-weight:600}
.vw-name span{font-size:14px;color:#bdb0a3;overflow:hidden;text-overflow:ellipsis}
.vw-move,.vw-size{display:flex;gap:6px}
[dir="rtl"] .vw-move svg{transform:scaleX(-1)}
.vw-tab{display:inline-flex;align-items:center;gap:8px;min-height:42px;padding:0 14px;color:#ede8e0;font-size:14.5px;text-decoration:none}
.vw-tab:hover{color:#e2c98e}
.vw-build{min-height:42px;padding:0 18px;border:0;border-radius:999px;background:#c8a96e;color:#0a0907;font:inherit;font-size:14.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.vw :is(button,a):focus-visible{outline:2px solid #e2c98e;outline-offset:3px}
.vw-room{position:relative;flex:1;min-height:0;display:flex;justify-content:center;background:#14120e}
.vw-room iframe{width:100%;height:100%;border:0;background:#fff;opacity:0;transition:opacity .4s,width .45s cubic-bezier(.22,1,.36,1)}
.vw-room iframe[data-on]{opacity:1}
.vw-room[data-phone] iframe{width:390px}
.vw-load{position:absolute;inset:0;display:grid;place-items:center;color:#bdb0a3;font-size:16px}
@media (max-width:859px){.vw-size,.vw-tab span{display:none}.vw-name span{display:none}.vw-tab{padding:0 8px}}
@media (max-width:479px){.vw-move{display:none}.vw-build{padding:0 14px;font-size:13.5px}}
@media (prefers-reduced-motion:reduce){.vw[open]{animation:none}.vw-room iframe{transition:none}}
`;
