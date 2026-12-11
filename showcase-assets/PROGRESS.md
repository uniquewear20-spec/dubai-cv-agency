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

## Sites

| Site | Category | Status | Images |
|---|---|---|---|
| Halo Ridge, TIFAWT, HAYRAT, MAWQID, ZILL, ALBORA, Villa Éclat | various | Built (Nov) | own |
| ORIEL 88, HALO RIDGE, MABSAM, MUSKANA, KHAYYAL, SHORELINE NO. 9, THAHAB | various | Built (Nov), to upgrade: 7 to 10 sections | own |
| KAI 8 | Restaurants | Built 11 Dec | 11 of 13 (two first drafts from 26 Nov left out) |
| THE TIDE TABLE | Restaurants | Built 11 Dec | 9 of 9 |
| CLOUDLINE | Real estate | Built 11 Dec | 10 of 10 |
| MEWS 22 | Real estate | Built 11 Dec | 10 of 10 |
| HOUSE OF SADU | Online shops | Built 11 Dec | 9 of 9 |
| LUMA GOLD, MIRAGE OPTICS, SALON HALA, SAHRA STABLES, SEVEN KNOTS | | Batch 2, next | ready |
| TERRAZZO & TEAK, ALIGN, LANTERN CAPITAL | | Batch 3 | ready |

## What every new site has

Its own name, palette, type pairing, navigation and one signature interaction; 11 to 14 sections; a working business
flow that stops at a concept notice; a concept label, a concept FAQ answer and a footer note; phone layout and
reduced motion. Enquiry forms go to Zenith Dubai through `/api/showcase-enquiry` (slugs added to its list).
