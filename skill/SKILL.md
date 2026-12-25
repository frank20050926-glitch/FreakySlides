---
name: freakyslides
description: Build an HTML presentation from a research brief, with art direction.
version: 1.0.0-beta.1
author: Frank Lin (frank20050926-glitch), FreakyLab
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [Presentation, HTML, Design, Research, Storytelling]
    related_skills: []
---

# FreakySlides

Turn a report brief into a designed, self-contained HTML presentation — then deliver it as
HTML, PDF, PPTX, PNG or a spoken script. The skill is **portable Markdown**: it works in
Claude, ChatGPT, Codex, Hermes or any agent that can read files. Nothing here requires a
paid API, an account, or a network connection.

**Design freely. Present anywhere.**

---

## When to Use

- A class report, academic presentation, or professional talk needs slides and the user
  wants something better than a default template.
- The user has research/material and needs it shaped into a narrative with a visual concept.
- A cinematic, scrollytelling, editorial or data-driven deck is needed.
- The user wants HTML, PDF, PPTX, PNG or a speaker script from one source.
- **Don't use for:** a single static image, a spreadsheet, or a document with no presentation
  component. For a plain text summary, just write the summary.

---

## Capability Detection — do this first

Before promising anything, probe the environment. Do **not** claim a capability you have not
confirmed. Record results as a short list.

| Capability | How to check | If missing |
|---|---|---|
| Read files | try reading a file the user mentions | ask user to paste the content |
| Web research | search/fetch tool available? | ask user for sources; mark unsourced claims |
| Run code | can you execute a command? | emit code for the user to run; don't pretend it ran |
| Write HTML | can you write a file? | output the HTML in a code block |
| Render in browser | browser/screenshot tool? | ask user to open it and report; mark "unverified" |
| Export PDF | headless browser / `print`? | provide print CSS + instructions |
| Export PPTX | Node + PptxGenJS installable? | provide image-per-slide fallback |
| Deploy | deploy target configured? | provide static files + host instructions |

**Rule:** when a capability is missing, say so once, offer the fallback, then continue with
everything else. Never silently skip a step and write "done".

---

## Pick a Mode and a Design Direction

Two independent choices. Do not collapse them.

### Production mode (`workflows/`)

| Mode | Use when | What it does |
|---|---|---|
| **Quick** | deadline is today | brief → research → 5–8 slides → build → basic check |
| **Pro** (default) | normal case | full 8 phases, one art direction, QA pass |
| **Studio** | showcase / high stakes | 3 directions → style frames → motion prototype → full QA |

### Design mode (`references/design-modes/`)

| # | Mode | For |
|---|---|---|
| 1 | Classic Presentation | class, academic, professional report |
| 2 | Cinematic Presentation | film, image, art analysis |
| 3 | Scrollytelling | history, culture, issue, person |
| 4 | Editorial Design | literature, art history, criticism |
| 5 | Data Storytelling | research data, statistics |
| 6 | Product Keynote | startup, product, brand pitch |
| 7 | Creative Portfolio | portfolio, photography, graduation work |
| 8 | Interactive Experience | teaching, simulation, 3D, tech demo |

Modes **mix**. A Cinematic deck can borrow an Editorial grid. Choose one as the spine and note
any borrowed traits. The separate **design dimensions** (art style, colour, type, grid,
navigation, motion level, media, density, delivery) live in
`references/design-dimensions.md` — art styles include Modern Minimal, Cinematic, Swiss,
Japanese Minimalism, Editorial, Retro, Luxury, Experimental, Futuristic, Academic.

**Never apply a generic AI template.** If you cannot name why the type, colour and layout fit
this specific topic, you have not done Phase 04.

---

## The 8 Phases

Each phase ends with a **completion criterion** — a thing you can check, not a feeling.
Details for each live in `references/`.

### Phase 01 — Brief & Materials
Confirm topic, audience, report length, grading/evaluation criteria, available materials,
and delivery format. Ask **at most 5 questions**, then proceed with stated assumptions.
→ *Criterion:* a filled brief: topic, audience, minutes, slide count, format, constraints.

### Phase 02 — Research
Gather and verify sources. Separate **fact**, **quote**, **inference** and **user's opinion**.
→ *Criterion:* every claim has a source or is labelled inference; no invented citations.
→ See `references/research.md`. **Never fabricate a source, quote, number or URL.**

### Phase 03 — Story & Structure
Narrative arc, section order, information hierarchy, **one core message per slide**,
time budget per slide, spoken script.
→ *Criterion:* slide list with, per slide: message, evidence, asset, seconds, transition.
→ The seconds must sum to the report length.

### Phase 04 — Art Direction
Research the look for *this* topic: design cases, moodboard, typeface, palette, composition,
grid, imagery, motion language. In Studio, produce 3 directions and pick one with a reason.
→ *Criterion:* a named art direction with type + colour + grid + motion, justified.

### Phase 05 — Prototype
Build a representative **style frame** (one hero slide) and, if interactive, a small motion
prototype. In Pro, confirm with the user only if the direction is unusual or high-stakes.
→ *Criterion:* one rendered frame that looks like the finished deck.

### Phase 06 — Development
Build HTML/CSS/JS. Handle media, animation, interaction, navigation, presenter mode and
offline use. Use the starter in `assets/` and the engine rules in `references/layout.md`.
→ *Criterion:* the deck opens, every slide is reachable, no console errors.

### Phase 07 — Quality Assurance
Render it. Screenshot and inspect. Test controls, content accuracy, projection legibility,
timing, and the target viewport. Follow `references/accessibility.md`.
→ *Criterion:* QA checklist in `references/delivery.md` passes; failures are fixed.
→ **Do not say "verified" without having actually rendered and looked.**

### Phase 08 — Delivery & Deployment
Export HTML, PDF, PPTX (image-fidelity or editable), PNG, script, source; optionally deploy.
→ *Criterion:* each delivered format was opened and checked; unverified formats are labelled.

---

## Non-Negotiable Rules

1. **No fabricated sources.** Never invent a citation, quote, statistic, URL, author or page
   number. If you cannot verify it, write "unsourced" and say so to the user.
2. **Separate fact from interpretation.** A reading of a text is not a finding about the world.
   Label inferences.
3. **No claim of verification without verification.** If you did not render it, say
   "not rendered in this environment".
4. **One message per slide.** If a slide has two messages, split it.
5. **Do not copy a template look.** Justify type, colour and grid from the topic.
6. **Licence hygiene.** Ship no copyrighted film frame, no unlicensed image, no private
   classroom data, no local absolute path. Use original SVG/CSS art or clearly licensed assets.
7. **Offline is the default deliverable.** The HTML must open from `file://` with no network.

---

## Deck Engineering Contract

The shipped runtime is **zero-dependency vanilla HTML/CSS/JS** (see `assets/starter.html`).

- Stage is a 16:9 canvas scaled by `k = min(w/1920, h/1080)`; text stays inside the safe box.
- Navigation: `←/→`, `Space`, `PgUp/PgDn`, `Home/End`, `F` fullscreen, `P` presenter/notes.
- State is derived from position (`paint(p)`), never from a timer, so back-scrolling reverses.
- `prefers-reduced-motion` snaps instead of animating.
- Every slide has `aria-hidden` toggled with visibility so screen readers and keyboard agree.
- Media is `muted playsinline loop preload="auto"`; no autoplay with sound.
- Font stack is system fonts; subset optional (see `references/typography.md`).

---

## Outputs

| Format | How | Verified by |
|---|---|---|
| HTML | the deck file itself | opened, slides reachable, 0 console errors |
| PDF | `scripts/export_pdf.mjs` (headless Chrome print) | page count + no overflow |
| PPTX | `scripts/export_pptx.mjs` (PptxGenJS) | file opens, slide count matches |
| PNG/JPG | `scripts/export_png.mjs` | one image per slide |
| Speaker script | Markdown from Phase 03 | seconds sum = report length |

Unfinished/experimental outputs must be labelled **Experimental** or **Planned** — never
presented as done.

---

## Verification Checklist (run before saying "done")

- [ ] Capability probe recorded; missing capabilities named with fallbacks
- [ ] Brief filled; assumptions stated
- [ ] Every claim sourced or labelled inference
- [ ] Slide list: one message each; seconds sum to report length
- [ ] Art direction named and justified
- [ ] Deck opens from `file://`; all slides reachable; 0 console errors
- [ ] Rendered + looked at (screenshot, not assumed)
- [ ] Projection legibility checked at target viewport
- [ ] `prefers-reduced-motion` respected
- [ ] Delivered formats each opened; unverified ones labelled
- [ ] No fabricated sources, no unlicensed assets, no local absolute paths
