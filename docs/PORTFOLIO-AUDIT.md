# Portfolio audit — baseline for the reconstruction

Baseline: `master` @ `a341ec4`, the deployed commit. Rendered locally with headless Chrome (served under the Pages base path) at 1440, 768 and 390 px, full page and first viewport, every route including 404 and legacy redirects; the live site was opened in a browser to confirm it serves the same build. Screenshots are kept outside the published site (see `QUALITY-REVIEW.md` for where).

Facts are audited separately in `CONTENT-FACT-CHECK.md`. This file is about what the site looks and reads like.

Homepage copy at baseline: **832 words** inside `<main>` (desktop). Case studies: Vesta 1,138, Oddlings 1,211, SaveThePlanet 934, Fenergo 593.

## Why it reads as a 3/10

It is tidy and careful, but it presents Marco as a set of claims and diagrams rather than a person who builds things. The first viewport is a slogan ("Software that shows its working") and a circuit schematic; the second is four near-identical text-plus-image rows with three statistics each; the third is a seven-row capability table; the fourth repeats the career list; the fifth is a contact block that the footer then repeats. Every section uses the same eyebrow-label → serif heading → grey paragraph rhythm, so nothing is memorable. The cream paper, serif display face and monospace labels look like many 2024 "editorial developer" templates. The content is also out of date in the place that matters most: it says Marco is still one of three engineers on the AI initiative.

## Findings

Severity: **Critical** (wrong or harmful), **High** (hurts the first impression or credibility), **Medium**, **Low**.

| # | Location | Severity | Finding | Evidence | Recommendation |
|---|---|---|---|---|---|
| 1 | Home hero, About, Experience, Fenergo case study, CV, OG image | Critical | The completed three-person AI initiative is presented as Marco's current team and headline achievement. | "One of a three-person engineering team…" is the Associate role summary; hero says he "help[s] build enterprise AI for financial-services compliance". | Rewrite employment as one journey across three teams; AI initiative in the past tense, one chapter. |
| 2 | Experience, CV, JSON-LD-adjacent copy, note | Critical | Lists "AWS Certified Machine Learning — Specialty"; LinkedIn shows an exam-prep course. | `experience.mjs` `certifications` | Remove; list the course as training. Add a regression test. |
| 3 | Home hero | High | Leads with an abstract slogan; the name is a small serif line above it. Role and employer are in body text on the right. Nothing says "a real person". | `home@1440.png` | Name as the hero; one-sentence introduction with role and employer; authentic portrait; two actions. |
| 4 | Home, first and second viewport | High | The schematic is decorative engineering — six boxed uppercase labels wired to four nodes. It needs a caption ("Fig. 1") to be understood and on mobile collapses into a dot matrix. | `home@1440-full`, `home@390-full` | Remove. Let the work itself carry the second viewport. |
| 5 | Home "Selected work", Work index | High | Every project is the same box: meta row, serif name, lede, three-cell stat row, role line, status pill, "Case study" link, image. Four in a row. | `home@1440-full` | Give each project its own composition (Vesta dark product frame; Oddlings colour and play; SaveThePlanet data and team) within one system. |
| 6 | Home, proof rows | High | Vanity numbers lead: "7,900+ Python test functions", "550+ merged pull requests", "20,000 boards", "475 tests". A recruiter can't evaluate them; an engineer distrusts them. | `projects.mjs` `proof` | Remove from the homepage; keep defensible counts in case-study engineering sections. |
| 7 | Fenergo plate | High | The "Public / Stays private" panel with hatched redaction bars is the most prominent Fenergo visual. It draws attention to what isn't there. | `featureVisual("fenergo")` | Replace with a career-progression component; one short confidentiality note. |
| 8 | Home capabilities | Medium | Seven capability rows with numbers and evidence links repeat the projects above. | `capabilities.mjs` | Four capabilities, each anchored to one or two pieces of work. |
| 9 | Home career + contact + footer | Medium | Career list repeats Experience; contact appears as a large dark block and again in the footer ("Have something worth building?"). | `home@1440-full` | One career teaser linking to Experience; one closing contact section; a quiet footer. |
| 10 | Typography | Medium | Newsreader + IBM Plex Sans + IBM Plex Mono: three families, monospace uppercase labels everywhere (eyebrows, dates, captions, status). Serif display at 120 px with an italic accent word reads as a template. | `site.css` | One grotesk family with a wide weight range, optional mono for code only; sentence-case labels. |
| 11 | Colour | Medium | Cream paper `#f2efe7` with brick-red accent and a black contact slab; the dark theme is an inversion rather than a designed surface. | `site.css` tokens | Design dark-first: near-black surfaces, warm off-white text, one controlled accent. |
| 12 | Imagery | High | Oddlings media is from an older preview (board sprites, cast of four). Vesta screenshots are 876 px wide and sit small. No photo of Marco anywhere. | `media.json` | Re-capture Oddlings from the current preview; render Vesta at 2× from its real front-end with fixtures; use the authentic portrait and the hackathon team photo. |
| 13 | Case studies | Medium | Identical 13-section template for every project (Overview, Problem, Why it mattered, My role, Product, Architecture, Hard problems, Decisions table, Testing, Results, Lessons, Status). 1,100–1,200 words before any product is seen in context. Long, monotonous grey text. | `work_vesta@1440-full` | Show the product first; tell each story its own way; push engineering detail lower; cut ~30%. |
| 14 | Architecture "diagrams" | Low | Layer lists drawn as boxed chips with A/B/C markers — read as decoration. | `diagram.mjs` | Keep only where they explain something (Vesta), restyled as a simple, quiet figure. |
| 15 | Navigation | Medium | Six equal items (Work, Experience, About, Lab, Writing, Contact) + CV + theme toggle. Lab and Writing compete with professional work. Small "M" monogram mark contradicts the brief. | `layout.mjs` | Wordmark MARCO LADEIRA; Work, Experience, About, Contact; CV as a distinct action; Writing and Lab in the footer. |
| 16 | Mobile | Medium | Mobile is a shrunken desktop: long single column, hero schematic becomes a dot grid, stat rows wrap to three cramped cells, 9,700 px homepage. | `home@390-full` | Design the mobile hero and project cards on their own terms; shorter page. |
| 17 | Lab | Low | Capacity Lab is a competent calculator but unrelated to the story; it sits in primary nav. | `lab@1440` | Keep URL, demote to footer/Writing; restyle. |
| 18 | Writing | Medium | The AWS note claims a certification; the AI-initiative note is written as current. Essays are generic in places. | `src/content/*` | Correct facts, mark notes as dated history, light edit only. |
| 19 | Contact | Low | "Usually reply within two working days" — unverifiable promise. | `contact.mjs`, contact page | Remove. |
| 20 | Motion | Low | Line-by-line split reveals on every heading, reveal-on-scroll on almost every block; schematic signal pulses. Busy rather than considered. | `site.js` | A small motion vocabulary: one hero entrance, image reveals, hover and press feedback; nothing on body text. |
| 21 | Metadata | Medium | Site description, OG images and CV repeat the outdated positioning and the "shows its working" tagline. | `site.mjs`, `cv.mjs`, OG renders | Regenerate from corrected data. |
| 22 | Deployment history | Info | Phase 2 (PR #3) was merged and reverted within 20 minutes; it had added a GitHub Actions Pages workflow. Pages is served from `master` root by branch deploy. | Actions + deployments API | Keep branch deploy (generated files committed). Reuse only verified Phase 2 assets (portrait, team photo), not its design. |

## What to keep

- The dependency-free generator, escaping `html` templating, single data source, content-hashed assets, CSP, legacy redirects and 404.
- Strict factual tone, honest status lines and the separation of real/simulated data in SaveThePlanet.
- The Oddlings rules demo (a genuine interaction) — restyled.
- Unit and e2e tests (adapted, not deleted).
