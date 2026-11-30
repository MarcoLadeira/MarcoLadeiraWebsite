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

- **Masthead:** sticky on a solid `--bg` (no blur), with a hairline once the page scrolls. The uppercase wordmark is always visible and always leads home. Holds Work, Experience, About, Contact, and a separate CV download; the current page is underlined in the accent, and links underline on hover. Below 760 px, a Menu button opens a full-height sheet (two columns on landscape phones). Without JavaScript, "Menu" is a link to the footer's site links.
- **Hero** (homepage):
  - The name sits on one line from 700 px (ML Display 125 % width, `11.18cqi`, so the ink meets the grid edges exactly) and stacks below that (`21.7cqi`). Landscape phones use a smaller name and put the row in three columns.
  - Under a hairline come three blocks. A 4:5 portrait takes columns 1–2; the portrait is never inside the name. A positioning line, "Software engineer and product builder.", sits in display type. The role at Fenergo, Dublin, comes in full contrast, then Marco's line "Building enterprise software, AI systems and products of my own." and two actions (Get in touch, Download CV). On tablets the portrait sits beside the line and the intro runs full width.
  - The four pieces of work follow as **cover lines**: a 2:1 thumbnail, the name and a one-line descriptor. Fenergo gets a typographic tile, "Graduate → Associate", sized in `cqi` so it fits any tile; there are no employer screenshots. Phones stack the portrait beside the positioning line, then the lead and actions, then the cover lines as rows.
- **Fenergo summary** (homepage): the title on the left and the detail on the right.
  - *Titles:* Graduate → Associate, in display type.
  - *Teams:* three dated rows. The completed initiative carries a tag; the current team's dates are in the accent.
  - *Proof:* one sentence, "Promoted a year after joining, and rated Exceeding in my performance review." No stat strip.
- **Showcases** (homepage): one frame (kicker, name, one line, "Read the case study") and three compositions on bands that sit edge to edge. The "Selected work" label opens the Vesta band and the "All work" link closes the SaveThePlanet one.
  - *Vesta* runs on a full-bleed band in Vesta's own near-black (`#07090e`), with a muted recording of a run and Stop (copy beside it from 1200 px) that plays only while visible, with one Play/Pause button, plus two close-ups whose widths follow their aspect ratios so they share a height and a caption line.
  - *ONE Oddlings* runs on the game's paper (`#f3ebdd`, dark ink), text left and media right: the desktop board, plus the phone from 600 px.
  - *SaveThePlanet* runs on the deep green of its own sidebar (`#062620`) and is people first: the team photo under the text, then the four steps and the dashboard.
  - On phones the picture always comes before the bullet points and the link.
- **What I work on:** four ruled rows: capability, one line, and links to where it can be seen.
- **Story:** the one light section that isn't a project, on the palette's stone (`#d7d1c6`). It is typographic: a large display line, "From fine art to software.", two sentences and a link to About. There is no second portrait.
- **Closer:** a short invitation in display type, the email as one large link with a copy button (JS only), and LinkedIn and GitHub.
- **Progression** (`components/progression.mjs`, on Experience and the Fenergo case study): two labelled tracks, deliberately separate so a title change is never read as a team change. Team entries lead with dates; the completed initiative is tagged and the current team's dates are in the accent.
- **Experience:**
  - The Fenergo chapter keeps its head sticky on the left, with one proof line, and the full progression on the right.
  - A timeline uses the years as the spine (large, quiet numerals, sticky on desktop).
  - "Skills, and where I used them" is a definition list linking every skill to evidence.
  - Training and languages sit side by side, then the CV band.
- **Case studies:**
  - Each opening differs:
    - *Fenergo:* the promotion in display type, one title per line, then a dated map of the three teams. Each team's section has a Stack list beside the prose. There is no image or diagram, by design.
    - *Vesta:* its recording, on Vesta's near-black.
    - *ONE Oddlings:* the game's paper edge to edge.
    - *SaveThePlanet:* the dashboard and the team photo side by side, on its green.
  - An **at-a-glance** band follows: problem, what was built, role and status, then year and stack. That is the 30-second version.
  - The ordered blocks follow, with a sticky contents list from 1100 px that tracks the section being read.
  - Two measures only: text at 38 rem (prose, intros, notes, code, the verifier card) and the full column (pictures, tables, the Stop path, role and provenance lists).
  - Block types are `text`, `features`, `challenge` (optionally with a **path** of steps and a code excerpt), `decisions`, `notes`, `status`, `lessons`, `video`, `media`, `gallery`, `flow`, `role` (optionally with an intro) and `provenance`. Reflections are only kept where Marco wrote them; facts go in `notes`.
- **Feature rows:** wide screenshots run the full measure (max 52 rem) with the copy underneath; narrow ones sit at natural size beside it. All share the left edge.
- **Work index** (`/work/`): a typeset list with name, kind, role, year and status, and a thumbnail. The Fenergo row uses a text tile.
- **About:** a 4:5 portrait (230 px, the size its source supports) beside the h1, a display-size "I'm Marco, a software engineer at Fenergo in Dublin." Then art and computing, work, what I build and what I care about (in Marco's own words), with the facts and actions in a rail.
- **Footer:** the wordmark, a two-column Site list, an Elsewhere list, and a meta line.

## Homepage order

Hero (with the four cover lines) → Fenergo → Selected work (Vesta, ONE Oddlings, SaveThePlanet, then all work) → What I work on → Story → Contact. The page reads at four speeds:

| Time | What the reader gets |
|---|---|
| 5 s | The hero |
| 30 s | The cover lines and the Fenergo summary |
| 2 min | The showcases and capabilities |
| 5 min | The case studies |

## Motion

Curves are Emil Kowalski's: `--ease-out cubic-bezier(.23,1,.32,1)`, `--ease-in-out`, `--ease-drawer`. Motion is assigned by role, so the page never does one thing everywhere.

| What | How |
|---|---|
| Name | One 900 ms rise on load per word, 90 ms apart. It is the first thing painted. |
| Hero portrait | Unmasks from the bottom (`clip-path`) over 1 s, while the image settles from 1.12 to 1. |
| Hero text | Fades in place, 600 ms, after 260 ms. |
| Body text blocks | Fade in place, 420 ms, once. Text never travels. |
| Pictures and screenshots | `clip-path` reveal from 6 % plus a small scale settle, once. |
| Lists (teams, capabilities, skills, Stop path) | Items arrive in order, 55 ms apart, each with a 6 px settle. |
| Links and buttons | 180 ms colour and underline; arrows nudge 3–4 px. Buttons, cover lines and showcase links press to 0.97–0.985. |
| Cover-line thumbnails | Zoom to 1.06 over 600 ms on hover. |
| Menu | The opaque sheet unmasks from the top (340 ms) and closes upwards (220 ms). Links stagger 40 ms. The page never shows through. |
| Page changes | A cross-document View Transition, where supported. The masthead stays put. The old page leaves in 90 ms and the new one arrives just after, so pages never overprint. The picture you clicked (a cover line or a showcase), if it is on screen, morphs into the case-study opening (420 ms); the Fenergo tile morphs into the promotion. |
| Recordings | Muted; they play only while visible (60 %, or 35 % for a case study's opening) and pause off-screen. One Play/Pause button replaces the native controls. A viewer's pause sticks, and they never autoplay under reduced motion. |
`prefers-reduced-motion: reduce` turns all movement off; only instant states remain. Without JavaScript, nothing is ever hidden: reveal styles only apply under `html.js`, and a boot timer removes that class if `site.js` hasn't confirmed within 2.5 s.

There is no smooth scrolling, scroll hijacking, custom cursor, parallax or splash screen.

## Accessibility

- Skip link, a visible `:focus-visible` ring in the accent colour, and touch targets of at least 44 px.
- Headings never skip a level. Every image has written alt text. Tables have scoped headers. Decorative icons are `aria-hidden`.
- The menu is a disclosure (`aria-expanded`). Escape closes it and focus returns to the toggle. It never traps focus.
