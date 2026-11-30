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

## Done after review round 1 (30 Nov)

Review 1 scored design 6.4/10 (baseline 5.9) and the hiring panel 6.7. Reports: `/home/claude/work/view/p3-review1/` (sandbox only; summarised in `QUALITY-REVIEW.md`).

- **Facts and copy** (ledger #71–80):
  - The hero uses Marco's own positioning line.
  - "What I work on" says what is past and what is current.
  - Unsourced statements are removed: the Fenergo pull quote, About's three principles, and two STP anecdotes.
  - The team photo alt is accurate, and Microsoft's campus is named twice.
  - STP now says "recorded EirGrid data" everywhere.
  - The AWS course title says "not a certification".
  - CV dates match the site.
  - "Temporary" appears once per page, and "exactly one place" once.
- **Structure:**
  - Each page gets the Fenergo story once: home has titles, teams and one proof sentence; the case study has titles, a team map and prose; Experience has the full entries.
  - The "Three / Beta / Associate / Exceeding" stat strip is gone.
  - The story section is typographic, on the palette's stone, with no second portrait.
  - SaveThePlanet has its own green field.
  - The work-section head is one slim line.
  - About keeps the photo and facts in one rail.
  - The Work index uses the dated Fenergo tile.
  - Lab moves under Work.
- **Bugs and behaviour:**
  - The list reset now uses `:where()`, so component padding applies.
  - Anchor offset now uses `scroll-margin`, so focus in the masthead no longer scrolls the page (e2e test added).
  - View transitions no longer double-expose: the old page leaves in 90 ms, and titles are shared per project.
  - Off-screen elements are unnamed on `pageswap`.
  - The case-study contents list tracks by scroll and clears at the top.
  - The Vesta clip fits the viewport and has a single Play/Pause button instead of native controls (e2e test added).
  - The decisions table stacks under 600 px and has a unique region name.
  - The STP case-study photo sits beside the dashboard instead of over it.
  - The wordmark ink fits the grid exactly (11.18cqi; 21.7cqi stacked).
  - The landscape menu fits in two columns.
  - Short landscape gets a slimmer masthead.
  - At 320 px the CTAs are equal width.
  - The lesson counters are removed.

## Done after reviews 2 and 3 (30 Nov)

- **Review 2** scored design 7.1/10 with 5 of 13 pages passing, and the hiring panel 7.2. The fixes are listed in `QUALITY-REVIEW.md`, and ledger rows #81–93 cover the copy.
- **Review 3** scored 7.4 with 9 of 12 pages passing. The fixes went into `f12eb48`.
- **Lighthouse** scored 99–100 on every route, mobile and desktop (`TESTING-REPORT.md`).
- **Before and after screenshots**, the comparisons and all review reports are on `design-artifacts` under `phase3/`.

## Owner change (30 Nov)

- Marco asked not to mention the art background. The homepage story section, the About paragraph, the Experience timeline entry and the lede mentions are gone (ledger #94).

## Next

1. A round-4 gate check on Fenergo, Vesta and About, the pages that failed round 3.
2. Open a PR from `redesign/phase-3`, merge it, check the Pages deployment and smoke-test production.

## Decisions

- **The portrait is not set inside the name.** Marco asked for this on 29 Nov. It has its own grid column in the hero, cols 1–2, as a 4:5 crop of the only portrait available, which is 460 px.
- **Fenergo comes straight after the hero.** The brief's order is followed, and work still appears in the first screen through the cover lines.
- **Each project keeps its own field.** Vesta's near-black, Oddlings' paper and SaveThePlanet's sidebar green. The story uses the palette's stone (`#d7d1c6`), so it doesn't echo the Oddlings paper.
- **Positioning line kept as Marco wrote it.** Review 1 called "Software engineer and product builder." generic. It is Marco's own suggested line, so it stays; the proof next to it is now in body colour rather than grey.
- **The Vesta band uses Vesta's own near-black** (`#07090e`). Project colour stays with the project, including in the case-study openings.
- **No Fenergo diagram.** A diagram of the event-driven flow would describe the employer's internal architecture. The case study's focal point is the promotion instead.
- **No invented reflections.** "What I learned" blocks were removed; their facts moved into the engineering notes.
- **No animation library.** CSS, a little vanilla JS, and view transitions as progressive enhancement.

## Known issues

- **Portrait and team photo resolution.** The sources are 460 px and 480 px, so both look soft on high-density screens.
- **Browser coverage.** Only Chromium is available here; the Firefox and WebKit downloads are blocked.
