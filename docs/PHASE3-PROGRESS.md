# Phase 3 progress

A running record so another session can continue without repeating work. Newest state at the top of each list.

**Branch:** `redesign/phase-3` (from `master` at `7cdd256`, the phase 2 production deploy)
**Local preview:** `npm run build && npm run serve`, then http://localhost:4173/MarcoLadeiraWebsite/

## Done

- **Research and baseline.**
  - `DESIGN-RESEARCH.md` covers 13 references and the principles taken from them.
  - `PHASE3-AUDIT.md` is the independent 30-category baseline. It averaged 5.9/10.
- **Homepage.**
  - The hero has the name on one line and a positioning line. The portrait sits in its own grid column: Marco asked for it not to sit between the letters.
  - The role and two actions follow, then the four pieces of work as cover lines, so work is visible in the first screen at 1440×900.
  - Next comes the Fenergo summary: titles, three dated teams and four outcomes.
  - Then three showcases, each laid out differently:
    - Vesta is a product-launch band with a recording of a run and Stop, plus two legible close-ups.
    - ONE Oddlings sits on the game's paper.
    - SaveThePlanet puts the people first, then four steps, then the screen.
  - The page ends with a capability index with evidence links, a story on the one light paper section, and contact.
- **Global.**
  - The wordmark is always visible.
  - Motion is set by role:
    - Text fades in place.
    - Pictures unmask.
    - Lists arrive in order.
    - The menu unmasks from the top.
    - Cross-document view transitions carry each project picture into its case study.
  - The nav underline shows on hover, and there is press feedback on buttons, cover lines and showcase links.
  - No text is smaller than 14 px.
- **Experience.**
  - A Fenergo chapter: titles, full team entries and outcomes.
  - A timeline with years as the spine.
  - "Skills, and where I used them", linked to evidence.
  - Training and languages side by side, and the CV band.
- **Case studies.**
  - Each has an at-a-glance band: problem, what was built, role, status, with year and stack.
  - Vesta adds the recording ("See it run") and "The path a Stop takes".
  - SaveThePlanet's role block now tells the team's story.
  - The Fenergo page shows the outcomes.
- **About.** Rewritten around art, then computing. It has the portrait and the hackathon photo, and the Fenergo history is cut to one line plus a link.
- **Content.**
  - The "Exceeding" review is added as an outcome.
  - AI assistance is acknowledged once per project.
  - The AWS course issuer line is fixed.
  - The CV gains an outcomes line.
  - The ledger has rows 64–70.
- **Media.**
  - A Vesta recording: `assets/video/vesta-stop-8773d76154.mp4`, 21 s, 340 KB. The spec that made it lives in the Vesta repo as `vesta/assets/web/__tests__/e2e/zz-portfolio-recording.spec.js`.
  - Two Vesta close-up crops.
  - A 4:5 portrait crop.
  - 320 px thumbnails for the cover lines.
- **Tests.**
  - E2E covers the new hero, the homepage team labels, showcase focus rings on paper, and the always-visible wordmark.
  - Decorative images inside `aria-hidden` wrappers may have empty alt text.
  - The homepage word cap moved to 650 words (see the test's comment).

## In progress / next

1. Two independent review rounds, one design and one recruiter/fact, with fixes after each (`/home/claude/work/view/p3-review*/`).
2. A microscopic polish pass at 320–2560 px, including landscape and short viewports.
3. Lighthouse on every route, mobile and desktop. Check the homepage with its video, and the cover-line thumbnails.
4. Docs:
   - `QUALITY-REVIEW.md`, with the original vs final scorecard.
   - `TESTING-REPORT.md`.
   - `HANDOFF.md`.
   - `DESIGN-SYSTEM.md`, covering the new components: hero, cover lines, fen summary, showcases, story, timeline, skill map, glance, path.
5. Commit, then a PR with before and after screenshots on the `design-artifacts` branch (under `phase3/`). Merge, verify the deployment and smoke-test production.

## Decisions

- **The portrait is not set inside the name.** Marco asked for this on 29 Nov. It has its own grid column in the hero, cols 1–2, as a 4:5 crop of the only portrait available, which is 460 px.
- **Fenergo comes straight after the hero.** The brief's order is followed, and work still appears in the first screen through the cover lines.
- **Two light sections.** One is the Oddlings band, in the game's colour. The other is the story, on art paper. They are separated by dark sections, so the rhythm alternates.
- **The Vesta band uses Vesta's own near-black** (`#07090e`). Project colour stays with the project.
- **No animation library.** CSS, a little vanilla JS, and view transitions as progressive enhancement.

## Known issues

- **Portrait and team photo resolution.** The sources are 460 px and 480 px, so both look soft on high-density screens.
- **Browser coverage.** Only Chromium is available here; the Firefox and WebKit downloads are blocked.
