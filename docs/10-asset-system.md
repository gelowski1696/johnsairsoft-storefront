# Asset System

## Source of truth
- Static site assets remain in `public/assets/`.
- The application-level registry lives in `lib/assets/asset-map.ts`.
- UI components should consume curated entries from the asset map instead of hardcoding asset paths.

## Categories
- `logo`: brand marks and lockups
- `banner`: homepage, campaign, and merchandising banners
- `product`: catalog cards, PDP galleries, and future 3D poster frames
- `store`: store card previews and store detail galleries
- `icon`: lightweight utility imagery such as loaders
- `trust`: payment, shipping, award, and service reassurance graphics

## Current mapping
- `siteAssets.branding.primaryLogo`: navbar and brand lockups
- `siteAssets.hero.primaryBanner`: homepage hero poster fallback
- `siteAssets.catalog.productCardRotation`: local product-card image rotation for mocked catalog items
- `siteAssets.products.*`: PDP-ready image sets, including a poster slot reserved for future 3D
- `siteAssets.stores.*`: store card images and multi-image store galleries

## 3D readiness
- PDP media keeps a dedicated `viewerPoster` slot in the asset map.
- Future GLB or USDZ assets can be introduced next to the poster mapping without changing the component API.
- Core shopping actions remain outside any future interactive viewer.

## File structure
- `public/assets/2021/*`: logos, store photos, trust/support graphics
- `public/assets/2022-2024/*`: banners and campaign assets
- `public/assets/2026/01/*`: product gallery imagery
- `public/assets/2026/03/*`: newer promotional banners
- `lib/assets/asset-map.ts`: typed registry and curated storefront mappings
