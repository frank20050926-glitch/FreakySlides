# Design Mode 2 — Cinematic Presentation

**For:** film, image and art analysis.
**Art style tendency:** Cinematic. Near-black base, warm highlights, immersion.
**Not:** a movie-trailer cliché.

## Principles

- The image *is* the layout. Full-bleed frame with text in the safe box.
- Few words; the shutter does the talking.
- Loop silent footage where it adds meaning; never autoplay with sound.
- One idea per scene; the frame carries emotion, a short line carries the claim.

## Layout

- Full-bleed video/still, `object-fit: cover`; text in a scrim or a dark band.
- Small chapter label top-left; the line (48–72px) lower third.
- No picture-in-picture inset, no frame, no timecode on the slide.
- Crop to protect the subject (face) with `object-position`.

## Type & colour

- One display serif or condensed sans for the line; a small caps label.
- Near-black `bg`, warm `fg`, one warm accent. High contrast.
- Letter-spacing only on Latin caps; Chinese no letter-spacing.

## Motion

- Motion level **Full**: cross-fades, slow scale (1.00→1.03), video loop.
- State derived from scroll/position; reduced-motion shows a still.
- Report-use footage must be silent (`ffmpeg -an`).

## Technology

- `<video muted playsinline loop preload="auto">` + poster.
- Vanilla scroll-scene engine (`assets/starter.html` variant) or slide deck with video.
- Fallback still for reduced-motion or missing video.

## Common mistakes

- Text over a busy frame with no scrim.
- A 3-minute reel on one slide that blocks the speaker.
- Putting the quotation in a rounded card. Don't.

## Acceptance

Full-bleed frame, text legible on scrim, silent loop video, reduced-motion still, one idea.
