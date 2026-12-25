# Design Mode 5 — Data Storytelling

**For:** research data, statistics, information visualisation.
**Art style tendency:** Swiss / Academic. Neutral, precise, one accent for the finding.
**Not:** a dashboard with 12 charts.

## Principles

- One chart, one finding. The chart's title states the finding, not the metric.
- Annotate the point that matters; drop the legend if labels work.
- Every number has a source and a date.
- Honest axes: no truncated scales without a clear break mark.

## Layout

- Big number + one line (hero metric), then a supporting chart.
- Chart left 8 columns, annotation right 4; or full-width chart with a callout.
- Data labels 24–28px; never below 20px on a 1920 stage.

## Type & colour

- One neutral grotesque + tabular numerals.
- Base light, ink text, one accent for "the finding"; grey for context.
- Colour-blind-safe: vary lightness, not only hue.

## Motion

- **Subtle–Moderate**: bars grow, numbers count up once, then rest.
- Never animate while the audience is reading values.
- Reduced motion: final state shown immediately.

## Technology

- Inline SVG bar/line charts (no dependency) or D3/ECharts if licensed (MIT / Apache-2.0).
- Mermaid for flow diagrams (MIT).
- A table fallback for dense data.

## Common mistakes

- Pie charts with 7 slices.
- Axis starting at 80 to exaggerate a difference.
- A second accent for a second series when grey would do.

## Acceptance

Title is a finding, source + date present, honest axes, one accent, accessible labels.
