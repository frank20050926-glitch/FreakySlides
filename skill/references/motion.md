# Motion

Motion should serve the argument. If a transition does not help the audience understand
something, remove it.

## Motion levels

| Level | What you get | Use when |
|---|---|---|
| **None** | static slides, instant cuts | academic, dense data, print-first |
| **Subtle** | 150–250ms opacity + 8–16px translate | most decks |
| **Moderate** | staggered reveals, count-ups, clip wipes | keynotes, storytelling |
| **Full** | scroll-driven scenes, video loops, parallax | cinematic, scrollytelling |

Pick one level for the deck. Do not mix Full everywhere.

## Timing rules

- Enter: 200–400ms. Exit: 150–250ms. Nothing longer than 600ms for UI feedback.
- Stagger 60–120ms between items — not more than 5 items stagger.
- Easing: `cubic-bezier(.2,.7,.2,1)` for enters, linear for scroll progress.
- Never animate text the audience must read while it is still moving.

## Scroll-driven vs timer-driven

Derive state from **scroll position**, never from a timer:

```js
const p = clamp(scrollTop / sectionHeight);
paint(p); // every opacity/transform is a pure function of p
```

This makes back-scrolling reverse correctly and mid-scroll a valid frame.
A CSS transition or `setInterval` cannot do that.

## Reduced motion

Always honour it:

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// when reduce.matches: snap to the nearest whole state, skip transitions
```

Also provide `@media (prefers-reduced-motion: reduce) { * { animation: none !important;
transition: none !important; } }` as a floor.

## Video

- `muted playsinline loop preload="auto"` — never autoplay with sound.
- Report-use footage should be **silent** (`ffmpeg -an`) so the speaker is never blocked.
- Pause video when its slide is not visible.
- Provide a poster frame for the first paint.

## Completion criterion

A stated motion level, timing values within the table, state derived from position (not
timers), reduced motion handled, and no autoplay-with-sound.
