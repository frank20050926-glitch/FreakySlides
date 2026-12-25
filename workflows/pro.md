# Pro Workflow (default)

**For:** the normal case. A real report with time to do it properly.

## Sequence

1. **Brief** — fill the brief: topic, audience, minutes, slide count, format, constraints.
   Ask ≤ 5 questions, then proceed with stated assumptions.
2. **Research** — verify sources; separate fact / quote / inference / opinion. No fabrication.
3. **Story** — slide list with, per slide: message, evidence, asset, seconds, transition.
   Seconds sum to the report length.
4. **Art direction** — pick the design mode + art style; state type, colour, grid, motion.
   One direction, justified from the topic. (Not 3.)
5. **Prototype** — build one hero style frame. Confirm with the user only if the direction
   is unusual or high-stakes.
6. **Development** — build the deck from `assets/starter.html`; follow the Deck Engineering
   Contract and `references/layout.md` / `motion.md`.
7. **QA** — render, screenshot, inspect; test controls, accuracy, legibility, timing,
   target viewport. Use `references/delivery.md` checklist.
8. **Delivery** — HTML + PDF + script; PPTX/PNG if asked.

## QA checklist (Pro)

- [ ] Every claim sourced or labelled inference
- [ ] Slide list: one message each; seconds sum = report length
- [ ] Art direction named and justified
- [ ] Deck opens from `file://`; all slides reachable; 0 console errors
- [ ] Rendered + looked at (screenshot)
- [ ] Projection legibility at target viewport (≥ 32px body)
- [ ] `prefers-reduced-motion` respected
- [ ] Delivered formats each opened; unverified labelled

## Time expectation

Roughly 2–4 hours of agent work depending on research depth and slide count.

## Output

`deck.html`, `script.md`, `references.md`, optional `deck.pdf`, `README.md`.
