# Typography

## Choose the type from the topic

Do not default to a generic sans. Name the reason.

| Direction | Type strategy |
|---|---|
| Academic / Classic | one humanist sans body + one serif heading, high legibility |
| Cinematic | large display serif or condensed sans, very few sizes, wide letter-spacing on titles |
| Editorial | serif body + sans captions, strong scale contrast, generous leading |
| Swiss | one neutral grotesque, strict grid, all sizes from one scale |
| Japanese minimal | light weight, lots of whitespace, small text, one accent |
| Retro | geometric display + mono captions |
| Luxury | high-contrast serif, thin weights, tracked-out small caps |
| Experimental | one weird display face, restrained elsewhere |
| Futuristic | wide/geometric sans + mono for data |
| Custom accent | one display face only; everything else neutral |

## Scale (for a 1920×1080 stage)

Use a modest, fixed scale — do **not** add sizes ad hoc.

| Role | Size | Weight | Leading |
|---|---|---|---|
| Hero title | 120–160px | 600–700 | 0.95–1.05 |
| Slide title | 64–96px | 600 | 1.05 |
| Section heading | 40–56px | 500–600 | 1.1 |
| Body | 32–40px | 400 | 1.35 |
| Caption / source | 20–24px | 400 | 1.3 |
| Data label | 24–28px | 500 | 1.2 |

**Projection floor:** nothing below 20px on a 1920 stage. Body text should be ≥32px.

## Chinese (Traditional) typesetting

- Font stack: `"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", "Heiti TC", sans-serif`
  — and a serif stack `"Noto Serif TC", "Songti TC", "PMingLiU", serif`.
- Chinese needs more line-height than Latin: **1.5–1.7** for body.
- Avoid justified alignment for Chinese; use `text-align: left` with `text-wrap: pretty`.
- Do not letter-space Chinese. Letter-spacing is for Latin all-caps only.
- One font family is usually enough for Chinese decks; a display face can carry titles.

## Embedding fonts (optional, for exact rendering)

- Do **not** ship a full CJK font (10–20 MB). Either use the system stack, or **subset** the
  font to the characters actually used, base64-inline it, and keep the licence notice.
- Only subset fonts whose licence permits redistribution (e.g. Noto / OFL). Never subset a
  commercial font.

## Completion criterion

A named type scale and a font stack, with a one-line reason each. No unlisted sizes.
