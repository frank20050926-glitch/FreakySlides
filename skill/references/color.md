# Colour

## Build a small, role-based palette

Do not pick colours by taste alone. Define roles:

| Role | Use | Notes |
|---|---|---|
| `--bg` | page background | usually near-white or near-black, not pure |
| `--fg` | primary text | contrast ≥ 7:1 on `--bg` |
| `--muted` | secondary text | contrast ≥ 4.5:1 |
| `--accent` | one emphasis colour | sparingly — one accent per deck |
| `--line` | rules, borders | low contrast, subtle |
| `--surface` | cards, panels | if used at all |

## Rules

- **One accent.** A second accent must earn its place (e.g. a semantic "warning").
- **Contrast.** Text on background ≥ 4.5:1; large display text ≥ 3:1. Check, do not eyeball.
- **Dark vs light.** Pick one as the base; if you invert for a slide, verify contrast again.
- **Cinematic** may use a near-black base with warm highlights. **Academic** usually light
  base, dark text, one restrained accent.
- **Do not** use default purple-blue gradients, glassmorphism blur, or rainbow palettes.

## OKLCH (recommended)

Define tokens in OKLCH for perceptually even steps:

```css
:root {
  --bg:     oklch(0.97 0.01 90);
  --fg:     oklch(0.18 0.02 260);
  --muted:  oklch(0.45 0.02 260);
  --accent: oklch(0.55 0.16 30);
  --line:   oklch(0.85 0.01 260);
}
```

## Semantic colours (data storytelling)

- Use a diverging or sequential scale only when the data calls for it.
- Do not encode the same meaning with two colours.
- Provide a colour-blind-safe alternative (vary lightness, not only hue).

## Completion criterion

A role-based token set with checked contrast ratios, one accent, and a stated base (dark/light).
