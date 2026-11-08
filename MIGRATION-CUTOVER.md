# Omni Echelon Sounds — Hydrogen Migration

## Architecture
- Independent, store-free Hydrogen application.
- Shopify Hydrogen 2026.4.8, React 18.3.1, React Router 7.18.5.
- No Storefront API token, Admin API token, shop ID, checkout domain, or Shopify store binding.
- Analytics retained: GA4 property G-P5TQMTZZTV.
- Production source of truth remains the existing Next.js deployment until an owner-approved cutover.

## Preserved content
- THE SIGNAL visual direction, cinematic typography, starfield, gold/orange palette, motion ticker, equalizer details.
- Eight selected catalog titles.
- Apple Music album embed, Spotify artist embed, SoundCloud track embed (autoplay OFF).
- Next Music Star feature.
- Both YouTube embeds.
- Shift Unleashed Spotify podcast.
- Four artist development services and inquiry calls to action.
- Four existing external merch references, with no hardcoded prices.
- About / Core Signal section.
- Building Dreams mission link and five-pillar explainer.
- Instagram, SoundCloud, YouTube and label email contact routes.

## Screenshot-parity checklist for PREZZURE
- Header logo, navigation, and DM CTA at desktop and mobile widths.
- Hero wordmark, live indicator, intro copy, role labels, and ticker.
- Apple Music + Spotify player cards and SoundCloud player.
- Four sound identity cards and eight-track catalog list.
- Four service cards and artist inquiry panel.
- Next Music Star feature and both video embeds.
- Shift Unleashed podcast embed.
- Four merch cards and full-collection link.
- About / Core Signal layout.
- Building Dreams five-pillar section and formation disclaimer.
- Contact links and footer.
- Verify embed loading, mobile overflow, sticky header, reduced-motion behavior, and keyboard focus.

## Project-boundary allowlist
The live OES page already contains four external We Rise Above merch links and a Building Dreams mission section/link. Those exact pre-existing outbound references are retained to preserve the live OES page. No WRA storefront code, store binding, IDs, credentials, or Building Dreams application code/artwork/data are imported. No VOX Chain or PREZZURE AI storefront code is included.

## CSP baseline comparison
The Hydrogen template baseline directives were retained:
- base-uri 'self'
- default-src 'self' https://cdn.shopify.com https://shopify.com plus generated nonce
- frame-ancestors 'none'
- style-src 'self' 'unsafe-inline' https://cdn.shopify.com
- connect-src 'self' https://cdn.shopify.com/ https://monorail-edge.shopifysvc.com

Added only required OES integrations:
- script-src: Google Tag Manager
- connect-src: Google Analytics / Google tag measurement endpoints
- img-src: Spotify, SoundCloud, YouTube, and Google Tag Manager measurement pixel hosts
- frame-src: Apple Music, Spotify, SoundCloud, and YouTube

## Cutover / rollback
1. PREZZURE completes deployed visual, route, embed, CSP and analytics QA.
2. SOUNDWAVE reviews and merges the draft PR.
3. SOUNDWAVE controls the Vercel/Oxygen deployment and DNS decision.
4. Keep the current Next.js production deployment available as rollback until Hydrogen is accepted.
5. Verify the live domain, analytics events, embed playback and all external links after cutover.
