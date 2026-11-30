# Design artifacts (not deployed)

Screenshots and helper scripts from the November 2026 reconstruction of the portfolio. This branch is never published by GitHub Pages.

- `before/`: the live site at `a341ec4`, before the reconstruction, at 1440 and 390 px. `-full` files are full-page (scaled to 720 px wide where larger).
- `after/`: the rebuilt site from the `redesign/marco-reconstruction` branch, same routes and widths.
- `capture/`: the Playwright scripts used for route screenshots, motion frame strips and word counts. Paths are absolute to the sandbox they ran in.

## Phase 3 (30 November 2026)

`phase3/` holds the evidence for the phase 3 redesign (branch `redesign/phase-3`).

- `before/`: `master` at `7cdd256`, before phase 3, at 1440, 768 and 390 px.
- `after/`: the redesigned site at the same widths. `-full` files are full-page, scaled to 720 px wide.
- `compare/`: before and after, side by side, for the first screen of the key pages.
- `reviews/`: the independent reviews in their original form (design and hiring-panel/fact-check, rounds 1–3, and the round-4 gate check). Scores are as the reviewers gave them, before the fixes that followed each round.

The `before/` images come from a local server on the same build as production. The `updates` and `writing_*` captures in `before/` have no `after/` counterpart because those routes changed (`/updates/` now forwards to `/writing/#notes`).
