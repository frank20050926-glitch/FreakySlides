# FreakySlides — Project State

> Resume point after a context reset. Read this, then `TASKS.md` → `DECISIONS.md`.

## What this is

FreakySlides is an open-source **AI Presentation Design System**: a portable Agent Skill
(primary deliverable) plus a one-page website that teaches, demonstrates and configures it.

- Brand: FreakyLab
- Tagline: *Design freely. Present anywhere.*
- v1.0 is **free, no accounts, no payments, no paid API**.
- Primary dev model: DeepSeek Flash (`deepseek-v4.1-flash` via provider `qwen-beijing`).

## Current stage

**Stage C — 4 of 8 design-mode demos done.**

| Stage | Scope | Status |
|---|---|---|
| A | Environment inventory, source-project study, spec research | done |
| B | Master Skill, 8 phases, references, workflows, resource db | done |
| C | 8 demos + output tooling (PDF/PPTX/PNG/script/ZIP) | partial — 4/8 |
| D | Astro website, 8 sections | not started |
| E | Skill Builder, platform guides, packaging | not started |
| F | Cross-viewport QA, secret scan | not started |
| G | GitHub repo, Actions, Pages, Releases | not started |
| H | Release report, social drafts | not started |

### Stage C detail

Done & QA-passed (`node tests/qa_deck.mjs` — nav, 0 errors, no overflow):
`01-classic`, `02-cinematic`, `03-scrollytelling`, `04-editorial`.

Remaining demos: `05-data-storytelling`, `06-product-keynote`, `07-creative-portfolio`,
`08-interactive-experience`.
Remaining tooling: PDF, PPTX (image fidelity), PNG, speaker script, ZIP.

## Verified environment (2026-12-24)

- macOS 26.5.2, Node v22.23.0, npm 10.9.8, Python 3.9.6
- `gh` authenticated as `frank20050926-glitch` (scopes: repo, workflow, read:org, gist)
- Playwright 1.66.1 + chromium installed in project `node_modules`
- Source project studied: `<source project> (private, not included)` (read-only, never modified)

## Repo layout

```
skill/            Master Skill (SKILL.md + references + scripts + assets)
workflows/        Quick / Pro / Studio workflow definitions
resources/        Open-source resource database (licenses verified)
examples/         8 design-mode HTML demos (01–04 done)
tests/            qa_deck.mjs (Playwright); tests/out is gitignored
docs/development/ This work record
website/          Astro one-page site (to build)
```

## Commands

- QA one deck: `node tests/qa_deck.mjs examples/01-classic.html tests/out/classic`
- QA all: `for f in examples/*.html; do node tests/qa_deck.mjs $f tests/out/$(basename $f .html); done`

## How to resume

1. `git log --oneline -5` and `git status` in `~/FreakySlides`
2. Continue from unchecked items in `TASKS.md`

## Cost / model usage

No paid credits purchased; used the existing authorised DeepSeek Flash provider config.
