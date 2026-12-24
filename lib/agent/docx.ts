// lib/agent/docx.ts — makes the kit's two Word files in the browser: the tailored CV and the cover letter.
// One column, real text, real headings and real bullets, so applicant tracking systems and people read it the same
// way. No library: a .docx is a zip of small XML files, written here without compression.

import type { Draft, Job, Profile } from "./types";

type Lang = Draft["lang"];
const enc = new TextEncoder();

// ── A zip, uncompressed ──────────────────────────────────────────────────────
const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
const crc32 = (b: Uint8Array) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

export function zip(files: [string, string][]): Uint8Array<ArrayBuffer> {
  const parts: Uint8Array[] = [], central: Uint8Array[] = [];
  let at = 0;
  const head = (sig: number, extra: number, name: Uint8Array, data: Uint8Array, crc: number, offset?: number) => {
    const b = new Uint8Array((offset === undefined ? 30 : 46) + name.length), v = new DataView(b.buffer);
    let i = 0;
    const u16 = (n: number) => { v.setUint16(i, n, true); i += 2; }, u32 = (n: number) => { v.setUint32(i, n, true); i += 4; };
    u32(sig); if (offset !== undefined) u16(20);
    u16(20); u16(0x0800); u16(0); u16(0); u16(0x5a21); u32(crc); u32(data.length); u32(data.length); u16(name.length); u16(extra);
    if (offset !== undefined) { u16(0); u16(0); u16(0); u32(0); u32(offset); }
    b.set(name, i);
    return b;
  };
  for (const [name, text] of files) {
    const n = enc.encode(name), d = enc.encode(text), c = crc32(d);
    const h = head(0x04034b50, 0, n, d, c);
    central.push(head(0x02014b50, 0, n, d, c, at));
    parts.push(h, d);
    at += h.length + d.length;
  }
  const size = central.reduce((a, b) => a + b.length, 0);
  const end = new Uint8Array(22), v = new DataView(end.buffer);
  v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, size, true); v.setUint32(16, at, true);
  const all = [...parts, ...central, end], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
  let o = 0;
  for (const p of all) { out.set(p, o); o += p.length; }
  return out;
}

// ── Word ─────────────────────────────────────────────────────────────────────
const x = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
interface Run { t: string; b?: boolean; i?: boolean; size?: number; color?: string }

function maker(lang: Lang) {
  const rtl = lang === "ar";
  // In Arabic files, Latin words, email addresses and phone numbers are runs of their own, so they keep their order.
  const LATIN = /(\+?\d[\d ()-]{6,}\d|[A-Za-z][A-Za-z0-9 .,@&|/:'’()+-]*[A-Za-z0-9)]|[A-Za-z])/;
  const run = (r: Run): string => (rtl ? r.t.split(LATIN).map((t, n) => (t ? one({ ...r, t }, n % 2 === 0) : "")).join("") : one(r, false));
  const one = ({ t, b, i, size, color }: Run, rtl: boolean) =>
    `<w:r><w:rPr>${b ? "<w:b/><w:bCs/>" : ""}${i ? "<w:i/><w:iCs/>" : ""}${color ? `<w:color w:val="${color}"/>` : ""}${size ? `<w:sz w:val="${size * 2}"/><w:szCs w:val="${size * 2}"/>` : ""}${rtl ? "<w:rtl/>" : ""}</w:rPr><w:t xml:space="preserve">${x(t)}</w:t></w:r>`;
  const para = (runs: Run[] | string, o: { style?: string; bullet?: boolean; before?: number; after?: number; keep?: boolean } = {}) =>
    `<w:p><w:pPr>${o.style ? `<w:pStyle w:val="${o.style}"/>` : ""}${o.keep ? "<w:keepNext/>" : ""}${o.bullet ? `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>` : ""}${rtl ? "<w:bidi/>" : ""}<w:spacing w:before="${(o.before ?? 0) * 20}" w:after="${(o.after ?? 4) * 20}" w:line="264" w:lineRule="auto"/></w:pPr>${(typeof runs === "string" ? [{ t: runs }] : runs).map(run).join("")}</w:p>`;
  return { para, rtl };
}

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
function pack(body: string, lang: Lang, title: string, author: string): Blob {
  const rtl = lang === "ar", font = rtl ? "Arial" : "Calibri", code = { en: "en-GB", fr: "fr-FR", ar: "ar-SA" }[lang];
  const style = (id: string, name: string, size: number, more: string, based = true) =>
    `<w:style w:type="paragraph" w:styleId="${id}"${based ? "" : ' w:default="1"'}><w:name w:val="${name}"/>${based ? '<w:basedOn w:val="Normal"/><w:next w:val="Normal"/>' : ""}<w:qFormat/>${more}<w:rPr>${based ? "<w:b/><w:bCs/>" : ""}<w:sz w:val="${size * 2}"/><w:szCs w:val="${size * 2}"/></w:rPr></w:style>`;
  const files: [string, string][] = [
    ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`],
    ["docProps/core.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${x(title)}</dc:title><dc:creator>${x(author)}</dc:creator><dc:language>${code}</dc:language></cp:coreProperties>`],
    ["word/_rels/document.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>`],
    ["word/styles.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${rtl ? "Arial" : "Calibri"}"/><w:color w:val="1F1B16"/><w:lang w:val="${rtl ? "en-GB" : code}" w:bidi="ar-SA"/></w:rPr></w:rPrDefault></w:docDefaults>${style("Normal", "Normal", 10.5, "", false)}${style("Title", "Title", 22, "")}${style("Heading1", "heading 1", 12, `<w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="4" w:space="3" w:color="B9A06A"/></w:pBdr><w:outlineLvl w:val="0"/></w:pPr>`)}${style("Heading2", "heading 2", 11, '<w:pPr><w:keepNext/><w:outlineLvl w:val="1"/></w:pPr>')}</w:styles>`],
    ["word/numbering.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="340" w:hanging="227"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`],
    ["word/document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="964" w:right="1077" w:bottom="964" w:left="1077" w:header="600" w:footer="600" w:gutter="0"/>${rtl ? "<w:bidi/>" : ""}</w:sectPr></w:body></w:document>`],
  ];
  return new Blob([zip(files)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

const H = {
  en: { profile: "Profile", experience: "Experience", skills: "Skills", education: "Education and certificates", languages: "Languages" },
  fr: { profile: "Profil", experience: "Expérience professionnelle", skills: "Compétences", education: "Formation et certifications", languages: "Langues" },
  ar: { profile: "نبذة مهنية", experience: "الخبرة المهنية", skills: "المهارات", education: "التعليم والشهادات", languages: "اللغات" },
} as const;

/** Whether a kit holds a complete CV (AI kits do; template drafts don't). */
export const hasCv = (d: Draft | null | undefined): boolean => Boolean(d?.experience?.length);

/** The tailored CV for one job, as a Word file. */
export function cvDocx(d: Draft, p: Profile, languageNames: string[]): Blob {
  const { para } = maker(d.lang), h = H[d.lang];
  const contact = [p.location, p.phone, p.email].filter(Boolean).join("  |  ");
  const section = (t: string) => para(t, { style: "Heading1", before: 12, after: 5, keep: true });
  const body = [
    para(p.name, { style: "Title", after: 1 }),
    p.headline ? para([{ t: p.headline, size: 12, color: "6B5A33" }], { after: 2 }) : "",
    contact ? para([{ t: contact, size: 10 }], { after: 4 }) : "",
    section(h.profile), para(d.tailoredSummary, { after: 2 }),
    section(h.experience),
    ...(d.experience ?? []).flatMap((r, i) => [
      para([{ t: r.title, b: true, size: 11 }, ...(r.employer ? [{ t: `, ${r.employer}` }] : [])], { style: "Heading2", before: i ? 8 : 2, after: 0, keep: true }),
      ...(r.dates ? [para([{ t: r.dates, size: 10, color: "6B645B" }], { after: 3, keep: r.bullets.length > 0 })] : []),
      ...r.bullets.map(b => para(b.text, { bullet: true, after: 2 })),
    ]),
    ...(d.skills?.length ? [section(h.skills), para(d.skills.join(d.lang === "ar" ? "، " : ", "))] : []),
    ...(d.education?.length ? [section(h.education), ...d.education.map(e => para(e, { after: 2 }))] : []),
    ...(languageNames.length ? [section(h.languages), para(languageNames.join(d.lang === "ar" ? "، " : ", "))] : []),
  ].join("");
  return pack(body, d.lang, p.name, p.name);
}

/** The cover letter, as a Word file. */
export function letterDocx(d: Draft, p: Profile, job: Job): Blob {
  const { para } = maker(d.lang);
  const contact = [p.phone, p.email].filter(Boolean).join("  |  ");
  const body = [
    para([{ t: p.name, b: true, size: 14 }], { after: 1 }),
    contact ? para([{ t: contact, size: 10 }], { after: 18 }) : "",
    ...d.coverLetter.split(/\n+/).map(t => t.trim()).filter(Boolean).map(t => para(t, { after: 9 })),
  ].join("");
  return pack(body, d.lang, `${p.name}, ${job.title}`, p.name);
}

/** "Sara-Haddad-CV-Emaar.docx": plain letters, so every form accepts it. */
export const fileName = (p: Profile, what: string, job: Job): string =>
  `${[p.name || "CV", what, job.company].join(" ").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 80)}.docx`;
