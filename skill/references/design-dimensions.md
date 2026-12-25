# Design Dimensions

Design modes are the *spine*. These dimensions modify it. Choose each explicitly and note
it in the brief — do not leave them to chance.

## 1. Art style

Modern Minimal · Cinematic · Swiss Design · Japanese Minimalism · Editorial · Retro ·
Luxury · Experimental · Futuristic · Academic

Each implies a type and colour tendency; state the tendency you chose and why.

## 2. Colour system

- Base: dark or light.
- One accent (second only if semantic).
- Token roles: `bg`, `fg`, `muted`, `accent`, `line`, `surface`.
- Contrast checked (see `color.md`).

## 3. Typography system

- One display face + one body face max.
- A fixed scale (see `typography.md`); no ad-hoc sizes.
- Chinese: 1.5–1.7 line-height, left-aligned, no letter-spacing.

## 4. Layout & grid

- One grid, stated.
- Safe box: 112px margin on 1920 stage.
- One message per slide; density limits from `layout.md`.

## 5. Navigation

| Option | Feel |
|---|---|
| Slide (click/keys) | Classic, reliable |
| Scroll (continuous) | Scrollytelling |
| Both (slide + scroll) | Best of both, more work |
| Guided (auto-advance) | Keynote-style, risky for talks |

Pick one primary. Keyboard must always work.

## 6. Motion level

None / Subtle / Moderate / Full — see `motion.md`. One level for the deck.

## 7. Media

- Text only · SVG/CSS art · photography (licensed) · video · 3D · charts.
- Report-use video is silent.
- Every asset has a licence or is original.

## 8. Information density

- Sparse (≤ 20 words/slide) · Medium (≤ 60) · Dense (data tables; use sparingly).
- Dense slides need a spoken script so the audience is not reading ahead.

## 9. Delivery

HTML (always) + PDF · PPTX · PNG · script · ZIP · live URL.
State which are **verified** and which are **planned**.

## Completion criterion

Every dimension has a value, a one-line reason, and the record lives in the deck brief.
