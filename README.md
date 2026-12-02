# Suparmall — landing redesign benchmark

Benchmark snapshot of the **redesigned Suparmall landing page**, rebuilt on the
leboncoin page format (reference screenshots: promo banner, header + dotted
category strip, recent searches, trending tiles, category ad rails, SEO strip,
stacked-link footer) while keeping the Suparmall brand shades.

This repo tracks the landing-redesign code from the Suparmall build. The full
application (workspace, market, vendor, wallet, escrow) lives in the main
workspace; everything the landing page needs to integrate is included here.

## What is inside

| Path | Purpose |
| --- | --- |
| `src/components/landing/landing.tsx` | The redesigned landing page — header, promo banner, recent searches, trending tiles, category ad rails, SEO strip |
| `src/components/landing/data.ts` | Category taxonomy, curated holiday stays + cars (verified Pexels photos), trending tile specs, fallback listings |
| `src/components/landing/landing-footer.tsx` | leboncoin-style stacked-link footer with popular locations and legal bar |
| `src/app/page.tsx` | App entry — hosts the landing and the workspace shell it navigates into |
| `src/app/layout.tsx` | Root layout and metadata |
| `src/app/globals.css` | The Suparmall brand system — leaf green ramp, brand brown ramp, chili danger ramp, chrome and card surfaces |

## Format mapping (leboncoin → Suparmall)

| leboncoin | Suparmall |
| --- | --- |
| Orange promo banner "Now is the time to sell" | Peach `brand-50` banner with wavy `brand-100/200` blobs and a green leaf accent |
| Orange "Post an ad" pill | `brand-500` brown-orange pill (header + banner) |
| White header: logo, search pill, 4 icon actions | `leaf-700` wordmark, rounded search pill with `brand-500` search button, My searches / Favourites / Messages / Log in |
| Dotted category strip + "Great deals!" | Same strip: Property · Vehicles · Professional equipment · Jobs · Fashion · Home & Garden · Family · Electronics · Hobbies · Animals · Others · **Great deals!** in `brand-500` |
| Recent research cards | Removable "Recent searches" cards |
| Trending right now photo tiles | Photo tiles whose covers come straight from the live catalog feed |
| "Currently on leboncoin" ad rails | "Currently on Suparmall": TV, audio & photo · Seasonal rentals & holiday stays · Fashion & shoes · Furniture & home · Beauty picks · Cars & motors |
| Ad card anatomy (seller avatar, rating, photo, heart, price, delivery from, location + time) | Same anatomy with real catalog products: seller avatar + shop name, deterministic rating, Pexels cover, heart toggle, "Delivery from KSh …" via the delivery fee matrix, town + posting time |
| Cars rail with green prices + "Pro" badges | Same: `leaf-700` prices and bordered Pro badges |
| Footer of stacked category link groups | Same, plus a popular-locations strip and the Suparmall family / social / legal bar |

## Brand shades (kept from Suparmall)

- **leaf (green)** `#eef9eb #cdedc4 #ace29d #8bd675 #6aca4e #50b135 #3e8a29 #2c621d #1b3b12 #091406` — wordmark, prices on motors/stays, hover states, canvas accents
- **brand (brown-orange)** `#fcf1e9 #f6d4bc #f0b78f #ea9a62 #e37e35 #ca641c #9d4e15 #70380f #432109 #160b03` — every "Post an ad" CTA, search button, rating stars, "Great deals!", banner wash
- **chili (danger)** — favourite-heart active state
- Mint canvas `#f1f6ee`, deep-green chrome gradient, `card-soft` white cards

## Data

Product rails load one popular page per category from the catalog API
(`/api/market?sort=popular&q=…`) — the same feed the marketplace browses, with
Pexels photo covers already backfilled. Holiday stays and motors are curated
benchmark cards with subject-verified Pexels images. If the API is unreachable
the rails fall back to icon tiles, never blank space.

## Running

```bash
bun install
bun run dev   # http://localhost:3000
```

Requires the standard Suparmall dependency set (Next.js 16, Tailwind CSS 4,
shadcn/ui, Prisma + SQLite) and the shared `src/components/ui` + `src/lib`
modules from the main workspace. Suparmall 2019 – 2026 · A world of
possibilities. One Suparmall.
