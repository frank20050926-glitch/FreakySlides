# Design Mode 3 — Scrollytelling

**For:** history, culture, issue and person narratives.
**Art style tendency:** Editorial / Cinematic hybrid. One story, scrolled.
**Not:** a long page of cards.

## Principles

- One pinned stage; content advances as you scroll. State is a pure function of progress.
- Each scene has one moment: a frame changes, a line appears, a number counts.
- Back-scrolling reverses exactly. Mid-scroll is a valid frame.
- Do not use CSS `scroll-snap-type`; it fights custom snapping and trackpad inertia.

## Layout

- Pinned stage 16:9; media full-bleed `cover`; text inside the safe box.
- Scene transitions on a progress ramp (`p` maps to opacity/clip/transform).
- A small progress indicator (scene count) is allowed; no footer essay, no timecode.

## Type & colour

- One display face for scene titles; body ≥ 32px.
- Palette from the subject; dark base for cinematic, light for editorial.
- Scrim behind text over media.

## Motion

- **Full**. Progress-driven: `paint(p)` every frame.
- Damped follow (`1 - exp(-dt/65)`) then snap after ~270ms idle.
- Reduced motion: snap to whole scenes, no smoothing.
- Video: loop muted; pause when its scene is not active.

## Technology

- Vanilla: scroll container, `requestAnimationFrame`, one `paint(p)` function.
- `go(n)` with a token to cancel an in-flight animation.
- Keyboard: arrows step scenes; `M` toggles presented/browse mode.

## Common mistakes

- Timer-driven animation instead of scroll-driven.
- Text that can be read but scrolls past too fast.
- Too many scenes in a short report; keep to 2–4 minutes.

## Acceptance

Pinned stage, progress-driven paint, reverse works, reduced-motion snaps, silent video,
scenes ≤ report length.
