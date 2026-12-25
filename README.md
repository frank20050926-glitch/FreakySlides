# FreakySlides

**Design freely. Present anywhere.**

An open-source AI presentation design system: a portable Agent Skill that turns a report
brief into a designed, self-contained HTML presentation — plus a website that teaches,
demonstrates and configures it.

> 「它拯救了我無數個北藝大的夜晚。」

## What's inside

```
skill/       Master Skill — SKILL.md, references, scripts, starter deck
workflows/   Quick / Pro / Studio production modes
examples/    8 working design-mode demos (open in any browser)
resources/   Open-source resource database (licences verified)
tests/       Playwright QA harness for decks
docs/        Development records
```

## Try a demo (no install)

Open any file in `examples/` directly in a browser:
`01-classic.html` · `02-cinematic.html` · `03-scrollytelling.html` · `04-editorial.html` ·
`05-data-storytelling.html` · `06-product-keynote.html` · `07-creative-portfolio.html` ·
`08-interactive-experience.html`

Controls: `←/→` or `Space` to move, `F` fullscreen, `P` speaker notes.

## Use the Skill

1. Download `freakyslides-skill-v1.0.0-beta.1.zip` from Releases (or the `skill/` folder).
2. In Claude / ChatGPT / Claude Code / Codex / Hermes, upload or install `skill/SKILL.md`.
3. Paste your brief — topic, minutes, audience, format — and say "follow the FreakySlides
   workflow".

See `guides/` for per-platform steps.

## Outputs

| Format | Status | Note |
|---|---|---|
| HTML | ✓ | offline, single file, opens from `file://` |
| PDF | ✓ | **image-fidelity** — one rendered image per page, text not selectable |
| PPTX | ✓ | **image-fidelity** — one image per slide, not editable |
| PNG | ✓ | one image per slide |
| Speaker script | ✓ | Markdown from the deck's notes |
| ZIP | ✓ | full skill tree |

Editable PPTX and MP4 are **Planned**.

## Licence

MIT — see `LICENSE`. Third-party licences: `resources/README.md`.
