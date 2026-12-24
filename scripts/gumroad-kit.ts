// scripts/gumroad-kit.ts — the texts for the four products on Gumroad, written from the same lists as the website, so the
// two can't promise different things. It changes nothing on Gumroad: it writes files to copy from.
//   npx tsx scripts/gumroad-kit.ts <folder>
import { mkdirSync, writeFileSync } from "node:fs";
import { aedToUsd } from "../lib/checkout/catalog";
import { PER_DAY, PLANS, RETURN_SHARE, VERSIONS, nApps, nDays, pace } from "../lib/offer/plans";
import { PACKAGES, packagePrice, type PackageDef } from "../lib/packages";

const OUT = process.argv[2] ?? "gumroad-kit";
const share = `one in ${["", "", "two", "three", "four", "five"][Math.round(1 / RETURN_SHARE)] ?? Math.round(1 / RETURN_SHARE)}`;
const li = (x: string[]) => `<ul>${x.map(i => `<li>${i}</li>`).join("")}</ul>`;
const lower = (s: string) => (/^(LinkedIn|AI|CV|ATS)\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** What the product page says. */
function page(p: PackageDef): string {
  const plan = PLANS[p.key], apps = nApps(plan.applications).en, days = nDays(plan.days).en;
  return [
    `<p><strong>${p.outcome.en}</strong></p>`, `<p>${p.line.en}</p>`, `<p>${p.who.en}</p>`,
    `<h3>Written and designed for you</h3>`, li(p.made.map(m => m.en)),
    ...(p.prepare ? [`<h3>Before the interview</h3>`, li([p.prepare.en])] : []),
    `<h3>The AI job agent</h3>`, li([
      `<strong>${apps} over ${days}</strong>, counted from the day you first open the agent${plan.applications > 10 ? `: about ${pace(plan)} a week if you spread them out` : ""}.`,
      `One AI application is a complete CV and a cover letter, written for one job you choose from your own experience, in up to ${VERSIONS} versions. You read and approve each one.`,
      `The agent searches public job sources, ranks every listing against your CV and keeps track of what you sent. Up to ${PER_DAY} applications a day.`,
      `When a listing gives an email address, we send your application for you once you approve it. On an employer's own website you send it yourself, with your files and answers ready to paste.`,
      `If a job closes before you apply, that application comes back to you, for up to ${share} of your package.`,
    ]),
    ...(p.ebook ? [`<p><strong>Also included:</strong> The Global Horizon, our ebook about a career across countries (PDF).</p>`] : []),
    `<h3>After you pay</h3>`,
    `<ol><li>Open the agent at zenithdubaicv.com/agent with the license key in your receipt.</li><li>Send your brief at zenithdubaicv.com/order/brief with your Gumroad order number: your current CV and the roles and countries you want.</li><li>Your first draft arrives within 48 hours of your complete brief.${p.key === "foundation" ? "" : " LinkedIn work and sessions follow on dates we agree."}</li><li>Ask for as many changes as you need for 30 days after delivery, within your brief.</li></ol>`,
    `<h3>Good to know</h3>`, li([
      `Not in this package: ${lower(p.not.en)}.`,
      `The agent doesn't fill in employers' forms or job-board applications for you, and nobody can promise interviews or a job.`,
      `One payment, no subscription. Full refund if you ask within 7 days of purchase.`,
      `CVs are written in the language you need. Questions: info@zenithdubaicv.com`,
    ]),
  ].join("\n");
}

/** What the buyer sees after paying, above the license key. */
const after = (p: PackageDef) => [
  `<p><strong>Thank you. Two things to do now:</strong></p>`,
  `<ol><li><a href="https://zenithdubaicv.com/agent/">Open the AI job agent</a> and enter the license key below. Your ${PLANS[p.key].days} days start when you first open it, so you can wait for your new CV if you prefer.</li><li><a href="https://zenithdubaicv.com/order/brief/">Send your brief</a> with your order number from the receipt. Your first draft arrives within 48 hours of your complete brief.</li></ol>`,
  `<p>Questions: info@zenithdubaicv.com</p>`,
].join("\n");

mkdirSync(OUT, { recursive: true });
const kit = PACKAGES.map(p => ({
  key: p.key, slug: p.slug, name: p.name.en, url: p.gumroadUrl, usd: aedToUsd(packagePrice(p.key)), aed: packagePrice(p.key), outcome: p.outcome.en, made: p.made.map(m => m.en), prepare: p.prepare?.en ?? null, recommended: Boolean(p.recommended),
  applications: PLANS[p.key].applications, days: PLANS[p.key].days, summary: `${nApps(PLANS[p.key].applications).en} over ${nDays(PLANS[p.key].days).en}`, licenseKeys: Boolean(p.gumroadProductId), page: page(p), after: after(p),
}));
writeFileSync(`${OUT}/kit.json`, JSON.stringify(kit, null, 1));
for (const k of kit) writeFileSync(`${OUT}/${k.slug}.html`, `${k.page}\n\n<!-- after the purchase -->\n${k.after}\n`);
console.log(kit.map(k => `${k.name}: US$${k.usd}, ${k.summary}${k.licenseKeys ? "" : ", license keys still off"}`).join("\n"));
