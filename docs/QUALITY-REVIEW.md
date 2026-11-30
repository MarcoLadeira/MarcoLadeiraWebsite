# Quality review

Independent reviewers judged the site from screenshots, the running local build and the source. They had not written any of it and were not shown the reasoning behind it. Each round was followed by an implementation pass. Scores are recorded as the reviewers gave them, before the fixes that followed.

How prototypes A, B and C were reviewed and chosen is in `DESIGN-DIRECTION.md`.

## Round 1: first full build

- **Design reviewer:** 5.5 / 10 overall, 6 for the homepage, with 25 ranked issues.
- **Recruiter and fact-checker:** page scores between 4 and 7, and a list of factual and copy problems.

What changed in response:

- **Facts:**
  - The AI initiative is always in the past tense.
  - No reporting line to the CTO.
  - "First AI initiative" removed.
  - ORO is described as front-end lead.
  - Vesta's absolute claims ("cheapest model", "stopped instantly") narrowed.
  - SaveThePlanet credits the four-person team, including in structured data.
  - The January 2026 note edited to remove internal detail, with a dated notice.
  - Private details taken out of the claim ledger.
- **Design:**
  - Warmer palette and a smaller section-title scale.
  - Section numbers removed.
  - The masthead wordmark hands off from the big name.
  - Project rows put the text first.
  - The progression split into separate title and team tracks.
  - The work index became a typeset list.
  - Vesta's dark screenshots sit on a lifted surface.
  - The Oddlings phone is hidden on small screens.
  - SaveThePlanet's team photo overlaps the screen.
  - The footer, flow, provenance markers and notices were tidied.
  - Build-time curly quotes.
- **Media:** Vesta re-captured with a denser running state and cropped feature shots. The media script now prunes unused variants.

## Round 2: after the first pass

| Area | Design /10 | | Area | Recruiter /10 |
|---|---|---|---|---|
| Overall | **6.5** | | First impression (10 s) | 7 |
| Homepage | 6.5 | | Clarity of role and level | 8 |
| Work index | 6 | | Credibility | 6 (7.5 on page copy alone) |
| Fenergo | 5.5 | | Fenergo case study | 5 |
| Vesta | 7 | | Vesta case study | 8 |
| ONE Oddlings | 7 | | ONE Oddlings case study | 8 |
| SaveThePlanet | 6.5 | | SaveThePlanet case study | 8 |
| Experience | 6.5 | | CV | 7 |
| About / Contact | 6.5 / 7.5 | | Overall hireability signal | 7 |
| Writing / Lab | 5.5 / 7 | | | |
| Mobile | 6.5 | | | |
| Typography / Colour / Motion | 7.5 / 7 / 7 | | | |

The design reviewer found no WCAG 2.2 AA failures and no horizontal overflow from 320 to 1920 px. The recruiter found no AWS certification claim, no CTO reporting line, no current-tense AI initiative, no detail about the current team's product, no Microsoft link or win, and no reply-time promise on any page, the CV, the JSON-LD or the social cards.

### Fixed after round 2

**Blockers raised by the recruiter**

1. The unit test that guards against personal and employer-internal phrases spelled those phrases out, in a file the site served. The list now lives in an untracked local file (`tests/private/guards.json`). The test reads it when it is present.
2. Internal folders (`docs/`, `src/`, `tests/`, `scripts/`, `README.md`, package files) are left off the public site through `_config.yml`, replacing `.nojekyll`. They remain readable in the public repository.
3. `HANDOFF.md` still said the AWS certification had been confirmed. It has been rewritten.

**Facts and copy**

- **AWS:** the March 2026 note is retired, and its URL redirects to Writing. The Training entry reads "Exam-prep course: … · not a certification". The course is left off the CV.
- **AI disclosure:** "Sole developer, AI-assisted" on Vesta and ONE Oddlings, everywhere they appear, including the CV. Oddlings gains a "How it's built" line to match Vesta.
- **SaveThePlanet:** the homepage card, the lede and the CV now separate real EirGrid data, replayed forecasts and the simulated fleet.
- **Fenergo:**
  - "From scratch" removed.
  - The first team is dated "Sep 2025 – early 2026".
  - No layout implies he has been Associate since 2025.
  - The note summary is in the past tense and its JSON-LD has `dateModified`.
- **Social titles:** subpages now share as "Page — Marco Ladeira".
- **Hero:**
  - It no longer opens on "temporary".
  - The three-team list now appears once on the homepage, in the Experience section.
  - The current-team sentence is reworded where it repeated.
- **Contact:** "or games" removed.

**Design**

1. The "Next essay / note" titles no longer break: they are a block with an inline arrow.
2. The homepage order is now hero → Selected work → Experience → capabilities → About → Contact. The "Earlier" list is replaced by one "All work" link.
3. Hero:
   - The lead is down from 52 words to 37.
   - The portrait gets a proper column from 640 to 899 px.
4. Case studies open differently:
   - Fenergo: the progression, full width.
   - Vesta: a full-width dark band.
   - Oddlings: the game's paper edge to edge, with a different screen pair from the homepage and the recording.
   - SaveThePlanet: the overlapping team photo.
5. Vesta's feature screenshots share one left edge. Wide ones run the full measure, so their UI text is readable. Narrow ones sit at their natural size.
6. The "Selected work" rule spans its column, and project text aligns to the top of its media.
7. Progression steps no longer misalign when a date wraps. On Experience, the progression sits inside the content column.
8. The capability "Seen in" lines share a baseline.
9. Work index:
   - Wider year and status column.
   - A text tile for Fenergo.
   - The doubled rule removed.
   - Shorter role labels.
10. On small screens, each project's media comes before its text.
11. Solid masthead: no backdrop blur.
12. The Oddlings rules demo sits on the game's paper.
13. The About column lost its stray indent.

### Recorded but not changed

- **Portrait and team photo resolution** (460 px and 480 px sources). They look soft on high-density screens. Higher-resolution originals are needed from Marco.
- **SaveThePlanet hero source** is 1,440 px wide and shown up to about 1,130 css px. A sharper version needs a new capture from the SaveThePlanet app.
- **Essays:** the recruiter felt they read as machine-written. They are Marco's own published words, so they were not rewritten. Suggested next step: one new piece about the Vesta Stop bug.
- **One concrete, employer-safe Fenergo contribution** would lift that page the most. It needs Marco's input.
- **"What I work on"**: the design reviewer would remove it. The brief asks for these four capabilities on the homepage, so it stays, tightened.
- **Native video controls** on the Oddlings clip stay because they are accessible. A custom single button would be prettier.
- **Content edges between page types** (articles, case studies, About) still differ by design: reading pages keep a narrower centred column.
- **A public code sample** from Vesta or ONE: both repositories are private. That is Marco's decision.

## Phase 3 (30 November 2026)

The brief asked for the definitive version of the site: research, a scored audit, and implementation with independent review until each page passes. The baseline audit is in `PHASE3-AUDIT.md`. The reviewers worked from the running local build, screenshots at 320–2560 px, real browser interaction (menu, focus, video, view transitions, reduced motion, no JavaScript) and the source, and they had not seen the work being made. Their reports are on the `design-artifacts` branch under `phase3/reviews/`.

### Scorecard (creative-director review)

Scores are as each round gave them, before the fixes that followed it.

| # | Category | Baseline | Round 1 | Round 2 | Round 3 |
|---|---|---|---|---|---|
| 1 | First impression | 6 | 7 | 8 | 8 |
| 2 | Art direction | 5 | 6 | 7 | 7 |
| 3 | Typography | 7 | 7 | 7 | 7 |
| 4 | Colour | 5 | 6 | 7 | 8 |
| 5 | Layout | 6 | 6 | 7 | 7 |
| 6 | Composition | 5 | 6 | 7 | 8 |
| 7 | Hierarchy | 5 | 6 | 7 | 7 |
| 8 | Whitespace | 6 | 6 | 7 | 7 |
| 9 | Navigation | 7 | 7 | 8 | 8 |
| 10 | Information architecture | 6 | 6 | 7 | 8 |
| 11 | Personal branding | 4 | 5 | 6 | 6 |
| 12 | Personality | 4 | 5 | 5 | 5 |
| 13 | Credibility | 7 | 7 | 7 | 8 |
| 14 | Project presentation | 6 | 7 | 8 | 8 |
| 15 | Case studies | 7 | 7 | 7 | 7 |
| 16 | Readability | 7 | 7 | 8 | 8 |
| 17 | Accuracy | 8 | 8 | 8 | 9 |
| 18 | Repetition | 3 | 4 | 6 | 7 |
| 19 | Recruiter experience | 6 | 7 | 8 | 8 |
| 20 | Mobile | 6 | 6 | 7 | 8 |
| 21 | Tablet | 5 | 6 | 7 | 7 |
| 22 | Desktop | 7 | 7 | 8 | 8 |
| 23 | Animation | 5 | 6 | 7 | 7 |
| 24 | Interaction feedback | 4 | 7 | 7 | 7 |
| 25 | Accessibility | 8 | 8 | 9 | 9 |
| 26 | Performance | 9 | 9 | 9 | 9 |
| 27 | Cross-browser | 6? | 6? | 6? | 6? |
| 28 | Consistency | 7 | 6 | 6 | 7 |
| 29 | Memorability | 4 | 5 | 6 | 6 |
| 30 | Craftsmanship | 7 | 7 | 7 | 7 |
| | **Average** | **5.9** | **6.4** | **7.1** | **7.4** |

Cross-browser stays a question mark: only Chromium was available here.

### Hiring panel and fact-check

| Reader | Round 1 | Round 2 |
|---|---|---|
| Engineering manager | 7.5 | 7 |
| Technical recruiter | 7 | 8 |
| CTO | 7 | 7 |
| Product manager | 6 | 7 |
| International employer | 6 | 6.5 |
| Startup founder | 6.5 | 7.5 |
| **Average** | **6.7** | **7.2** |

Round 3 checked the facts again and found no regressions; its copy findings are in the table below.

### Page gate (pass at 8)

| Page | Round 2 | Round 3 |
|---|---|---|---|
| Home | 8 | 8 |
| Work | 8 | 8 |
| Engineering at Fenergo | 6 | 7 |
| Vesta | 7 | 7 |
| ONE Oddlings | 8 | 8 |
| SaveThePlanet | 7 | 8 |
| Experience | 7 | 8 |
| About | 7 | 7 |
| Contact | 8 | 8 |
| Writing | 7 | 8 |
| Lab | 8 | 8 |
| 404 | 6 | 8 |

Fenergo, Vesta and About, the three pages that failed round 3, were fixed in `f12eb48` (see below). A round-4 re-check was started and then stopped, so they have not been re-scored by an independent reviewer.

### What each round changed

- **Round 1 → fixes:**
  - The Fenergo story is told once per page, and the "Three / Beta / Associate / Exceeding" stat strip is replaced by one sentence.
  - Unsourced lines are removed: a pull quote, About's three principles and two hackathon anecdotes.
  - The team photo alt text is now accurate, and the story section moves onto stone.
  - SaveThePlanet gets its own green field.
  - The list reset now uses `:where()`, and focus inside the masthead no longer scrolls the page.
  - View transitions no longer double-expose.
  - The Vesta clip fits the viewport and has one Play/Pause button.
  - The decisions table stacks on phones, the wordmark ink is on the grid, the landscape menu fits, and the 320 px CTAs match.
- **Round 2 → fixes:**
  - Copy is sourced only: Fenergo, the SaveThePlanet role in the team README's words, and lessons restated as facts. The team is "Current team" everywhere, and the initiative lasted "several months".
  - Vesta opens on its recording, and each case-study opening uses the project's own colour.
  - The homepage morph names the picture that was clicked.
  - The homepage bands sit edge to edge.
  - Landscape and tablet heroes are fixed, and without JavaScript "Menu" becomes a link.
  - Code is set at 13 px, and `/updates/` forwards to Writing.
- **Round 3 → fixes:**
  - The Vesta opening plays on laptop screens (it needs 35 % visible).
  - Case studies use two measures, the 38 rem text measure and the full column.
  - The Fenergo promotion is set in display type as the page's focal point, with each stack listed once, a `dd` reset, and a morph from the homepage tile.
  - The "Selected work" label and "All work" link sit inside the bands.
  - Vesta's cover line shows the work log.
  - About's headline is the h1 and the portrait is sized for its source.
  - The Vesta summary shot, whose sample numbers didn't agree with each other, is removed (Vesta's length: 8,888 → 7,560 px at 1440).

### Recorded but not changed

- **Positioning line.** "Software engineer and product builder." was called generic in rounds 1 and 2. It is Marco's own line from the brief, so it stays.
- **Fenergo diagram.** Round 2 suggested an event-flow diagram for the Fenergo page. It isn't drawn, because it would describe the employer's internal architecture. The page's focal point is the promotion instead.
- **Personality (5/10) and branding (6/10).** Both are limited by having one 460 px portrait and no further personal material. Anything more would have to come from Marco; nothing was invented.
- **AWS line.** Round 2 suggested deleting it. It stays as a neutral course entry ("Exam preparation …", "Course · Amazon Web Services"), off the CV.
- **Owner items** are listed in `HANDOFF.md`: current team start month, STP specifics, the CV technology names, work authorisation, portrait resolution and Oddlings art rights.

### Owner change after round 3

Marco asked not to mention the art background. The homepage story section, the About paragraph and the Experience timeline entry are removed (ledger #94). The homepage now runs hero → Fenergo → selected work → what I work on → contact.
