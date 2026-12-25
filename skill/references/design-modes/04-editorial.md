# Design Mode 4 — Editorial Design

**For:** literature, art history, cultural criticism.
**Art style tendency:** Editorial. Serif body, strong scale contrast, grid as a frame.
**Not:** a magazine template with lorem ipsum.

## Principles

- The page is a composed *spread*: typography does the work, images are placed with intent.
- Hierarchy through **size and weight**, not colour.
- Asymmetry and white space are tools; centring everything is lazy.
- One pull-quote can be the whole slide.

## Layout

- 12-column grid; a wide outer margin; text in 6–8 columns, image in the rest.
- Display title 96–140px; deck/subtitle small caps; body serif 32–36px, leading 1.5–1.7.
- Big quotation: 48–72px serif, hanging indent or large quote mark.
- Caption + source in 20–24px italic.

## Type & colour

- Serif body (Noto Serif TC / Georgia) + grotesque caps for labels.
- Paper-like light base, ink text, one editorial accent (rust, oxblood, ink blue).
- No drop shadows, no rounded cards.

## Motion

- **None–Subtle**: page-like transitions (a short fade), no bouncy motion.
- If scrollytelling, scenes advance by column like turning a page.

## Technology

- Vanilla HTML/CSS; grid + `clamp()` type scale.
- SVG rules/hairlines for the editorial frame.

## Common mistakes

- Mixing three serif families.
- Using colour to create hierarchy instead of scale.
- Centred paragraphs (ragged right is better).

## Acceptance

Serif body, stated grid, hierarchy by scale/weight, one accent, little or no motion.
