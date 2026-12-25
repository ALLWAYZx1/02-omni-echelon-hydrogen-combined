# Omni Echelon Sounds — Hydrogen

Independent, store-free Hydrogen home for the Omni Echelon Sounds labelverse.

## Scaffold provenance

The Hydrogen runtime/configuration pattern follows the verified Building Dreams Phase-1 scaffold baseline (ALLWAYZx1/building-dreams-hydrogen, main 55d1a86af3a52ffe427b55b2371f29390291b6bd), because the master template repository was verified to contain only its bootstrap marker. OES-specific pages, assets, metadata, and copy are authored for this project. No Building Dreams brand artwork, feature code, or participant data is included.

The dependency lockfile is based on the verified VOX Chain lockfile at 9b0e9144, with only the package identity changed.

## Runtime baseline

- Shopify Hydrogen: ^2026.10.3
- React / React DOM: 19.3.1 / 19.3.1
- React Router / React Router DOM: 8.5.5 / undefined
- Vite: ^8.4.2
- Node.js: 22 (GitHub Actions CI)
- No Shopify Storefront API or Admin API binding
- No shop ID, checkout domain, store token, or store credentials

## Preserved OES content

- THE SIGNAL visual identity and motion language
- Eight-track selected catalog
- Apple Music, Spotify, and SoundCloud players (SoundCloud autoplay OFF)
- Next Music Star feature and both YouTube embeds
- Shift Unleashed podcast
- Four artist-development services and contact pathways
- Existing external merch references without hardcoded prices
- Building Dreams mission section and external link as present on the live OES page
- OES GA4 property G-P5TQMTZZTV
- Organization / WebSite JSON-LD, Open Graph, Twitter metadata, robots.txt, and sitemap.xml

## Store-free architecture

Hydrogen's build/runtime and React Router SSR are used without initializing a Shopify Storefront client. OES is a label and media site, not a Shopify storefront. Merch cards link to existing external destinations; they do not create a store binding.

## Local development

~~~bash
npm ci
npm run dev
~~~

No Shopify credentials or runtime environment variables are required.

## Validation

~~~bash
npm ci
npm run typecheck
npm run build
npm run preview
~~~

The Hydrogen preset may note that standard Shopify commerce routes are absent. This is intentional: no product, cart, checkout, or customer-account surface is exposed.

## Production deployment

- Production host: Vercel project `omni-echelon-hydrogen`.
- Production domain: https://omniechelonsounds.com
- Production branch: `main`.
- The connected Vercel project currently has a READY production deployment on the same commit as this repository's `main`.
- The old Render mirror returns HTTP 404 and is not the production route.
- The original Next.js Vercel project remains a legacy duplicate; the Hydrogen project currently owns the production domain.
- Vercel's Git integration handles production deployments. This repository has no separate deployment workflow and no Vercel credential is committed.

Merges to `main` are production-release events. Review and approve them before merging.

## Combined app on Vercel

The original label page is represented in the Hydrogen home route. Vercel
builds (`VERCEL=1`) use the Vercel React Router preset and Node SSR; local
development retains Hydrogen / mini-oxygen. Use `npm ci --include=dev`,
`npm run build`, and automatic output-directory detection on Vercel.

The missing `/logo.png` is restored byte-for-byte from the original site's
current `public/logo.png` (SHA-256 `951cc617c1e254337c1d087a55fc48c0a8a297f04fa6bb8a12c14c5d8c2ae5d5`).
It is the existing live-site asset, not the previously requested transparent
master, which is still unavailable. The original Speed Insights integration
is carried over using its React component. GA4 remains G-P5TQMTZZTV.

The earlier deliberate Hydrogen changes remain: merch is display-only with
no hardcoded prices or WRA product links; contact uses the existing Hydrogen
`label@omniechelonsounds.com` address. The original Next.js repository,
project, and custom domain are not changed by this combination.

Verify both hosting modes:

```bash
VERCEL=1 npm run build
VERCEL=1 npm run typecheck
npm run build
npm run typecheck
```
