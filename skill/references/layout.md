# Layout & Grid

## Stage

- Design on a **1920×1080** stage (16:9). Scale to any viewport with
  `k = min(viewportW / 1920, viewportH / 1080)`.
- Keep all text inside a **safe box**: 112px margin on a 1920 stage (≈ 5.8%).
  Nothing critical within 64px of any edge.

## Grid

- A 12-column grid with a 112px outer margin and 32px gutters is a good default.
- Use **one** grid and keep to it. If a slide breaks the grid, say why.
- Asymmetry is fine and often better than centring everything.

## Composition patterns

| Pattern | When |
|---|---|
| Full-bleed image + text in safe box | Cinematic |
| Split (text \| image) | Classic, Product |
| Grid of equal cells | Portfolio, Data |
| Editorial columns | Editorial |
| Sticky scene + scrolling text | Scrollytelling |
| Big number + caption | Data Storytelling |
| Single centred statement | Quote / section break |

## Density

- **One idea per slide.** If two, split.
- Leave whitespace. A slide can be 60% empty and be better.
- Cap body text at ~40 Chinese characters / ~90 Latin characters per block.
- Lists: max 5 items, each ≤ 1 line.

## Vertical rhythm

- Use a consistent spacing scale (e.g. 8 / 16 / 24 / 32 / 64 / 112).
- Align text blocks to the baseline grid where practical.

## Implementation notes

```css
.stage { position: relative; width: 1920px; height: 1080px;
         transform: scale(var(--k)); transform-origin: top left; }
```

For full-screen viewing, wrap the stage in a centred letterbox so the deck never stretches.

## Completion criterion

A stated grid, a safe box, one message per slide, and density within the limits.
