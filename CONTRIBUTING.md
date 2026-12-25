# Contributing

FreakySlides is a free, open-source project. Contributions of any size are welcome.

## Ways to help

- **Report a problem** — open an Issue with what you expected and what happened.
- **Improve a design mode** — edit `skill/references/design-modes/*.md` and explain the change.
- **Add a demo** — put a single HTML file in `examples/` using the same runtime contract.
- **Translate** — the skill and site are Traditional Chinese; translations welcome.
- **Test on a platform** — run the skill in Claude / ChatGPT / Codex / Hermes and report results.

## Ground rules

- Keep the runtime **zero-dependency vanilla HTML/CSS/JS**; no build step for demos.
- Demos must open from `file://`, work offline, and pass `node tests/qa_deck.mjs <file>`.
- Use original or clearly licensed assets; no film frames, no private data.
- No fabricated sources in any example content.
- Respect `prefers-reduced-motion`.

## Local checks before a PR

```bash
# 1. deck QA (needs `npm i` once in the repo root)
node tests/qa_deck.mjs examples/01-classic.html tests/out/classic

# 2. build the website
cd website && npm i && npm run build

# 3. package the skill
python3 skill/scripts/package_skill.py 1.0.0
```

## Commit style

Short, imperative: `feat(skill): …`, `fix(demo): …`, `docs: …`.

## Licence

By contributing you agree your work is released under the project's MIT licence.
