# Delivery

Deliver the right file for the right moment. Every format you claim must have been opened
and checked — if you could not verify it, label it **Unverified**.

## Formats

| Format | Purpose | How | Check |
|---|---|---|---|
| **HTML** | primary, present anywhere | the deck file itself; opens from `file://` | slides reachable, 0 console errors |
| **PDF** | assignment submission | headless Chrome print, 16:9 page | page count = slide count, no clipped text |
| **PPTX (Visual Fidelity)** | teachers/Canva users | one high-res image per slide via PptxGenJS | opens, slide count matches; **not editable** |
| **PPTX (Editable)** | edit in PowerPoint | rebuild text/images | Experimental until verified |
| **PNG / JPG** | social, Canva import | one image per slide | count = slide count |
| **Speaker script** | the talk | Markdown from Phase 03 | seconds sum = report length |
| **ZIP** | full project | HTML + assets + licence + README | extracts, opens offline |
| **Website** | share a link | GitHub Pages / static host | URL loads, subpaths resolve |

## HTML offline rules

- No external CDN, no external font, no remote image. Everything inline or relative.
- Works from `file://` with no network.
- If a font is embedded, subset it and keep its licence notice.

## PDF rules

- Page size 16:9 (e.g. `1280×720px` or `297×167mm`), one slide per page.
- `print-color-adjust: exact` so backgrounds aren't stripped.
- A scrollytelling deck must be **split into discrete pages** — pick a representative state
  per scene, not the whole scroll.
- Video → use a representative still frame.
- Never let text overflow the page. Check every page by rendering it.

## PPTX rules

- **Visual Fidelity** is the default: one image per slide. Say clearly it is "image-based,
  not editable".
- If you offer an **Editable** version, it must be verified in PowerPoint; until then mark
  it Experimental.
- PPTX export uses PptxGenJS (`scripts/export_pptx.mjs`), which is a **dev dependency**, not
  bundled into the shipped runtime.

## Script rules

- Per slide: spoken words only; stage directions in `〔brackets〕` and not read.
- Time budget per slide; the sum equals the report length.
- Mark where to press play / pause if there is media.

## Completion criterion

Each delivered format was opened and checked; unverified formats are labelled; the HTML
opens offline with no console errors.
