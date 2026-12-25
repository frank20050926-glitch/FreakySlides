# Design Mode 8 — Interactive Experience

**For:** teaching, simulation, 3D, technical demos.
**Art style tendency:** Futuristic / Experimental. The interaction *is* the point.
**Not:** a deck that merely *describes* an interaction.

## Principles

- Let the audience **do** the thing: toggle, drag, step, or explore.
- One interaction per slide, with a clear affordance ("drag", "click", "scrub").
- Always provide a static fallback (reduced motion, no JS, or print) that still teaches.
- Explain what to do in ≤ 6 words, on screen.

## Layout

- A control surface (slider, buttons, tabs) + a live stage.
- A short "what to try" prompt near the control.
- A caption that states the takeaway once the user has interacted.

## Type & colour

- Neutral canvas so the interaction reads; one accent for the active control.
- Labels 24–28px; control hit areas ≥ 44px.

## Motion

- **Moderate–Full** but always user-driven; nothing essential should autoplay.
- Reduced motion: static diagram + a "try it" note.

## Technology

- Vanilla JS + SVG/Canvas. Three.js (MIT) optional for 3D; D3 (ISC) for data.
- Keyboard: controls reachable by Tab; Enter/Space activate.
- Pause heavy animation when the slide is off-screen.

## Common mistakes

- A 3D scene with no explanation of what it shows.
- Motion that autoplays and can't be paused.
- Controls too small to click.

## Acceptance

One clear interaction, visible affordance, static fallback, keyboard-reachable, takeaway stated.
