# Design system

All of it lives in `assets/css/site.css` as custom properties and a small set of components. Templates are in `src/components/` and `src/pages/`. The reasoning behind the direction is in `DESIGN-DIRECTION.md`.

## Identity

- **Wordmark.** `MARCO LADEIRA` set as text, never as an image.
  - Masthead and footer: ML Display, width 125, weight 560, 13 px, +0.16 em tracking.
  - Homepage `h1`: the name at width 112.5, weight 600, sized with container units (`11.05cqi`) so it spans the grid on one line from 700 px up. Below that it stacks as MARCO / LADEIRA at `20.6cqi`.
- There is no logo, monogram or initials. The favicon is two rules on a dark tile, off-white and champagne, drawn from the accent rule on the social cards.

## Type

| Role | Face | Size | Notes |
|---|---|---|---|
| Name, page titles, case titles, big numbers | ML Display (Mona Sans subset, OFL, renamed per its Reserved Font Name) | `--fs-h1` 44→104 px | `font-stretch` 112.5 %, −0.025 em, line-height 0.95 |
| Section and block titles | ML Display, width 100 | `--fs-h2` 28→44 px | −0.022 em |
| Sub-headings, list titles | Instrument Sans 560 | `--fs-h3` 19→22 px | |
| Lead / intro | Instrument Sans 400 | `--fs-lead` 19→24 px | line-height 1.42 |
| Body | Instrument Sans 400 | `--fs-body` 16→17 px | line-height 1.6, measure about 66 ch |
| Meta, captions | Instrument Sans | 13–14 px | sentence case, never uppercase |
| Code | system monospace | 13 px | no third family is downloaded |

Font files: `assets/fonts/ml-display.woff2` (41 KB) and `instrument-sans.woff2` (30 KB). Both are preloaded. The italic file (32 KB) loads only where italics are used.

## Colour

| Token | Value | Use | Contrast on `--bg` |
|---|---|---|---|
| `--bg` | `#0b0b0c` | page | — |
| `--bg-2` / `--surface` / `--raised` | `#101011` / `#151516` / `#1c1c1e` | insets, code, media backing | — |
| `--line` / `--line-2` / `--line-3` | off-white at 11 / 20 / 36 % | hairlines, rules, outlines | — |
| `--text` | `#f2efe8` | headings, emphasis | 17.1:1 |
| `--body` | `#d6d1c7` | paragraphs | 12.9:1 |
| `--muted` | `#aca79d` | meta, secondary copy | 8.2:1 |
| `--subtle` | `#8f8a82` | captions, numbers | 5.7:1 |
| `--accent` | `#c9a978` champagne | focus ring, current nav and team, link hover underline | 8.8:1 |

Rules:

- The accent is never used as a fill for large areas.
- There are no gradients except the faint card wash on the Fenergo work card.
- There are no glows.
- Project colours stay inside each project's own media.

## Grid and space

- `.wrap`: max width 1520 px, side padding 20→48 px.
- From 960 px, sections use a 12-column grid (`.section__grid`). A 4-column side label sits beside 7 columns of content. Every section opens on a full-width hairline with a sentence-case label, numbered `01`–`05` on the homepage.
- Section rhythm is `--section` (72→144 px). Pages with long lists use `.section--tight` (48→80 px).
- Radii come in three sizes: `--r-s` 6 px (buttons, portrait), `--r-m` 10 px (media frames), `--r-phone` 26 px.

## Components

- **Masthead:** sticky, with a hairline once the page scrolls. Holds Work, Experience, About, Contact, and a separate CV download. Below 760 px, a Menu button opens a full-height sheet.
- **Hero:** the name, then a hairline and three columns: a square portrait (grayscale, never upscaled past its 460 px source), a two-tone lead (role in full contrast, the rest muted) with actions, and quiet links.
- **Progression** (`components/progression.mjs`): two tracks, deliberately separate. The title track shows Graduate → Associate. The team track shows platform → AI initiative (completed) → current team. The current item carries the accent dot.
- **Project row** (`components/work.mjs`): stage plus text, alternating sides. The heading link stretches over the whole row, and a focus ring outlines the row. Each stage is one of three kinds:
  - `window`: a dark product frame (Vesta)
  - `play`: the game's warm paper, with desktop and phone (Oddlings)
  - `duo`: the screen and the team photo (SaveThePlanet)
- **Case-study blocks:** each case study is an ordered list of blocks in `src/data/projects.mjs`, so every project reads in its own order. Block types: `text`, `features` (media and copy, alternating), `challenge` (with an optional code excerpt), `decisions` (table), `notes`, `status`, `lessons`, `video`, `media`, `gallery`, `flow`, `role`, `provenance` and `demo`. A sticky contents list appears from 1100 px and marks the section being read.
- **Capabilities:** a ruled grid of four, with no cards and no icons.
- **Closer and contact:** a large display line, the email as one large link with a copy button (JS only), and three plain buttons.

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
