# AGENTS.md

## Mission

Build a modern, premium, mobile-first ecommerce storefront for John's Airsoft / Vincent's Hobby Shop.
Preserve the strengths of the current store: broad catalog coverage, strong brand/category navigation, searchability, cart/checkout flows, and local store presence.

## Product principles

- Catalog first. Do not sacrifice findability for visual flair.
- 3D is a premium layer, not a dependency for core shopping tasks.
- Every key journey must work without WebGL.
- Preserve Philippine peso pricing and local branch context.
- Keep page loads light, especially on mobile.
- Prefer progressive enhancement over fragile all-at-once effects.
- Build for accessibility: keyboard support, focus states, semantic structure, and reduced-motion fallbacks.
- Keep product, collection, brand, and store pages indexable.

## Default technical direction

- Frontend: Next.js App Router + TypeScript
- Styling: Tailwind CSS + CSS variables from `design/tokens.json`
- Motion: Motion for UI animation
- 3D: React Three Fiber, lazy loaded, only on designated experiences
- Commerce integration: prefer WooCommerce Store API for customer-facing flows
- Testing: Vitest for units, Playwright for key user journeys

## 3D rules

- Use 3D in hero sections, campaign pages, and selected product detail pages.
- Never gate price, stock, variant selection, or add-to-cart behind 3D.
- Provide poster image fallbacks for all 3D canvases.
- Respect `prefers-reduced-motion` and low-power/mobile contexts.
- Keep first-load 3D assets compressed and lazy loaded.

## SEO and migration rules

- Preserve existing slugs where practical.
- Add redirects for any replaced legacy paths.
- Include structured data on Product, Breadcrumb, FAQ, and LocalBusiness pages where applicable.
- Do not ship pages with duplicate titles, empty metadata, or broken canonical tags.

## Commerce and trust rules

- Surface payment, shipping, pickup, and warranty/trust content clearly.
- Build branch/store messaging into the experience.
- Keep compliance-sensitive messaging configurable rather than hardcoded.
- Do not assume branch-level stock accuracy unless confirmed by backend data.

## Planning rules

- Read `.agent/PLANS.md` before major changes.
- Use an ExecPlan for multi-file or multi-phase work.
- Update the active ExecPlan whenever scope, decisions, or risks change.
- Prefer small vertical slices that can be reviewed end-to-end.

## Repo structure target

- `app/` route tree and route-level UI
- `components/` shared UI primitives
- `features/` domain modules such as catalog, product, cart, checkout, stores
- `lib/` adapters, API clients, helpers, analytics
- `content/` static page content, trust blocks, FAQs
- `tests/` unit and end-to-end tests
- `docs/` architecture, migration, and operational documentation

## Definition of done for each feature

- Implemented in code
- Handles loading, empty, and error states
- Mobile responsive
- Accessibility basics covered
- Analytics hooks added where relevant
- Metadata and SEO considered
- Tests added or updated
