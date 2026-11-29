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
