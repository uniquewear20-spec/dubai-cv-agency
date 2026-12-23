# Maison Ophrys

The shop and website of Ophrys: twenty-seven gowns, each drawn from one thing in nature.
Built with [Astro](https://astro.build), Preact, GSAP and Lenis. Made to run on Vercel.

## Run it

```
npm install
npm run dev        # http://localhost:4321
npm run build      # the finished site
npm test           # order rules, prices, catalogue, contrast
npm run check      # types
```

You need Node 22 or newer. The first run downloads the pictures by itself.

## Two ways to build it

**As its own shop** (`npm run build`). It has its own server for orders, letters and payment. Put this folder in a project of its own on Vercel.

**As one of Zenith Dubai's concept websites** (`npm run zenith`, from `sites/ophrys` in Zenith's repository). It becomes plain pages that live at `/showcase/ophrys/`. Every page says that the house is fictional, the checkout stops before anything is ordered, and messages go to Zenith through `/api/showcase-enquiry`. The pages land in `sites/ophrys/built` and the scripts, fonts and icons in `public/showcase/ophrys`. Commit both. The switch is one variable, `PUBLIC_CONCEPT`, read in `src/lib/concept.ts`.

## Before you open

1. **Contact, delivery, currency, sizes:** `src/data/house.ts`. Anything left empty is hidden on the site.
2. **Prices:** each gown is one file in `src/content/gowns`. Change `price: null` to a number, and that gown shows a price and can be paid online. Give the delivery options a price in `house.ts` too: online payment opens only when both are known.
3. **Cloth, lead times, availability:** in the same gown files. The cloths are design intentions. Check each one with your atelier before you sell it.
4. **Legal texts:** `src/pages/services.astro` covers ordering, delivery, changes and privacy in plain words. Have a lawyer in your country add your company details and your terms of sale and return.
5. **Keys:** copy the names from `.env.example` into Vercel, under Settings, Environment Variables.
6. **Opening day:** set `PUBLIC_SITE_URL` to your address and `PUBLIC_LAUNCHED` to `true`. Until then search engines are asked to stay away.

## What each key switches on

| Part of the site | Keys | Without them |
| --- | --- | --- |
| Orders and enquiries by email | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` | The form checks itself, then says that nothing was sent |
| Newsletter | `RESEND_API_KEY`, `RESEND_AUDIENCE_ID` | Says that the address was not saved |
| Order book | `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Orders are only emailed |
| Card and PayPal payment | `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, plus email and the order book | The gown is ordered without payment, and you answer with a price |

PayPal starts in its sandbox. Set `PAYPAL_LIVE=true` to take real money. PayPal does not accept AED, SAR or MAD, so the house currency is the euro.

## Add a gown

1. Copy a file in `src/content/gowns` and change it. The file name becomes the address: `lunaria.md` is `/gowns/lunaria`.
2. Put its pictures in `public/media/lunaria` and list them in `src/data/media.json`. `front` is needed; `back`, `bodice`, `cloth` and `hem` are shown when they exist. Until a picture exists, the site shows the house mark.
3. That is all. The shop, filters, search, collection page, nature page, sitemap and home page pick it up.

`composition` sets how its page is laid out: `portrait`, `panorama`, `strip` or `mirror`. `theme` sets its colours.

## The opening

Five gowns take turns on a dark stage, each in front of the living thing it was drawn from. `src/data/stage.ts` says which five, in which order, and how each one moves. Their cut-outs are in `public/stage`, with their measurements in `src/data/stage.json`; the drawing itself is in `src/scripts/stage`.

On a slow line a still picture of the first gown is there first (`still-wide`, `still-tall`) and the stage takes its place when it is ready. On a machine that can't draw it, without scripts, or for someone who saves data, the still picture stays. `social.jpg` is the picture that shows when somebody shares a link. For a visitor who asked for less motion, the gowns stand still and change only when chosen.

## Where things are

```
src/content/gowns     one file per gown: facts, price, story
src/data              the house, the five collections, the home page, the picture list
src/pages             every page
src/api               the addresses the forms post to, only in the shop's own build
src/components        what pages are built from
src/lib/order.ts      the rules of an order, used by the browser and the server
src/lib/server        email, order book, PayPal, protection against abuse
src/scripts           the opening, menu, motion, filters, zoom
src/styles            one file per part of the site
public/brand          the logo as SVG: wordmark, mark and lockups, for light and dark grounds
```

## Pictures

Every picture is an AI-generated design rendering, and the site says so on each gown's page and on the Maison page. Replace them with photographs as the gowns are made: same file names, same sizes.

They are kept in one archive online, listed in `src/data/media-source.json`, and unpacked into `public/media` by `npm run media`. In Zenith's repository the website unpacks the same archive when it is built, and `spare` holds a smaller copy of each picture in case the archive can't be reached.

## Fonts

Noto Serif Display, Newsreader and Hanken Grotesk, all under the SIL Open Font License, cut down to the letters the site uses (Latin, with French, Spanish, Portuguese, Italian and German accents).
