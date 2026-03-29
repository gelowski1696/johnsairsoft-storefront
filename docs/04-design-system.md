# Design system

## Visual character

- Dark graphite foundation
- High-contrast text
- Controlled red accent for CTAs and highlights
- Optional brass/metal accent for premium editorial sections
- Crisp borders and panels instead of soft glassmorphism

## Typography

- Headings: modern geometric/grotesk font
- Body: neutral sans optimized for catalog readability
- Numeric data such as prices and specs should feel stable and legible

## Core components

- header / mega nav
- search drawer or expanded search bar
- category tiles
- product cards
- price block
- stock / availability badge
- add-to-cart module
- trust strip
- FAQ accordion
- store card
- media gallery
- 3D viewer shell
- breadcrumbs
- sticky filter rail

## Product card rules

- Keep cards dense enough for enthusiasts
- Surface product name, price, availability, and key badge(s)
- Keep imagery clean and consistent
- Use micro-motion for hover depth, not gimmicks

## Button rules

- Primary CTA: high contrast with strong focus ring
- Secondary CTA: outlined or tonal
- Destructive or disabled states must be obvious

## Motion rules

- Duration should feel brisk
- Avoid elastic motion on serious commerce flows
- Prefer opacity, transform, and clip-path over layout thrash
- Respect reduced motion settings

## Accessibility rules

- Color contrast must survive the dark theme
- Never encode important product state with color alone
- Focus rings must be visible on dark surfaces
- 3D viewer controls must have accessible labels and keyboard fallback where possible
