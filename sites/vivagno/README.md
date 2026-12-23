# Vivagno

A concept menswear house by Zenith Dubai: 41 pieces in 120 colourways, eight collections, a shop, a bag and a test checkout.
It lives at `/showcase/vivagno/` and is listed on `/websites/`.

The site is made in a project of its own (Astro). This folder holds the finished result:

- `built/`: its 62 pages, served by `app/showcase/vivagno/[[...page]]/route.ts`
- `pictures.json`: the 1,239 photographs those pages use
- `archive.json`: where the photographs wait online, with their checksum. A build fetches the archive once, keeps it in the build cache and unpacks it (`lib/showcase/vivagno-pictures.ts`). Don't delete `vivagno-photos-final-2.zip` from the Higgsfield library.
- `public/showcase/vivagno/`: its scripts, styles, fonts (Linden Hill and Hanken Grotesk, SIL Open Font License) and icon

To bring in a new version, build the Vivagno project and run:

    node sites/vivagno/scripts/to-zenith.mjs <its dist folder>

The script moves every address under `/showcase/vivagno/`, removes the search-engine data about offers, and marks every page as a
concept. If the photographs changed, put the new archive's address and checksum in `archive.json`.

Payments, the newsletter and the contact address are not connected: checkout ends in a clearly marked test order.
