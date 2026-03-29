# John's Airsoft / Vincent's Hobby Shop Codex Pack

This pack is a working brief for Codex to turn the current johnsairsoft.com storefront into a premium, modern, 3D-enabled ecommerce experience without losing the large catalog, brand/category depth, branch context, or existing shopping flows.

## Recommended strategy

Build a **new headless storefront** and keep the current ecommerce backend operational during Phase 1.

Why this path:
- The live site already behaves like a full catalog store with product archive pages, add-to-cart actions, cart, checkout, account pages, and a deep category tree.
- A headless storefront lets you modernize design, performance, motion, and 3D without blocking on a full commerce replatform.
- 3D should be used as a conversion layer, not as a site-wide rendering burden.

## Suggested stack

- Next.js App Router
- TypeScript
- Tailwind CSS + CSS variables
- Motion for UI motion and micro-interactions
- React Three Fiber for 3D islands and PDP viewers
- WooCommerce Store API for customer-facing catalog/cart/checkout flows
- WooCommerce REST API for authenticated admin-level integrations when needed
- Playwright + Vitest

## Pack contents

- `AGENTS.md` - the durable project rules Codex should follow in the repo
- `.agent/PLANS.md` - planning standard and ExecPlan template
- `.agent/pilot_execplan.example.md` - a filled sample modernization plan
- `docs/` - site audit, IA, tech architecture, 3D brief, SEO migration plan, backlog, success metrics
- `design/tokens.json` - machine-readable design tokens
- `prompts/` - step-by-step Codex prompts in a sensible execution order

## How to use this pack

1. Create a new repository for the storefront rebuild.
2. Copy this pack into the repo root.
3. Add screenshots, logos, product exports, and any existing design assets.
4. Start Codex from the repo root.
5. Use prompts in order, starting with `prompts/00-bootstrap.md`.
6. Keep the active ExecPlan updated after every meaningful chunk of work.

## Delivery phases

### Phase 0 - discovery and plan
- Confirm current backend and data access
- Map the current sitemap and redirects
- Freeze MVP scope

### Phase 1 - foundation
- Scaffold storefront repo
- Global layout, nav, footer, typography, tokens, analytics, SEO shell

### Phase 2 - catalog and content
- Homepage
- Collection pages
- Search, facets, sorting
- Store locator

### Phase 3 - product storytelling
- Product detail page
- 3D viewer on selected flagship SKUs
- Bundles, related items, trust blocks

### Phase 4 - commerce flows
- Cart
- Checkout
- Account shell
- Pickup and branch messaging

### Phase 5 - launch hardening
- Performance budgets
- Accessibility pass
- Redirects and structured data
- QA, analytics, rollout

## Non-goals for MVP

- Full 3D on every page
- Rebuilding the entire backend before validating the new storefront
- Complex personalization before search, PDP, and checkout basics are stable
- Branch-level live inventory unless the source of truth is confirmed

## What good looks like

- The store feels premium, modern, and fast
- Search and filtering are better than the current site, not worse
- Mobile conversion is first-class
- 3D is additive and optional, with graceful fallbacks
- Current URLs, SEO value, and catalog depth are preserved where practical

## Local development

The repo now includes a Next.js App Router scaffold with Tailwind CSS, mocked commerce adapters, route shells, placeholder metadata helpers, and starter tests.

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and adjust any local values you need.
3. Run `npm run dev` to start the storefront at `http://localhost:3000`.
4. Run `npm run lint`, `npm run typecheck`, and `npm run test:unit` before handing work off.
5. Run `npm run test:e2e` when you want to exercise the Playwright smoke test against the local app.

## Scripts

- `npm run dev` starts the Next.js development server.
- `npm run build` builds the production app.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint after syncing generated token CSS.
- `npm run typecheck` runs the TypeScript compiler in no-emit mode.
- `npm run test:unit` runs Vitest unit tests.
- `npm run test:e2e` runs the Playwright smoke test.
- `npm run tokens:sync` regenerates `app/theme.css` from `design/tokens.json`.
