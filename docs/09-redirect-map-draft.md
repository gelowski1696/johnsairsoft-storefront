# Redirect Map Draft

## Implemented in `next.config.ts`
- `/shop` -> `/collections/airsoft-replicas`
- `/airsoft/shop-by-brand.html` -> `/brands`
- `/airsoft/shop-by-category.html` -> `/collections`
- `/category/airsoft` -> `/collections/airsoft-replicas`
- `/category/stores` -> `/stores`
- `/faq` -> `/support/faq`
- `/contact-us` -> `/support/contact`
- `/my-account` -> `/account`

## Preserved live route families
- `/products/[slug]`
- `/collections/[slug]`
- `/stores/[slug]`
- `/support/[slug]`

## Open mapping work before launch
- Export the current WooCommerce product permalink inventory and confirm every indexed product URL has a one-to-one destination.
- Export current category and tag archives beyond the MVP set, then decide whether they should land on `/collections/[slug]`, `/brands`, or a support page.
- Confirm whether any legacy store-contact or branch-specific landing pages exist outside `/category/stores`.
- Confirm whether query-driven legacy search URLs need explicit redirect handling or should resolve directly on `/search`.
- Produce a final redirect QA sheet that includes source URL, target URL, redirect type, and verification status.

## Known risks
- Product and taxonomy redirects are still incomplete until the legacy URL inventory is exported from production.
- Some current paths may include `.html` variants or mixed-case slugs that are not represented in the MVP mock data yet.
- Search and support routes are now stable, but final redirect coverage still depends on real sitemap and analytics review.
