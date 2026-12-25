# Blind Test Report

**Skill version:** v1.0.0-beta.1 (package built from `skill/` at commit → see `git log`)
**Model under test:** DeepSeek Flash (`deepseek-v4.1-flash`)
**Method:** each test used a fresh directory, the Skill unpacked from the release-candidate
ZIP, no copy-paste from the existing `examples/`, no rules beyond what the Skill contains.
Each deck was rendered in Chromium, QA'd with `tests/qa_deck.mjs`, exported, and checked.

## Test A — general student class report
- **Topic:** 社群媒體如何改變人際關係
- **Duration:** 5 minutes · **Delivery:** HTML, PDF, script
- **Result:** 6 slides · nav 1→2→3→4→5→5 · 0 console errors · 0 overflow
- **Exports:** 6 PNG · PDF 6 pages · script 6 slides
- **Visual check:** clean layout, readable, nothing broken

## Test B — film & image analysis
- **Topic:** 電影中的色彩如何影響敘事
- **Duration:** 8 minutes · **Delivery:** HTML, PDF
- **Result:** 4 slides · nav 1→2→3→3 · 0 errors · 0 overflow
- **Exports:** 4 PNG · PDF 4 pages
- **Assets:** original CSS/SVG colour fields only — no film frames

## Test C — research & data report
- **Topic:** 大學生的時間管理與學習習慣
- **Duration:** 10 minutes · **Delivery:** HTML, PPTX, script
- **Result:** 5 slides · nav 1→2→3→4→4 · 0 errors · 0 overflow
- **Exports:** 5 PNG · PDF 5 pages · PPTX 5 slides (image-fidelity) · script 5 slides
- **Data honesty:** marked `SIMULATED DATA` on header and footer; not a real survey
- **Visual check:** bar chart on slide 3 renders; labels do not overlap

## Reproducing

```bash
unzip dist/freakyslides-skill-v*  -d tests/blind/X/skill
node tests/qa_deck.mjs tests/blind/A/deck.html tests/out/blindA
node skill/scripts/export_slides.mjs tests/blind/A/deck.html tests/blind/A/out
```

Only the source HTML of each blind test is kept in the repository; PDF/PNG/PPTX outputs are
excluded (reproducible with the commands above).

## Limitations observed

- QA screenshots can lag by one step if the deck transitions slowly; use the exported
  PNGs (which set each slide explicitly) for visual review.
- Nothing in the Skill prevented clean results in these three topics. No systemic defect
  found; no Skill change was required after the blind tests.
