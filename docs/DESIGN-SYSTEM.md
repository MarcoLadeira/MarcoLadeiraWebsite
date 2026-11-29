# Design system

All of it lives in `assets/css/site.css` as custom properties and a small set of components. Templates are in `src/components/` and `src/pages/`. The reasoning behind the direction is in `DESIGN-DIRECTION.md`.

## Identity

- **Wordmark.** `MARCO LADEIRA` set as text, never as an image.
  - Masthead and footer: ML Display, width 125, weight 560, 13 px, +0.16 em tracking.
  - Homepage `h1`: the name at width 112.5, weight 600, sized with container units (`11.34cqi`) so it spans the grid on one line from 700 px up. Below that it stacks as MARCO / LADEIRA at `22cqi`.
  - On the homepage the masthead wordmark stays hidden while the big name is on screen, and fades in once it has scrolled away (`data-past-hero`, set by an IntersectionObserver). Without JavaScript it is always shown.
- There is no logo, monogram or initials. The favicon is two rules on a dark tile, off-white and champagne, drawn from the accent rule on the social cards.

## Type

| Role | Face | Size | Notes |
|---|---|---|---|
| Name, page titles, case titles, big numbers | ML Display (Mona Sans subset, OFL, renamed per its Reserved Font Name) | `--fs-h1` 44→104 px | `font-stretch` 112.5 %, −0.025 em, line-height 0.95 |
| Section titles | ML Display, width 100 | `--fs-h2` 28→36 px | −0.025 em |
| Case-study block titles | ML Display, width 100 | 26→34 px | −0.02 em |
| Pull quote (Fenergo page) | ML Display 560 | 28→52 px | one per page at most, 19 ch measure |
| Sub-headings, list titles | Instrument Sans 560 | `--fs-h3` 19→22 px | |
| Lead / intro | Instrument Sans 400 | `--fs-lead` 19→24 px | line-height 1.42 |
| Body | Instrument Sans 400 | `--fs-body` 16→17 px | line-height 1.6, prose measure 38 rem (about 70 characters) |
| Meta, captions | Instrument Sans | 13–14 px | sentence case, never uppercase |
| Code | system monospace | 13 px | no third family is downloaded |

Font files: `assets/fonts/ml-display.woff2` (41 KB) and `instrument-sans.woff2` (30 KB). Both are preloaded. The italic file (32 KB) loads only where italics are used.

## Colour

| Token | Value | Use | Contrast on `--bg` |
|---|---|---|---|
| `--bg` | `#0e0d0b` warm near-black | page | — |
| `--bg-2` / `--surface` / `--raised` | `#13120f` / `#181613` / `#1f1d19` | insets, code, media backing | — |
| Vesta lift | `#1b1915` | the padded surface under Vesta's dark product shots | — |
| `--line` / `--line-2` / `--line-3` | warm off-white at 11 / 20 / 36 % | hairlines, rules, outlines | — |
| `--text` | `#f3efe7` | headings, emphasis | 16.9:1 |
| `--body` | `#d7d1c6` | paragraphs | 12.8:1 |
| `--muted` | `#aea89d` | meta, secondary copy | 8.2:1 |
| `--subtle` | `#928c82` | captions, numbers | 5.8:1 (5.3:1 on the Vesta lift) |
| `--accent` | `#c9a978` champagne | focus ring, current nav item, the current team's "Now", link hover underline | 8.7:1 |

Rules:

- The accent is never used as a fill for large areas.
- There are no gradients.
- Greys are warm throughout, so they never look blue next to the off-white text.
- Legends and markers (the SaveThePlanet provenance key, flow numbers, notices) use greys, not the accent.
- There are no glows.
- Project colours stay inside each project's own media.

## Grid and space

- `.wrap`: max width 1520 px, side padding 20→48 px.
- From 960 px, sections use a 12-column grid (`.section__grid`). The side label takes columns 1–4 and the content starts at column 6, so the gap is a full column. Every section opens on a hairline with a sentence-case label. There are no section numbers.
- Every page ends with the same space before the footer (`main` bottom padding), so no component carries its own bottom margin.
- Section rhythm is `--section` (72→144 px). Pages with long lists use `.section--tight` (48→80 px).
- Radii: `--r-s` 6 px (buttons), `--r-m` 10 px (media frames), 8 px for a frame inside a stage, 2 px for photographs of people.

## Components

- **Masthead:** sticky on a solid `--bg` (no blur), with a hairline once the page scrolls. Holds Work, Experience, About, Contact, and a separate CV download. Below 760 px, a Menu button opens a full-height sheet.
- **Hero:** the name, then a hairline and two blocks: a square portrait in columns 1–3 (grayscale, never upscaled past its 460 px source), and from column 6 a two-tone lead (role in full contrast, the rest muted, 30 ch measure), the actions, and one quiet row with the full email, LinkedIn and GitHub.
- **Progression** (`components/progression.mjs`): two labelled tracks, deliberately separate so a title change is never read as a team change. *Title* is one line: Graduate (Sep 2025 – Sep 2026) → Associate (Sep 2026 – present). *Teams* is three ruled columns: First team, Completed, Now. Only "Now" is in the accent. The compact version (homepage) uses one-line summaries.
- **Project row** (`components/work.mjs`): text first in columns 1–4 (number and category, name, one-line card, Role and Status, "Case study"), media in columns 6–12, bottom-aligned. The name link stretches over the whole row, and a focus ring outlines the row. Each stage is one of three kinds:
  - `window` + `lift`: Vesta's dark product frame on a padded warm surface on the homepage, so it never dissolves into the page
  - `play`: the game's warm paper with the desktop board; from 700 px a phone sits inset at the bottom right (hidden below that, so the board stays readable)
  - `duo`: the SaveThePlanet screen at 84 % width with the team photo overlapping its lower right corner (stacked below it on phones)
- **Work index** (`/work/`): a typeset list, one row per piece of work: name, kind, role, year and status, and a 16:10 thumbnail. The Fenergo row has a text tile ("Employer work: described, not shown") instead of a picture, because there are no employer screenshots.
- **Case-study openings** differ on purpose:
  - Fenergo: no image; the two-track progression runs full width under the title.
  - Vesta: the product window on a full-width `--bg-2` band.
  - ONE Oddlings: the game's paper (`#f3ebdd`) edge to edge, with the Today screen on desktop and a run on the phone (the homepage and the recording show different screens).
  - SaveThePlanet: the dashboard with the team photo overlapping it, on the page itself.
- **Feature rows** (case studies): wide screenshots run the full measure (max 52 rem) with the title and copy underneath in a 1:2 split; narrow ones (a menu) sit at their natural size with the copy beside them. All share the left edge.
- **Rules demo** (Oddlings): on the game's paper with dark ink, the board in the game's navy.
- **Case-study blocks:** each case study is an ordered list of blocks in `src/data/projects.mjs`, so every project reads in its own order. Block types: `text`, `features` (media and copy, alternating), `challenge` (with an optional code excerpt), `decisions` (table), `notes`, `status`, `lessons`, `video`, `media`, `gallery`, `flow`, `role`, `provenance` and `demo`. A sticky contents list appears from 1100 px and marks the section being read.
- **Capabilities:** a ruled grid of four, with no cards and no icons. The "Seen in" lines share a baseline.
- **Closer and contact:** the label "Contact", one sentence, the email as one large link with a copy button (JS only), then a sentence with LinkedIn, GitHub and the CV.
- **Footer:** the wordmark, a two-column Site list, an Elsewhere list, and a meta line (place, last updated, RSS, source).

## Homepage order

Name and intro → Selected work (three project rows, then a link to all work) → Experience (the Fenergo progression) → What I work on → About → Contact. Work comes straight after the hero so a visitor sees it within one scroll.

## Motion

Curves are Emil Kowalski's: `--ease-out cubic-bezier(.23,1,.32,1)`, `--ease-in-out`, `--ease-drawer`.

| What | How |
|---|---|
| Name | One 900 ms rise on load, 80 ms stagger. Never hidden first (it's the LCP on mobile). |
| Below-the-fold blocks | Fade with a 12 px rise, 500–600 ms, once, staggered by at most 3 × 60 ms. |
| Media | `clip-path` reveal from 6 % plus a 1.035 → 1 settle, 700–1100 ms, once. |
| Links and buttons | 180 ms colour and underline. Button press scales to 0.97 over 140 ms. Arrows nudge 3–4 px. |
| Menu | 300 ms in with the drawer curve, 200 ms out. Items stagger by 40 ms. |
| Page changes | 200 ms cross-document View Transition where supported. |
| Clip | Muted, plays only while visible, pauses off-screen. A viewer's pause sticks. It never autoplays under reduced motion. |

`prefers-reduced-motion: reduce` turns all of this off. Without JavaScript, nothing is ever hidden: reveal styles only apply under `html.js`, and a boot timer removes that class if `site.js` hasn't confirmed within 2.5 s.

There is no smooth scrolling, scroll hijacking, custom cursor or splash screen.

## Accessibility

- Skip link, a visible `:focus-visible` ring in the accent colour, and touch targets of at least 44 px.
- Headings never skip a level. Every image has written alt text. Tables have scoped headers. Decorative icons are `aria-hidden`.
- The menu is a disclosure (`aria-expanded`). Escape closes it and focus returns to the toggle. It never traps focus.
