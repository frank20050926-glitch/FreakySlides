# Research Log

## 2026-12-24 — Session 1

### Environment
- `~/.hermes/config.yaml`: provider `qwen-beijing` → models include `deepseek-v4.1-flash`,
  `deepseek-v4-pro`; fallback provider `deepseek` → `deepseek-flash`. `enable_thinking: false`.
- `gh auth status`: `frank20050926-glitch`, token scopes `gist, read:org, repo, workflow`.
- Node v22.23.0, npm 10.9.8, Python 3.9.6, Playwright 1.66.1 (npx), Chrome installed.

### Source project study (read-only)
Path: a private coursework project (name and path withheld). **Not modified.**

What the project actually did (extracted, not copied verbatim):

| Observed artifact | Abstracted practice |
|---|---|
| `14_最終研究論述.md` | Argument is built as claim → evidence → boundary ("we did not verify X") |
| `15_五頁簡報內容與素材配置.md` | Per-slide: one core claim, verbatim quote block, asset, source ref, transition line |
| `17_簡報引用與參考資料.md` | Every quote mapped to a timecode + explicit "what the source does NOT prove" |
| `16_四分鐘完整口頭講稿.md` | Timed script with per-slide second budgets summing to the 4:00 report |
| `Visual_Design/01_Visual_Research` | Moodboard/case research *before* choosing a look |
| `03_Art_Direction/Direction_A|B|C` | Three competing directions rendered, then one chosen |
| `04_Style_Frames` | Representative frames per direction before full build |
| `05_Motion_Prototypes` | Motion tested on a prototype, not on the final |
| `Scroll_Preview/source/make.py` | Font subsetting + base64 inline for offline single-file output |
| `Scroll_Preview/source/scroll.js` | Scroll position → pure `paint(p)`; `prefers-reduced-motion` snaps to integer scenes |
| `10_QA/interaction.json`, `checks/layout.json` | Machine-checked bounding boxes and interaction state, not eyeballing |

Engineering details worth keeping:
- 16:9 stage scaled with `k = min(w/1920, h/1080)`, CSS custom props for edge offsets.
- Video: `muted loop playsinline preload=auto`, `-an` (no audio) so the speaker is never blocked.
- QA asserts: element rects inside 1920×1080, no overlap, video `readyState>=2`.
- Accessibility: `aria-hidden` toggled with `hidden`; `M` toggles presented/browse mode.

### Upstream licence verification (GitHub API, 2026-12-24)

| Project | SPDX | Stars | Last push | Verdict |
|---|---|---|---|---|
| hakimel/reveal.js | MIT | 72,818 | 2026-09-30 | recommend (optional) |
| slidevjs/slidev | MIT | 49,916 | 2026-12-21 | recommend (optional) |
| marp-team/marp-core | MIT | 1,169 | 2026-10-20 | recommend (optional) |
| greensock/GSAP | none (custom) | 32,956 | 2026-11-04 | do NOT bundle — custom "Standard No Charge" licence |
| motiondivision/motion | MIT | 37,331 | 2026-12-24 | allowed, not bundled (no dependency needed) |
| darkroomengineering/lenis | MIT | 18,003 | 2026-12-23 | allowed, not bundled |
| mrdoob/three.js | MIT | 122,522 | 2026-12-24 | allowed, optional |
| d3/d3 | ISC | 114,251 | 2026-12-12 | allowed, optional |
| apache/echarts | Apache-2.0 | 68,035 | 2026-12-15 | allowed, optional |
| mermaid-js/mermaid | MIT | 91,627 | 2026-12-23 | allowed, optional |
| lucide-icons/lucide | ISC (NOASSERTION in API) | 26,721 | 2026-12-23 | allowed with attribution (see license page) |
| microsoft/playwright | Apache-2.0 | 103,329 | 2026-12-24 | dev/test only |
| gitbrent/PptxGenJS | MIT | 6,497 | 2025-11-28 | used for PPTX export |
| remotion-dev/remotion | custom | 81,295 | 2026-12-24 | NOT recommended for free redistribution |

### Model/config notes
- No paid credits purchased. No config outside `~/FreakySlides` modified.
