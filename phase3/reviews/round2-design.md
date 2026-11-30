# Phase 3, review 2: independent creative-director review

Commit `7fa1aa9`, Chromium only. Captures and evidence are in this folder: `shots/`, `ix/`, `vt/` (transitions slowed 10×) and `ev/`. Measured results:
- **Overflow:** none on 13 routes at 11 sizes from 320 to 2560 px, including landscape.
- **axe** (WCAG 2.2 AA plus best practice): 0 violations in 26 runs.
- **Reduced motion:** every duration is 0 ms, and the clip never plays.
- **No JS:** no content is hidden.

## 1. Scorecard (5.9 → 7.1)

| # | Category | Then | Now | Reason |
|---|---|---|---|---|
| 1 | First impression | 6 | 8 | Work inside 1440×900 |
| 2 | Art direction | 5 | 7 | Project fields; case studies revert to the template |
| 3 | Typography | 7 | 7 | Name 150 px → cover titles 17 px; code 11.7 px |
| 4 | Colour | 5 | 7 | Fields and stone work; case openings lose them |
| 5 | Layout | 6 | 7 | Five rule lengths, 10+ right edges |
| 6 | Composition | 5 | 7 | Vesta band and Oddlings desk + phone |
| 7 | Hierarchy | 5 | 7 | Fenergo title 68 px; email down to 42 px |
| 8 | Whitespace | 6 | 7 | ~100 px slivers between bands |
| 9 | Navigation | 7 | 8 | Hover looks the same as the current page |
| 10 | IA | 6 | 7 | `/updates/` duplicates Writing |
| 11 | Branding | 4 | 6 | A positioning line; still no device beyond the wordmark |
| 12 | Personality | 4 | 5 | Fine-art story; generic About headline |
| 13 | Credibility | 7 | 7 | "Exceeding" vs "A different team" |
| 14 | Project presentation | 6 | 8 | Three distinct showcases |
| 15 | Case studies | 7 | 7 | Fenergo has no artefact; Vesta is 9,858 px |
| 16 | Readability | 7 | 8 | Nothing under 14 px except code |
| 17 | Accuracy | 8 | 8 | Dates still vague |
| 18 | Repetition | 3 | 6 | Team photo 3×; notes listed twice |
| 19 | Recruiter experience | 6 | 8 | Fenergo at y=1001; CV one click |
| 20 | Mobile | 6 | 7 | Orphan arrow at 320; landscape shows no work |
| 21 | Tablet | 5 | 7 | Dead quadrant under the portrait |
| 22 | Desktop | 7 | 8 | Clean from 1280 to 2560 |
| 23 | Animation | 5 | 7 | By role; the morph runs only from the showcases |
| 24 | Feedback | 4 | 7 | Hover, zoom, press, copy |
| 25 | Accessibility | 8 | 9 | axe clean; visible focus, including on paper |
| 26 | Performance | 9 | 9 | 224 KB first load |
| 27 | Cross-browser | 6? | 6? | Chromium only |
| 28 | Consistency | 7 | 6 | Identity breaks between home and case study |
| 29 | Memorability | 4 | 6 | The recording and the paper |
| 30 | Craftsmanship | 7 | 7 | Measurable polish slips |
| | **Average** | **5.9** | **7.1** | |

## 2. Page gate (pass = 8)

| Page | Score | Result |
|---|---|---|
| Home | 8 | Pass |
| Work | 8 | Pass |
| Fenergo | 6 | Fail |
| Vesta | 7 | Fail |
| Oddlings | 8 | Pass |
| SaveThePlanet | 7 | Fail |
| Experience | 7 | Fail |
| About | 7 | Fail |
| Contact | 8 | Pass |
| Writing | 7 | Fail |
| Notes | 6 | Fail |
| Lab | 8 | Pass |
| 404 | 6 | Fail |

5 of 13 pages pass.

## 3. Top 12 flaws

**1. The current role is the vaguest line on the site.**
- *Evidence:* "A different team" is a heading on Home, Experience and the Fenergo map, dated "2026 – present". "for a few months" appears three times on `/work/fenergo/`. Source: `src/data/experience.mjs`.
- *Fix:* Retitle it "Full-stack product engineering" (copy already on the Fenergo page). Use month ranges; the owner supplies the end month. Delete "for a few months".

**2. Fenergo, the experience to elevate, is the weakest page.**
- *Evidence:* No visual. The right half is empty from y=1000 to 2000 (`shots/work_fenergo@1440-full.png`).
- *Fix:* Add a public-level `.path` figure (Command → event stored → projection → idempotent handler), all of which the copy already names. Set Graduate → Associate as a display element.

**3. Project identity breaks between home and case study.**
- *Evidence:*
  - Vesta's band is `#07090e`, but `.case__stage--window` is `--bg-2` (site.css 881), so the morph lands on warm brown.
  - SaveThePlanet is green on home and black in its case study.
  - The paper is `#f3ebdd` on home and `#efe7d9` in the case study.
- *Fix:* `.case--vesta .case__stage { background: #07090e }`. Give the SaveThePlanet case head the `.show--stp` tokens. Use one paper token.

**4. Two blocks have a 0 px gap** (measured).
- *Evidence:* `.prose + .prose` on Fenergo ("When the initiative ended…"; `ev/ev-fenergo-0gap.png`) and `.prose + dl.role` on SaveThePlanet (`ev/ev-stp-role-0gap.png`).
- *Fix:* `.block > * + * { margin-top: var(--s-5) }`, and merge the two Fenergo `.prose` divs.

**5. Rules and edges don't share a system.**
- *Evidence:*
  - Home rules end at x=594 (split, with a gap to 732), 708 and 1392. Experience rules end at 480, 433 and 708/846 (`ev/ev-fen-rules-1440.png`).
  - The Vesta case column has right edges at 891, 936, 968, 998, 1069, 1089, 1136, 1190, 1222, 1340 and 1392.
- *Fix:* Two rule lengths (full, or columns 1–3). Two measures (prose 998, wide 1392), with `.lessons`, `.block__note`, `.feature__text`, `figure.code` and `.role` snapped to one of them.

**6. The Vesta case study repeats itself.**
- *Evidence:* 9,858 px long. The opening still and "See it run" show the same window. The summary screenshot is cut mid-UI (`ev/ev-vesta-cropped-ui.png`).
- *Fix:* Make the recording the opening, with the still as its poster, and drop "See it run". Recrop on a whole card. Target ≤ 7,500 px.

**7. The cover lines never morph, and two of the tiles are weak.**
- *Evidence:*
  - Only `.show__screen` and `.show__desk` carry names, so cover → case is a crossfade (`vt/cover-vesta-sheet.png`).
  - The showcase morph double-exposes the clip frame over the still (`vt/k-sheet.png`).
  - The Vesta thumb is a dark rectangle; "2025 → now" reads as a placeholder.
- *Fix:* Name the cover thumbs `vt-<slug>` and reuse the `pageswap` unnaming. Use a crop of Stop plus cost for Vesta, and set "Graduate → Associate" on the Fenergo tile.

**8. Black slivers sit between the bands.**
- *Evidence:* About 100 px of `#0e0d0b` between Vesta and the paper (y 3511–3615) and between the paper and the green, from `.show { margin-top: …7rem }` (`ev/ev-band-sliver-1440.png`). "All work…" floats in about 150 px of void.
- *Fix:* `.show--vesta ~ .show { margin-top: 0 }`, and put the link inside the SaveThePlanet band.

**9. The Vesta showcase breaks the grid.**
- *Evidence:* The clip spans 164–1276 and the Play button ends at 1276, while the copy starts at 48 with 570 px empty beside it. The close-ups are 330 px and 348 px tall, with their captions on different baselines (`ev/ev-vesta-grid-1440.png`).
- *Fix:* Clip on columns 1–12, or copy on 1–4 and clip on 6–12. Make the close-up frames equal.

**10. Some copy reads as template or works against him.**
- *Evidence:*
  - About: "…where platform engineering meets product clarity."
  - Experience: "…exam-prep course (not a certification)".
  - 404: "This page isn't here." then "That page isn't here." (`ev/ev-404-copy.png`).
  - The work head: "Two products of my own…" is meta-copy.
- *Fix:* A factual About headline that Marco approves. Drop the AWS line (it is already off the CV). 404 lede: "The link may be old. Try one of these:". Keep only the label.

**11. Small, landscape and no-JS screens.**
- *Evidence:*
  - At 844×390 the first screen is the name and the line; CTAs at y≈590, work at y≈660.
  - 768 and landscape leave a ~177×200 px hole under the portrait.
  - At 320 the "→" wraps alone (`ev/ev-320-orphan-arrow.png`).
  - Without JS, Menu shows but does nothing.
- *Fix:* A landscape rule for `max-height: 500px` (smaller name, 96 px portrait beside the line, CTAs in column 2). Keep the arrow and title together with `nowrap`. `html:not(.js) .nav__toggle { display: none }`, plus a footer-nav anchor.

**12. Assets and lists are repeated.**
- *Evidence:*
  - The team photo appears 3× and the portrait 2×.
  - `/updates/` repeats the Writing notes.
  - Code is 11.7 px against a 13 px spec.
  - The About portrait is 368 px for a 318 px slot, so 0.58× on 2× screens.
- *Fix:* Redirect `/updates/` to `/writing/#notes`. Drop the photo from About. `pre code { font-size: 13px }`. Portrait ≤ 230 px.

## 4. Remove

- The `/updates/` index.
- The AWS line.
- "See it run" as a separate block.
- The team photo on About.
- The "Two products…" heading.
- The gaps between bands.

## 5. Genuinely good

- **Work in the first screen** at 1440 and 1280, with Fenergo straight after the hero.
- **Three distinct showcases.** Vesta's clip plays only while visible, a viewer's pause holds, and under reduced motion it never plays.
- **Accessibility.** axe clean; the focus ring adapts to the paper; the menu is a correct disclosure (Escape returns focus); no overflow.
- **Motion with purpose.** No hijacking, no loader.
- **The Oddlings case study and the Lab** are portfolio-grade.
