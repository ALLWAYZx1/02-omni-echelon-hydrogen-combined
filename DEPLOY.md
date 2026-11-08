# OES Hydrogen — Deployment Gate

This project is intentionally store-free. It has no Shopify Storefront API or Admin API credentials, store binding, checkout domain, or customer-account integration.

## Before deployment

1. Confirm target repository and hosting project ownership.
2. Keep the existing Next.js production deployment available as rollback.
3. Review the full emitted CSP header against the baseline documented in MIGRATION-CUTOVER.md.
4. Confirm G-P5TQMTZZTV is the only analytics property configured in application source.
5. Run clean npm ci, npm run typecheck, and npm run build.
6. Verify SSR status 200, metadata, JSON-LD, eight catalog markers, six media embeds, mission links, and the correct label email.
7. PREZZURE performs deployed desktop/mobile render, media playback, analytics, CSP, and external-link QA.

## Cutover

- SOUNDWAVE owns merge approval, production deployment, and DNS/cutover decisions.
- Do not deploy, change DNS, or remove the current Next.js production target as part of this build.
- Keep the existing Next.js production deployment as rollback until the Hydrogen face is accepted.

## Notes

Missing Shopify commerce routes are intentional because OES is a store-free label site.
