# Phase 3, review 3: final verification

Commit `6d30c98`, Chromium only. Evidence is in `shots/`, `ev/`, `vt/`, `text/` and `scripts/`. When 4173 stopped mid-review, I reran those checks on a private server (port 4183) with byte-identical files. The repository is untouched.

## 1. Round-2 flaws

| # | Flaw | Now | Evidence |
|---|---|---|---|
| 1 | Vague current role | ✅ / ⚠️ | "Current team" and "several months" everywhere, CV included. The start is still "2026" (owner). |
| 2 | Weak Fenergo page | ⚠️ | Map, Stack asides and tile added. No focal element; the progression is 28 px. |
| 3 | Identity break | ✅ | The stages match the bands exactly: `#07090e`, `#f3ebdd`, `rgb(6,38,32)`. |
| 4 | 0 px gaps | ✅ | None under 8 px. |
| 5 | Rules and edges | ❌ | Home rules end at 594, 708 and 1392; Experience stacks 480 over 433; Vesta has 9 right edges. |
| 6 | Vesta repeats | ⚠️ | Opens on the recording; "See it run" is gone. 8,888 px (target 7,500), and the summary shot is still cut. |
| 7 | Morph and tiles | ⚠️ | Covers morph and the Fenergo tile works. The showcase morph double-exposes; the Vesta thumb is still dark. |
| 8 | Slivers | ⚠️ | Edge to edge, but "All work…" still sits outside the band with a 158 px void. |
| 9 | Vesta grid | ✅ | Copy 48–480, clip 504–1392, close-ups 398/398 px on one baseline. |
| 10 | Template copy | ✅ | About, 404, "Selected work", AWS. |
| 11 | Small screens, no-JS | ✅ | 844×390 CTAs at y 238; no 320 orphans; no-JS "Menu" goes to `#site-links`. |
| 12 | Repeated assets | ⚠️ | `/updates/` forwards, photo 2×, code 13 px. The About portrait is still 318 px from 368. |
| F1–17 | Fact-check | ✅ 14, ⚠️ 3 | Lesson lead-ins remain (§6). EventStoreDB/DynamoDB still on the CV. |

## 2. Scorecard (base → round 2 → now)

| # | Category | B | R2 | Now | | # | Category | B | R2 | Now |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | First impression | 6 | 8 | 8 | | 16 | Readability | 7 | 8 | 8 |
| 2 | Art direction | 5 | 7 | 7 | | 17 | Accuracy | 8 | 8 | **9** |
| 3 | Typography | 7 | 7 | 7 | | 18 | Repetition | 3 | 6 | **7** |
| 4 | Colour | 5 | 7 | **8** | | 19 | Recruiter | 6 | 8 | 8 |
| 5 | Layout | 6 | 7 | 7 | | 20 | Mobile | 6 | 7 | **8** |
| 6 | Composition | 5 | 7 | **8** | | 21 | Tablet | 5 | 7 | 7 |
| 7 | Hierarchy | 5 | 7 | 7 | | 22 | Desktop | 7 | 8 | 8 |
| 8 | Whitespace | 6 | 7 | 7 | | 23 | Animation | 5 | 7 | 7 |
| 9 | Navigation | 7 | 8 | 8 | | 24 | Feedback | 4 | 7 | 7 |
| 10 | IA | 6 | 7 | **8** | | 25 | Accessibility | 8 | 9 | 9 |
| 11 | Branding | 4 | 6 | 6 | | 26 | Performance | 9 | 9 | 9 |
| 12 | Personality | 4 | 5 | 5 | | 27 | Cross-browser | 6? | 6? | 6? |
| 13 | Credibility | 7 | 7 | **8** | | 28 | Consistency | 7 | 6 | **7** |
| 14 | Projects | 6 | 8 | 8 | | 29 | Memorability | 4 | 6 | 6 |
| 15 | Case studies | 7 | 7 | 7 | | 30 | Craftsmanship | 7 | 7 | 7 |

**Average: 5.9 → 7.1 → 7.4.** Home is 219 KB with CLS 0.

## 3. Page gate (pass = 8)

| Page | Score | Result |
|---|---|---|
| Home | 8 | Pass |
| Work | 8 | Pass |
| **Fenergo** | **7** | **Fail** |
| **Vesta** | **7** | **Fail** |
| Oddlings | 8 | Pass |
| SaveThePlanet | 8 | Pass |
| Experience | 8 | Pass |
| **About** | **7** | **Fail** |
| Contact | 8 | Pass |
| Writing | 8 | Pass |
| Lab | 8 | Pass |
| 404 | 8 | Pass |

**9 of 12 pages pass.**

## 4. Remaining flaws, ranked

**1. The Vesta case opening is frozen on laptops.**
- *Evidence:* At 1280×800 and 1440×900 only 45% and 49% of the video is visible, under the 0.6 autoplay threshold. It shows the poster, with Play below the fold at y≈1270 (`ev/ev-vesta-case-arrival-1440x900.png`).
- *Fix:* Give `.case__stage video` a 0.35 threshold, or trim the case-head padding.

**2. The summary shot contradicts its caption.**
- *Evidence:*
  - The top bar is halved and the right edge clips.
  - The numbers disagree: "1 file changed +59 −3", the file row "+24 −1", the footer "3 files".
  - "No textual hunk available" sits under the caption "each with its diff" (`ev/ev-vesta-summary-crop.png`).
- *Fix:* A consistent fixture with a visible hunk, cropped on the whole card.

**3. Fenergo is thin.**
- *Evidence:*
  - The Stack lists repeat the prose word for word.
  - "several months" appears 3× within 400 px.
  - The UA `dd` margin indents the lists 40 px (DT at x 1136, LI at 1176), at every width (`ev/ev-fenergo-stack-indent.png`).
- *Fix:* `.fen-sec__aside dd { margin: 0 }`; put the tech in one place. Set the progression at tile size and name it `vt-fenergo`, so the home tile morphs into it.

**4. Rules and measures are unsystematic.**
- *Evidence:* STP alone has right edges at 998, 1069, 1190, 1286 and 1392.
- *Fix:* Two measures, 998 and 1392, with `.lessons`, `figure.code`, `.path`, `.shot`, `.role` and `.provenance` snapped to them. Rules full width or to 708.

**5. The case template says things twice.**
- *Evidence:*
  - "Where it stands" returns almost word for word as "Status" on Vesta, Oddlings and STP.
  - The STP problem appears in the glance, then about 300 px later in the body.
  - "Product Owner and Team Lead" appears 3× on the STP page and twice in one Work row (`ev/ev-work-stp-row-dup.png`).
- *Fix:* Status keeps only what's new. Cut the STP body's first sentence and the role from its breadcrumb and Work type column.

**6. Vesta is 8,888 px.**
- *Fix:* Fold "Why I built it" into "What it is". Show the feature shots as two pairs. Cut the Stop prose above the path figure to two sentences.

**7. Loose ends on the homepage.**
- *Evidence:*
  - "All work…" floats below the band (`ev/ev-allwork-void.png`).
  - "Selected work" sits outside the Vesta band (`ev/ev-selected-work-label.png`).
  - The Vesta cover is an unreadable window.
- *Fix:* Put the link inside `.show--stp` and the label inside the band. Crop the cover to Stop plus "$0.42 / $2.00 today".

**8. The showcase morph double-exposes.**
- *Evidence:* The clip's live frame crossfades over the case poster (`ev/ev-vt-double-exposure.png`).
- *Fix:* `::view-transition-old(vt-vesta) { animation: vt-leave 120ms both }`.

**9. About is under-composed.**
- *Evidence:* The portrait is 1.16× its source on 2× screens. At 768 there's a dead quadrant of about 400×375 px. The h1 is a 15 px label and the headline only 48 px.
- *Fix:* A 230 px portrait, the headline beside it below 960 px, and the headline as the h1 at page-head size.

**10. Copy still written for him** (see §6).

## 5. Regressions

**None found in:**
- Overflow: 14 routes at 11 sizes from 320 to 2560.
- axe: 0 violations in 28 runs.
- Console: clean, except the expected 404 on `/nope/`.
- Focus ring and skip link.
- Menu: focus goes to the first link, Escape returns it to the toggle, leaving closes the menu, scroll is locked.
- Play/Pause: the label and aria stay in sync, a viewer's pause sticks, the clip pauses off screen.
- Reduced motion: 0 durations over 20 ms, no playback.
- No-JS: no hidden text and native controls.
- View transitions: Vesta, Oddlings and STP morph from the cover and the showcase without errors.

**New in this commit:**
- The frozen opening (flaw 1).
- The `dd` indent (flaw 3).
- Cover → Fenergo only crossfades.

## 6. Copy findings

The CV matches the site. The STP role, test counts and offer lock match its README and evidence ledger. "Every day", "composed" and "known-good" trace to Marco's own pages or the repos.

**Still unsourced:**
- Home band: "I care how software looks and feels as much as how it runs" (agent, `cd92373`). → "It's where my interest in design comes from."
- Lesson lead-ins: "The rules are the product", "Measure before you promise… That changed the roadmap", and "Cancellation needed more design than the happy path" (reworded in `6d30c98`). → Keep the facts only.
- Oddlings: "keeps beginners moving while still rewarding accuracy". DECISIONS records only the 15 s choice. → Cut.
- STP: "a known-good replay scenario kept the demo working" reads as though it happened. → "The demo kept a known-good replay in case a network dependency failed."
- Experience lede: "the degree", but two degrees are listed.

**Owner:** the current team's start month, and EventStoreDB/DynamoDB on the CV.
