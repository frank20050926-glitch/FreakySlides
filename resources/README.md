# Resource Database

All licence data below was verified on **2026-12-24** via the GitHub REST API
(`/repos/{owner}/{repo}` → `license.spdx_id`). Re-verify before relying on it; licences change.

Two categories are kept **strictly separate**:

- **Integrable** — code you may bundle/redistribute (with its notice).
- **Design reference only** — places to look for taste; do not copy code or assets from them.

---

## 1. Integrable — presentation runtimes

| Project | URL | Licence | Purpose | Best for | Offline | Bundle? |
|---|---|---|---|---|---|---|
| reveal.js | https://github.com/hakimel/reveal.js | MIT | HTML slide framework | Classic, Product Keynote | yes (vendored) | optional |
| Slidev | https://github.com/slidevjs/slidev | MIT | Markdown → Vue slides | Classic, Data Storytelling | yes (static export) | optional |
| Marp | https://github.com/marp-team/marp-core | MIT | Markdown → slides | Classic, Academic | yes | optional |
| PptxGenJS | https://github.com/gitbrent/PptxGenJS | MIT | Build .pptx in JS | PPTX export | yes | **used** |

## 2. Integrable — motion & interaction

| Project | URL | Licence | Purpose | Best for | Bundle? |
|---|---|---|---|---|---|
| Motion | https://github.com/motiondivision/motion | MIT | JS animation | Interactive Experience | optional |
| Lenis | https://github.com/darkroomengineering/lenis | MIT | Smooth scroll | Scrollytelling | optional |
| Three.js | https://github.com/mrdoob/three.js | MIT | WebGL 3D | Interactive Experience | optional |
| GSAP | https://github.com/greensock/GSAP | **custom** | High-perf animation | — | **NO** — not OSI; "Standard No Charge" licence has restrictions on redistribution/competition. Do not bundle in an MIT product. |

## 3. Integrable — data & diagrams

| Project | URL | Licence | Purpose | Best for | Bundle? |
|---|---|---|---|---|---|
| D3.js | https://github.com/d3/d3 | ISC | Data-driven SVG | Data Storytelling, Editorial | optional |
| Apache ECharts | https://github.com/apache/echarts | Apache-2.0 | Charts | Data Storytelling | optional |
| Mermaid | https://github.com/mermaid-js/mermaid | MIT | Text → diagrams | Data Storytelling, Academic | optional |

## 4. Integrable — icons, fonts, testing

| Project | URL | Licence | Purpose | Note |
|---|---|---|---|---|
| Lucide | https://github.com/lucide-icons/lucide | ISC | 1500+ SVG icons | ISC; API reports `NOASSERTION`, see https://lucide.dev/license |
| Google Fonts | https://fonts.google.com | OFL/Apache (per family) | Typefaces | per-family licence — check the family |
| Noto Sans TC | https://fonts.google.com/noto | OFL 1.1 | Traditional Chinese | subset before embedding |
| Playwright | https://github.com/microsoft/playwright | Apache-2.0 | Browser automation | dev/test only, not shipped |

## 5. Not recommended for a free MIT product

| Project | URL | Why |
|---|---|---|
| Remotion | https://github.com/remotion-dev/remotion | Custom "Remotion Licence" — commercial company tier required above a small team. Do not bundle. |
| GSAP | https://github.com/greensock/GSAP | Custom licence, not OSI-approved. |

---

## 6. Design reference ONLY (do not copy code/assets)

| Source | URL | What to learn |
|---|---|---|
| Awwwards | https://www.awwwards.com | Layout ambition, typographic scale |
| Godly | https://godly.website | Contemporary web art direction |
| SiteInspire | https://www.siteinspire.com | Editorial web layout |
| Codrops | https://tympanus.net/codrops/ | Interaction patterns (read, re-implement) |
| Behance | https://www.behance.net | Case-study presentation |
| Art of the Title | https://www.artofthetitle.com | Title sequences, motion language |
| The Pudding | https://pudding.cool | Scrollytelling + data storytelling |
| Google Fonts | https://fonts.google.com | Pairing, variable fonts |

> Reference only: screenshot/quote for moodboards with attribution; never copy an image or
> stylesheet into a redistributed product. All demo art in this repo is original SVG/CSS.

---

## 7. Decision summary

The shipped deck runtime is **zero-dependency vanilla**. Nothing in sections 1–4 is bundled
except PptxGenJS, which is an **optional dev dependency** for the PPTX export script — it is
never shipped inside the skill zip's runtime, only referenced in `skill/scripts/export_pptx.mjs`.
