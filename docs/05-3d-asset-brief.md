# 3D asset brief

## Goal

Use 3D only where it increases confidence, perceived quality, or conversion.

## Best places to use 3D

- Homepage hero scene
- Featured category campaign pages
- Product detail pages for flagship or high-interest items
- Optional 360 or exploded view modules for complex products

## Avoid using 3D for

- Every product card in listing pages
- Checkout or account flows
- Core navigation controls
- Pages where the user intent is speed over exploration

## Asset spec

- Preferred format: GLB
- Keep models lightweight and compressed
- Use sensible texture limits
- Prepare a poster image fallback for every model
- Support a non-WebGL fallback path

## Viewer UX

- Lazy load when in view or when the user opens the 3D tab
- Show a loading state
- Support rotate/zoom reset controls where helpful
- Keep the add-to-cart controls outside the viewer, never inside it

## Mobile rules

- Default to poster-first with opt-in 3D on mobile
- Avoid auto-rotation by default
- Do not let the canvas push core commerce actions below the fold unnecessarily

## Production rule

If a model is not good enough, use premium photography or a 360 image sequence instead of forcing weak 3D into the experience.
