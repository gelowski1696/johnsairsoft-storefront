# SEO and migration

## Goals

- Preserve existing search visibility where possible
- Avoid losing indexed long-tail category and product pages
- Improve metadata and structured data quality

## Route handling

For every legacy path, decide one of three outcomes:
- keep the exact path
- map to an equivalent new path with a 301 redirect
- intentionally retire with a clear reason

## High-priority legacy routes

- homepage `/`
- `/shop`
- `/airsoft/shop-by-brand.html`
- `/airsoft/shop-by-category.html`
- brand and category archives
- individual product pages
- `/category/stores`
- store detail pages
- `/faq`
- `/contact-us`
- `/my-account`
- `/cart`
- `/checkout`

## Metadata requirements

- unique title per page
- strong meta description
- canonical URL
- open graph data
- breadcrumb schema where applicable

## Structured data targets

- `Product`
- `BreadcrumbList`
- `FAQPage`
- `Organization`
- `LocalBusiness` on store pages

## Redirect rules

- preserve product slugs where feasible
- redirect retired category URLs to the nearest matching collection, not always the homepage
- document every redirect in a reviewable map

## Launch checklist

- crawl old and new route sets
- verify status codes
- verify canonicals
- verify sitemap generation
- verify robots behavior in staging vs production
- verify product schema on a representative sample of PDPs
