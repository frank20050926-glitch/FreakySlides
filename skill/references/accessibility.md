# Accessibility

A presentation is read by people at the back of a room, on phones, with screen readers,
with reduced motion, with colour-blindness. Design for all of them.

## Minimum bar

- **Contrast:** body text ≥ 4.5:1, large text (≥ 24px) ≥ 3:1, checked not eyeballed.
- **Keyboard:** every slide reachable by `←/→`, `Space`, `PgUp/PgDn`, `Home/End`.
- **Focus visible:** a visible focus ring on any interactive control.
- **Motion:** `prefers-reduced-motion` respected (snap, no animation).
- **Structure:** one `<h1>` per slide or a clear heading order; `<section>` per slide.
- **Alt text:** every meaningful image has `alt`; decorative art has `alt=""`.
- **Hidden means hidden:** off-screen slides get `hidden` + `aria-hidden="true"` so screen
  readers and keyboard agree.

## Language and type

- Set `lang="zh-Hant"` (or the deck's real language) on `<html>`.
- Body text ≥ 32px on a 1920 stage so it reads from the back of a room.
- No text over a busy image without a scrim or solid backing.
- Do not convey meaning by colour alone — pair with text or shape.

## Keyboard map (reference implementation)

| Key | Action |
|---|---|
| `→` `Space` `PgDn` | next slide |
| `←` `PgUp` | previous slide |
| `Home` / `End` | first / last slide |
| `F` | fullscreen |
| `P` | presenter mode (notes) |
| `Esc` | exit fullscreen / close notes |

## Presenter mode

- Notes are separate from the slide content; they never appear in fullscreen.
- Toggle with `P`; the notes panel is readable at arm's length.
- Include a timer/elapsed indicator if the deck has a time budget.

## Mobile / small screens

- The 16:9 stage scales down; do not reflow the layout.
- Keep a minimum readable size; if the deck is too dense for a phone, say so in the README
  rather than pretending it is readable.

## Completion criterion

Contrast checked, keyboard path complete, reduced motion respected, hidden slides
`aria-hidden`, images have `alt`, `lang` set.
