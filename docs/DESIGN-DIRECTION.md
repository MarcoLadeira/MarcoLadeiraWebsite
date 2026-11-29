# Design direction

## Process

1. **Research.** A research pass studied Linear, Vercel (Geist and the Web Interface Guidelines), Brittany Chiang, Rauno Freiberg, Emil Kowalski, Stripe, Apple, Framer and four other live personal sites (jakub.kr, paco.me, devouringdetails.com, dennissnellenberg.com). It looked at the sites in a browser, read their guidance as text, compared fonts by rendering them, and checked contrast with a script. Hiring-manager guidance came from the Ladders eye-tracking study and from engineering-leader interviews.
2. **Three prototypes.** Each was a static homepage built from Marco's real content and media. All three were rendered at 1440 px and 390 px.
   - **A, Premium contemporary technology:** Geist, a mixed-case name, a portrait card and rounded cards.
   - **B, Refined Swiss editorial:** a full-width uppercase name, a 12-column hairline grid and an indexed project list.
   - **C, High-end cinematic product portfolio:** a condensed uppercase name over a full-height portrait, with full-bleed project scenes.
3. **Independent review.** A separate reviewer scored the screenshots without seeing the code. Scores out of 10:

   | Criterion | A | B | C |
   |---|---|---|---|
   | Visual distinction | 4 | 7 | 7 |
   | Credibility | 7 | 8 | 6 |
   | Mobile | 7 | 7 | 6 |
   | Maintainability | 8 | 9 | 4 |
   | Memorability | 3 | 7 | 8 |

   B won. The reviewer called A "a Framer template". C's portrait was upscaled about four times and blurred, and its slogans read as marketing.

## The direction: dark Swiss editorial with a cinematic product stage

The structure comes from B: a 12-column grid, hairline rules, an asymmetric layout, and the full uppercase name as the identity. Two things come from the other prototypes:

- **From C:** project media gets real scale, and the hackathon team photo is used.
- **From A:** screenshots sit in frames, project status labels are explicit, and every project row is one link.

Things that were rejected:

- Product-launch slogans
- A different background theme for each project
- Pill-button templates
- Rounded card grids
- Monospace labels

### Identity

- **MARCO LADEIRA** is set in ML Display, a renamed subset of Mona Sans (OFL), at width 112.5 and weight 600.
  - The homepage sets it across the full grid width. On narrow screens it stacks as MARCO / LADEIRA.
  - The masthead uses the same face at width 125, weight 560, tracked +0.16em, at 13 px.
- There is no monogram and no logo.

### Type

- **Display** is ML Display (Mona Sans, wdth 100–125, wght 450–700). It is used only for the name, page titles and large figures.
- **Text** is Instrument Sans (OFL, wght 400–700): warm, crisp and readable on dark backgrounds.
- Code uses the system monospace font. No third family is downloaded for it.
- Labels are in sentence case. The only uppercase is the name.

### Colour

The surfaces are warm near-blacks. Text is warm off-white, and the secondary greys are warm too, so their temperature never clashes with the text. There is one accent, champagne `#C9A978`. It is used for focus rings, the "current" marker, and the hover underline on links, and nowhere else. The owner's suggested periwinkle `#788BFF` was tested and rejected: it scores low on APCA for small text, and it sits in the indigo family that reads as generic SaaS. Each project's own colours appear only inside its screenshots.

### Composition

Each project gets its own stage within one system:

- **Vesta:** a dark product window shown at large scale.
- **ONE Oddlings:** desktop and phone side by side on the game's own warm paper colour, kept inside the frame.
- **SaveThePlanet:** a forecast screen alongside the team photo.

Each case study follows its own order of sections rather than a shared template.

### Motion

The language is short and quiet, using Emil Kowalski's curves:

| Element | Motion |
|---|---|
| Button press | 140 ms |
| Hovers | 160–200 ms |
| Menu | 300 ms in, 200 ms out |
| Image reveals | 700 ms, clip and scale, once |
| Name | One entrance; skipped with reduced motion |
| Page transitions | 200 ms cross-document View Transition crossfade, where supported |

There is no scroll hijacking, no splash screen and no custom cursor. Body text never animates.

The full system is in `DESIGN-SYSTEM.md`.
