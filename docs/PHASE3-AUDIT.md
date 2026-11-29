# Phase 3 baseline audit

Independent audit of the site as deployed at the start of phase 3 (production `7cdd256`, 29 Nov 2026, 19:11 build). Written by a reviewer agent that had not built the site. Evidence files it mentions (`ev-*.png`, `vp/`, `motion/`) were kept outside the repository with the other review captures; the before screenshots are on the `design-artifacts` branch.


Measured on the 19:11 build: the generated HTML plus the CSS and JS as they stood before 20:38. At 20:38 another process removed the homepage hero→masthead handoff (`site.css`, `site.js`), which affects item 16, and CSS line numbers below may now be off by one. Only Chromium was available. Evidence is in this folder (`ev-*`, `vp/`, `motion/`).

## 1. Scorecard

| # | Category | /10 | Cause |
|---|---|---|---|
| 1 | First impression | 6 | Strong name, but the 1440×900 fold is name, a small photo and a grey paragraph; work starts at y=983 |
| 2 | Art direction | 5 | Default dark-Swiss dev-portfolio look; the big name is the only idea |
| 3 | Typography | 7 | Good faces; the scale cliff (152→56→36→24→14 px) makes everything after the hero small |
| 4 | Colour palette | 5 | Accent used in about five tiny places; Oddlings' cream panel is the loudest field |
| 5 | Layout | 6 | One "label 1–4 / content 6–12" pattern everywhere; 290 px dead gaps in the hero |
| 6 | Composition | 5 | Only the project stages are composed; nothing bleeds, overlaps or changes scale |
| 7 | Visual hierarchy | 5 | Fenergo title 36 px vs project names 56 px and the Gmail address 52 px |
| 8 | Whitespace | 6 | Generous but undirected (~150 px void after the hero) |
| 9 | Navigation | 7 | Clear, CV in nav; empty masthead corner on Home; Writing and Lab footer-only |
| 10 | Information architecture | 6 | Fenergo in both Work and Experience; `/updates/` titled "Notes" under Writing |
| 11 | Personal branding | 4 | Wordmark only; no positioning line or ownable device |
| 12 | Human personality | 4 | One fine-art sentence and one low-res moody photo |
| 13 | Professional credibility | 7 | Specific and honest; undercut by "Current team", "a few months", "not a certification" |
| 14 | Project presentation | 6 | Distinct stages, but identical text blocks and 8–10 px UI text |
| 15 | Case study quality | 7 | Real substance; one template for all three; Fenergo has no artefact |
| 16 | Content readability | 7 | Good line length; lots of 13–14 px grey secondary text |
| 17 | Content accuracy | 8 | Fact-checked; vague dates and team names remain |
| 18 | Content repetition | 3 | Same team grid on three pages; promotion stated 3× on one screen |
| 19 | Recruiter experience | 6 | Role and CV instant; Fenergo 3.1 screens down (4.1 on mobile) |
| 20 | Mobile usability | 6 | No overflow, good menu; CTAs below the fold at ≤375 px; 7,082 px page |
| 21 | Tablet usability | 5 | 1024 px: team columns 119–144 px wide |
| 22 | Desktop usability | 7 | Clean and fast; work below the fold |
| 23 | Animation quality | 5 | Good curves, but only fade-rise, clip reveal and crossfade |
| 24 | Interaction feedback | 4 | Dead nav underline, invisible 1.012 zoom, no press on rows or touch |
| 25 | Accessibility | 8 | axe: 0 violations on 13 of 14 routes; good focus; footer targets 32 px |
| 26 | Performance | 9 | 90–280 KB per page, CLS 0; Oddlings 1.6 MB (video) |
| 27 | Cross-browser | 6? | Unverified: `cqi`, `:has`, view transitions untested in WebKit and Firefox |
| 28 | Consistency | 7 | Over-consistent; label and CTA wording slips |
| 29 | Memorability | 4 | You remember the name and the Oddlings, nothing of Marco's own |
| 30 | Overall craftsmanship | 7 | Engineering craft high; visual craft competent, not exceptional |

## 2. Top 20 weaknesses (ranked)

1. **The fold shows no work.** At 1440×900 and 1280×800 the first project starts at y=983 / 946. The hero row is a 280 px photo, a 290 px gap, a 480 px grey paragraph and 294 px of empty space (`ev-01-hero-fold-1440.png`). *Fix:* a shorter hero, with a project strip or looping crop inside the first viewport.
2. **There is no positioning.** The lead is a job description in #aea89d. His story (Graduate→Associate in 12 months, a CTO-led AI initiative, his own products) is missing. *Fix:* one white display sentence with proof points.
3. **Fenergo is buried.** Its section is at y=2821 on desktop (3475 on mobile), its title is 36 px, and the hero's "Fenergo" link leaves for fenergo.com. *Fix:* put experience under the hero, link to `/work/fenergo/`, and make the progression a display element.
4. **The latest role is the vaguest.** "Current team: a different team and product area", "2026, a few months", and the labels "First team / Completed / Now" are mixed. *Fix:* a public-level team name, month ranges, one concrete responsibility.
5. **The same content repeats.** The `.prog` grid appears on Home, Experience and Fenergo. The Fenergo page tells each team twice ("temporary" ×3). Experience states the promotion 3× above the fold, and Home shows the email ×3 and the CV ×5. *Fix:* one job per page.
6. **Every section uses one grammar** (label left, content right, under a hairline). *Fix:* statement, index, full-bleed and timeline archetypes with changes of scale.
7. **The three project rows are identical** in stack and 4/8 split; only the screenshot backgrounds differ. *Fix:* a composition and a motion asset per project.
8. **The product imagery is illegible.** Vesta renders at 717 px (334 px on mobile) with UI text of about 8–10 px (`ev-08-vesta-illegible-1440.png`). *Fix:* a 1:1 crop of the work log, Stop and cost.
9. **The capabilities grid is generic.** It takes 531 px on desktop and 1,199 px on mobile (17% of the page) to restate the projects. *Fix:* cut it, or turn it into tags.
10. **The portrait is weak.** A single 460 px source is shown at 280 CSS px (560 needed on 2× screens) and reused on About. The head is cropped and the hand covers the mouth. *Fix:* a photo of at least 1200 px with a clear face, used large or not at all.
11. **The mobile hero hides the CTAs.** On 375×667 they end at 767 px, and they wrap into an uneven 108 px stack. "GitHub" is orphaned at 390 px (`ev-11-mobile-375x667.png`). *Fix:* two equal columns and links on one line.
12. **Tablet squeezes the team columns.** At 1024 px the summaries are 119–144 px wide, with 8-line paragraphs (`ev-12-fenergo-1024.png`). *Fix:* stack below 1280 px.
13. **The motion is generic** (see §4).
14. **Feedback is missing in places.** `.nav__link::after` transitions but no hover rule triggers it (site.css 205–211). The image hover is scale(1.012). Rows and menu links have no `:active`, touch gets nothing, and `--ease-in-out` is unused.
15. **The menu choreography is muddy.** The opacity crossfade overprints the page for ~150 ms (`motion/menu.png`, frames 42–48), and the 200 ms close reads as a cut. The open menu shows no wordmark on Home, and there is a 450 px gap before the meta links.
16. **The homepage masthead corner is empty** (the brand is hidden until the name scrolls away). The concurrent change appears to be removing this.
17. **The accent does no work.** #c9a978 appears only in focus rings, "Now" and underlines. *Fix:* a secondary colour, or per-project tints in type.
18. **Experience leaks credibility.** "Amazon Web Services · not a certification", and LinkedIn Learning items set at the same weight as degrees. *Fix:* compress the training to one line.
19. **Naming and placeholders.** "Notes" lives at `/updates/` and Lab is filed under Writing. Fenergo's Work thumbnail is a text box: "Employer work: described, not shown".
20. **The case studies are long and share one template.** Same head, facts row, contents list and closing blocks; Vesta is 8,424 px. The contents list stays on the last section after scrolling back up. SaveThePlanet gives no outcome, and its team photo covers a UI card (`ev-stp-overlap-1440.png`).

## 3. Section notes

**Homepage**
- **Hero:** the wordmark is excellent. The row below it is three islands, and five contact routes compete.
- **Work heading:** "Two products of my own, and a team I led" is meta-copy, and the label cell is empty.
- **Vesta:** a dark window on a dark lift, the lowest-contrast object on the page, with no Stop button or cost visible.
- **Oddlings:** the best row; the characters brand themselves. The cream panel overpowers the column, the phone is only 21% wide, and the existing gameplay clip is unused.
- **SaveThePlanet:** the only image of people at work, but it is small (34%), overlaps the UI, and has no result.
- **Experience:** credible facts, timid treatment, "Current team" as a heading.
- **Capabilities:** template filler.
- **About teaser:** the best sentence on the site, buried fifth.
- **Contact:** the Gmail address is the second-largest type on the page; the copy button is good.
- **Footer:** standard; the "Updated · RSS · Source" line is a nice touch.

**Other pages**
- **Work:** a clean index with hover thumbnails, let down by the placeholder box.
- **Fenergo:** a strong pull quote, no visual, and every team told twice.
- **Vesta:** the deepest case (the Stop rewrite, the decisions table); the crops cut mid-UI, and on mobile the screens and code are illegible.
- **Oddlings:** the interactive rules demo and the verifier story are outstanding.
- **SaveThePlanet:** the provenance legend is the best "honest data" device on the site.
- **Experience:** right as a CV page, but repetitive and padded.
- **About:** good writing and a useful sticky facts rail, but the same small photo and no life outside work.
- **Contact:** correct but sparse.
- **Writing and Notes:** thin, with muddled naming.
- **Lab:** genuine proof of systems thinking, but hidden.
- **404:** talks about the rebuild rather than helping.

## 4. Motion audit

| Element | Motion | Timing / easing |
|---|---|---|
| Hero name | opacity + 0.28em rise; second word +80 ms | 900 ms, `cubic-bezier(.23,1,.32,1)` |
| `[data-reveal]` | opacity + 12 px rise, stagger 60 ms (capped at 180 ms) | 500 / 600 ms |
| Project media | clip `inset(6% 0 0 0)`→0, image scale 1.035→1 | 700 / 1100 ms |
| Hover | underline colour, arrow +3–6 px, image 1.012, thumbnail 1.04 | 180 / 900 / 600 ms |
| Press | scale .97 on `.button`, `.nav__cv` and copy only | 140 ms |
| Menu | fade −8 px; items at 60 + i×40 ms; 200 ms fade out | 300 / 420 ms, drawer curve |
| Page change | root crossfade, masthead pinned | 200 ms `ease` |

**Generic:** everything fades up from grey on the same curve, and pages crossfade. Nothing in the motion is about Marco or the work.

**Missing:**
- a shared-element transition from a project row to its case-study head;
- a scroll-linked name→masthead handoff;
- a menu that wipes in, then staggers its links;
- press states on rows and links, and touch feedback;
- nav hover;
- product motion on Home (the Vesta log with Stop, an Oddlings swap, SaveThePlanet charts drawing);
- an index hover preview;
- a "Copied" micro-animation.

## 5. Keep

- The full-width uppercase ML Display wordmark: fitted with container units, stacked on mobile, small tracked masthead version.
- The warm near-black and warm-grey palette.
- Instrument Sans, and sentence-case labels.
- A distinct stage per project.
- The case-study substance: the Stop path, the verifier and demo, the provenance legend, the decisions table, the code, "What I learned".
- The fact-check discipline.
- The technical base: static build, CSP, no-JS fallback, reduced motion, focus rings, 44 px targets, copy-email, CV in the nav, pages of 90–280 KB with CLS 0.
- The "Next case study" link.
- Capacity Lab.
