# Decisions

## D-01 — DeepSeek Flash: use existing provider, do not switch
- `~/.hermes/config.yaml` defines provider `qwen-beijing` with model key `deepseek-v4.1-flash`
  (base_url Ali Bailian compatible-mode, `enable_thinking: false`), and a `deepseek` fallback
  provider with `deepseek-flash`. No new keys purchased.
- **Decision:** use the already-authorised `deepseek-v4.1-flash` for dev reasoning; do not
  renegotiate model config, do not touch other projects' settings.

## D-02 — No framework for the deck runtime
- Verified: Reveal.js, Slidev, Marp are MIT; GSAP is under its own "Standard No Charge"
  licence (not OSI); Remotion is commercial-gated.
- **Decision:** FreakySlides' own deck runtime is **zero-dependency vanilla HTML/CSS/JS**.
  The skill *may* recommend Reveal/Slidev for users who want them, but the shipped engine
  must open from `file://` with no network and ship under MIT. This avoids the GSAP/Remotion
  licence question entirely for redistributed code.

## D-03 — Fonts: subset + embed, never ship full CJK
- The source project embedded subsetted Noto Sans TC + Swei Spring TC as base64 (verified in
  `Scroll_Preview/source/make.py`). Copying that approach wholesale would ship multi-MB fonts.
- **Decision:** demo decks use system font stacks (`"Noto Sans TC", "PingFang TC", …`) and
  ship **no** font binaries. Subsetting is offered as an opt-in script with a licence note.

## D-04 — Website: Astro, custom CSS, no component kit
- The brief forbids template SaaS look (rounded cards, purple gradients, glassmorphism).
- **Decision:** Astro + TypeScript + hand-written CSS design system using OKLCH tokens.
  No Tailwind, no UI kit. One chosen art direction from three explored.

## D-05 — Skill is portable Markdown, not a platform plugin
- Claude Skills / Codex / ChatGPT / Hermes all read Markdown + optional scripts; only some
  install natively.
- **Decision:** `skill/SKILL.md` follows the open Agent Skills shape (YAML frontmatter +
  progressive-disclosure references). `scripts/` are optional, stdlib-only, and the skill
  must degrade gracefully when a environment cannot run code or browse.

## D-06 — Demo content is original and licence-clean
- The source project cited a commercial film; its frames must not be published.
- **Decision:** all showcase demos use original writing and generated/CSS/SVG art only.
  No third-party images, no film frames, no classroom data, no local absolute paths.
