# Design research — phase 3

Written before implementation, 29 November 2026. This note gathers principles, not designs to copy. The visual system is in `DESIGN-SYSTEM.md`, and the earlier prototype study is in `DESIGN-DIRECTION.md`.

## References and what each one teaches

1. **Linear** (linear.app)
   - Each section uses one short, declarative headline (four to nine words) and one or two sentences, then the product itself.
   - Screenshots are wide and mostly unframed, then cropped tight to one feature at a time.
   - Small sub-features sit in a figure grid ("Fig 0.1") with one-line captions. That editorial device makes product UI read like evidence, not decoration.
   - Transitions come from changes in layout rather than dividers.
2. **Raycast** (raycast.com)
   - The hero for a developer tool can be text-led. The product is then shown as close-ups of specific states (a result list, an expanded snippet), not as full desktop captures.
   - Each section opens with a punchy title and one or two lines.
3. **Stripe**
   - Product UI is cropped and placed to explain one idea at a time.
   - Long pages keep a strict grid, and colour comes from the product, not the chrome.
   - Captions are written as plain statements of what you see.
4. **Apple** (product pages)
   - One idea per screen-height.
   - A short, large headline, then a single image that proves it.
   - Typographic scale changes signal chapter changes.
   - Specs are set as quiet tabular data under the spectacle.
5. **Vercel / Geist**
   - A strict neutral scale, tabular numerals and one accent.
   - Grid lines as structure rather than ornament.
   - Interaction states are small and immediate.
6. **Emil Kowalski**, "Great animations" (emilkowal.ski/ui/great-animations)
   - Keep most UI motion under about 300 ms.
   - Use ease-out for responses to input.
   - Animate only `transform` and `opacity`.
   - Prefer CSS transitions, which can be interrupted, over keyframes.
   - Don't animate actions people repeat.
   - Under reduced motion, swap movement for a fade.
7. **Rauno Freiberg**, "Invisible details of interaction design" (rauno.me/craft/interaction-design)
   - Motion should keep spatial consistency: show where something comes from.
   - It must be interruptible.
   - Respond immediately, then animate past a threshold.
   - Skip animation for frequent actions.
   - Feedback should confirm what happened.
8. **Brittany Chiang** (brittanychiang.com)
   - The engineer-portfolio standard for a 30-second scan: name, role and one-line specialty first.
   - Experience is reverse-chronological, with date, "Role · Company", a few lines and the technologies.
   - The current employer is named twice early.
   - The résumé is one click away.
9. **Pentagram** (pentagram.com/work)
   - One repeatable listing format (client, one-line descriptor, sector).
   - Each project's identity comes from its own material, never from the frame.
   - This is the model for "consistent system, distinct projects".
10. **Swiss international typographic style** (Müller-Brockmann, *Grid Systems in Graphic Design*)
    - A modular grid, flush-left ragged-right text, and hierarchy through size and position rather than decoration.
    - Generous but measured margins.
    - The grid should be felt, not seen.
11. **Studio Freight / Darkroom**
    - Motion as choreography: different elements move by role, and image reveals use masks rather than generic fades.
    - The lesson to avoid from the same studio: smooth-scroll hijacking.
12. **AREA 17 and Instrument case studies**
    - Case studies open with a statement and a large image, then alternate full-bleed media with narrow text chapters.
    - Chapter changes are marked by changes of width and background.
13. **Josh W. Comeau** (joshwcomeau.com)
    - Small, specific moments of delight ("sparkles") attached to real interactions, not ambient decoration.

## Principles taken forward

**Five-second test.** The hero has to answer five things at once:

- Name.
- What he does, as one plain role line.
- Where he works now (Fenergo, Dublin).
- Why it's interesting: enterprise work across three teams, plus products of his own.
- Two actions: see the work, download the CV.

The name must not take the whole first screen. Something real from the work should begin to show by the fold, or straight after it.

**Reading speeds.** Each speed has its own layer:

| Time | What the reader sees |
|---|---|
| 5 seconds | The hero |
| 30 seconds | The Fenergo summary and three named projects, each with a one-line outcome |
| 2 minutes | Project showcases, capabilities with evidence, and the story |
| 5 minutes | Case studies |

**One system, three characters.** The frame stays constant: grid, type, captions and rules. Each project brings its own material and layout:

- **Vesta:** a product-launch band, with a wide window, a short recording and figure-numbered close-ups.
- **ONE Oddlings:** the game's paper, colour and characters, phone and desktop together.
- **SaveThePlanet:** people first. The team photo, then the dashboard, then the problem.

**Contrast in rhythm.** One warm paper section (`#f3ebdd`, the colour of the Oddlings board and art paper) breaks the long dark page at the personal story. That is where the fine-art background lives, so the change of material has a reason.

**Motion by role, not one reveal for everything.**

| Element | Motion |
|---|---|
| The name | Rises once on load, masked by line |
| Photographs and screenshots | Revealed with a clip mask and a slight settle of scale (≤ 700 ms, ease-out) |
| Text | Never moves; it is simply there. Body copy must be readable immediately. |
| The progression | Its rule draws once, and its steps appear in sequence |
| Lists and index rows | A short opacity stagger of at most 40 ms per row |
| Buttons | Press feedback at `scale(0.97)`, 100 ms |
| Links | An underline that draws from the left on hover |
| Menu | Opens from the top with its links staggered |
| Page changes | Cross-document view transitions, where the browser supports them: the project image morphs into the case-study hero, and the masthead stays put |

Everything is interruptible CSS or WAAPI. Under reduced motion, movement is replaced by short fades, and no content waits for JavaScript.

**Typography.**

- One display face (ML Display) is used at three sizes only: the name, page titles, and the project and chapter titles. Everything else is Instrument Sans.
- No text below 14 px.
- Captions are 14 px in a 6:1-contrast grey.
- Tabular numerals for dates.
- Measure of 60–72 characters.
- `text-wrap: balance` on headings and `pretty` on paragraphs.

**Evidence over adjectives.**

- Outcomes are stated plainly: delivered to beta; promoted after a year; rated "Exceeding"; led a team of four.
- Test counts are never the headline.
- AI assistance is acknowledged once per project where it is relevant, not repeated as a label.

## Things deliberately avoided

- Smooth-scroll libraries.
- Custom cursors.
- Splash screens.
- Parallax beyond a few pixels.
- Bento grids.
- Glass.
- Gradients.
- Pill tags.
- Tech-logo walls.
- Section numbering.
- Decorative diagrams. The one diagram allowed (Vesta's request flow) must be factual and labelled.
- Animation libraries: CSS and WAAPI cover everything above.
