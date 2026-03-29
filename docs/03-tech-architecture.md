# Technical architecture

## Recommendation

Use a **headless storefront architecture**.

- Keep the current store backend operational during the first release.
- Build a new Next.js storefront on top of the existing commerce data.
- Use WooCommerce Store API for storefront product, cart, and checkout flows.
- Use authenticated WooCommerce REST API only where admin-level operations are needed.

## Why this is the best fit

The current site already behaves like an established ecommerce catalog with search, archive pages, cart, checkout, account pages, and a deep taxonomy. Rebuilding the frontend separately is the fastest path to a visibly modern experience while limiting migration risk.

## Proposed application shape

### Frontend
- Next.js App Router
- Route-level data fetching
- Streaming-friendly layouts where useful
- Metadata per route

### UI and motion
- Tailwind CSS for layout and tokens
- Motion for interaction and page transitions
- React Three Fiber for selected 3D experiences

### Commerce adapter layer
Create a clear adapter boundary so the app can start with mocked data and then switch to live store data.

Suggested modules:
- `lib/commerce/products.ts`
- `lib/commerce/collections.ts`
- `lib/commerce/cart.ts`
- `lib/commerce/checkout.ts`
- `lib/commerce/account.ts`
- `lib/commerce/stores.ts`

### Search and filtering
Phase 1:
- use native backend collection and attribute endpoints if they are sufficient

Phase 2 if needed:
- introduce a dedicated search index for better relevance, synonyms, typo tolerance, and merchandising

### 3D media pipeline
- Author or export product models as GLB
- Compress textures and meshes before shipping
- Host media on a CDN
- Lazy load viewers only when visible or requested
- Provide static poster fallback for every model

## Suggested route map

- `/`
- `/collections/[slug]`
- `/brands/[slug]`
- `/products/[slug]`
- `/search`
- `/stores`
- `/stores/[slug]`
- `/cart`
- `/checkout`
- `/account`
- `/support/[slug]`

## Data strategy

- Treat backend product data as source of truth for title, price, stock-facing fields, categories, images, and variants.
- Keep design-layer merchandising in the frontend or a CMS layer if later introduced.
- Do not hardcode category structures that are likely to change.

## Performance strategy

- Server-render catalog and PDP content where practical
- Lazy load non-critical motion and 3D
- Use responsive images and explicit sizes
- Defer heavy scripts
- Treat mobile as the default performance budget

## Testing strategy

- Unit tests for mappers, utilities, and adapters
- Playwright flows for homepage, collection, PDP, add-to-cart, checkout entry, and store locator
- Visual QA on small, medium, and large breakpoints

## Observability

Instrument at minimum:
- search submit
- filter usage
- PDP media interaction
- 3D viewer open/use
- add to cart
- checkout start
- store pickup clicks
- store directions clicks
