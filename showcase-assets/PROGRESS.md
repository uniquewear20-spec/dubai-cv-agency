# Concept websites: progress

Updated 11 Dec 2026. Branch `showcase-flagship` only; nothing is merged to production without Abdell's approval.

## Image audit (11 Dec 2026)

- Higgsfield library: 597 images (24 Nov to 7 Dec) and 39 videos. Matched to the prompt library by exact prompt text,
  read from the asset list of the Higgsfield website (the connector does not return prompts).
- 240 images come from the website prompt library (23 sites). The unused ones, with site and shot, are listed in
  `image-prompts/_build/generated-unused.tsv` (141 rows).
- 63 images belong to the four sites built from their own prompts (Halo Ridge, TIFAWT, ALBORA, Villa Éclat).
- About 294 images belong to other projects (Eco Surf Club Taghazout, Tower 11, AMINA GLOW, Zenith headshots and
  logos) and are not used here.
- AQRAB (9 of 18 shots) is dropped at Abdell's request (11 Dec).
- No new images were generated and no credits were used for any of the sites below.

## Sites

| Site | Category | Status | Images | Signature |
|---|---|---|---|---|
| Halo Ridge, TIFAWT, HAYRAT, MAWQID, ZILL, ALBORA, Villa Éclat | various | Built (Nov) | own | |
| ORIEL 88, MABSAM, MUSKANA, SHORELINE NO. 9, THAHAB | various | Built (Nov), 10 or 11 sections each | own | |
| HALO RIDGE | Real estate | 8 → 11 sections (11 Dec): availability table, construction timeline, FAQ, en/ar | own | |
| KHAYYAL | Automotive | 9 → 11 sections (11 Dec): three roads, ownership, en/ar | own | |
| KAI 8 | Restaurants | Built 11 Dec | 11 of 13 (two first drafts from 26 Nov left out) | seat booking at the counter |
| THE TIDE TABLE | Restaurants | Built 11 Dec | 9 of 9 | catch board, sunset-timed booking |
| CLOUDLINE | Real estate | Built 11 Dec | 10 of 10 | plots on the ridge, plans |
| MEWS 22 | Real estate | Built 11 Dec | 10 of 10 | facade rooms, stamp duty calculator |
| HOUSE OF SADU | Online shops | Built 11 Dec | 9 of 9 | product sheet, bag, offer code |
| LUMA GOLD | Online shops | Built 11 Dec | 9 of 9 | ring builder priced by weight |
| MIRAGE OPTICS | Online shops | Built 11 Dec | 9 of 9 | try-on hero (lenses traced from the photo, 4 tints, scroll into the lens), lens studio |
| SALON HALA | Beauty | Built 11 Dec | 10 of 10 | booking by service, length and stylist with a live diary |
| SAHRA STABLES ESTATE | Real estate | Built 11 Dec | 11 of 11 | estate pins on the drone photo, house plan |
| SEVEN KNOTS | Travel | Built 11 Dec | 9 of 9 | chart day planner with distance, time and quote |
| TERRAZZO & TEAK | Architecture | Built 11 Dec | 9 of 9 | style quiz → material board, budget estimate |
| ALIGN | Healthcare | Built 11 Dec | 9 of 9 | body-map pain finder → appointment and diary |
| LANTERN CAPITAL | Finance | Built 11 Dec | 8 of 8 | risk profile with illustrative allocation |

All built sites are on the preview, checked on desktop (1500 px) and phone (390 px): no sideways scrolling, working
flows, typecheck and lint clean for every new file.

## What every new site has

Its own name, palette, type pairing, navigation and one signature interaction; 11 to 15 sections; a working business
flow that stops at a concept notice; a concept label, a concept FAQ answer and a footer note; phone layout and
reduced motion. Enquiry forms go to Zenith Dubai through `/api/showcase-enquiry` (slugs added to its list).

## Open

- The new sites are in English; Arabic and French can follow.
- `components/showcase/HaloRidge.tsx` has one older lint error (it sets the language from `?lang=ar` inside an effect); the page works as before.
