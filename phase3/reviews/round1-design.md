# Phase 3 review 1: design and craft

I reviewed the local build in Chromium only, at 30 Nov. Evidence: `shots/p3r1/*`, plus `m/` (measurements, motion frames) and `c/` (crops) here. Scripts: `measure.py`, `menu2.py`, `vt.py`, `video.py`, `toc.py`, `reset.py`, `axe.py`.

## 1. Scorecard (baseline → now)

| # | Category | Base | Now | Note |
|---|---|---|---|---|
| 1 | First impression | 6 | 7 | Work in fold (y=660); generic statement |
| 2 | Art direction | 5 | 6 | Vesta/Oddlings bands; rest default dark-Swiss |
| 3 | Typography | 7 | 7 | Cliff fixed; 68 px meta heads |
| 4 | Colour | 5 | 6 | Project fields; two near-identical creams |
| 5 | Layout | 6 | 6 | New archetypes on Home only |
| 6 | Composition | 5 | 6 | SaveThePlanet photo still covers the UI |
| 7 | Hierarchy | 5 | 6 | A meta heading sits above bigger names |
| 8 | Whitespace | 6 | 6 | 504 px meta band; About void |
| 9 | Navigation | 7 | 7 | Underline works; focus scroll jump |
| 10 | IA | 6 | 6 | Fenergo grid ×3; Lab under Writing |
| 11 | Branding | 4 | 5 | Positioning line is anyone's |
| 12 | Personality | 4 | 5 | Art story; one photo ×3 |
| 13 | Credibility | 7 | 7 | Self-reported rating as a "stat" |
| 14 | Project presentation | 6 | 7 | Recording and crops legible |
| 15 | Case studies | 7 | 7 | One template; Vesta 9,781 px |
| 16 | Readability | 7 | 7 | 14 px floor holds |
| 17 | Accuracy | 8 | 8 | Ledger #11 vs #64; Vesta lede differs |
| 18 | Repetition | 3 | 4 | Team grid + strip ×3; portrait ×2 on Home |
| 19 | Recruiter | 6 | 7 | Fenergo at y=911 |
| 20 | Mobile | 6 | 6 | Menu jumps 430 px; Home 8,989 px (+27%) |
| 21 | Tablet | 5 | 6 | 1024 px columns 275 px; 768 px Home 9,699 px |
| 22 | Desktop | 7 | 7 | Clip 851 px in 832 px |
| 23 | Animation | 5 | 6 | Motion by role; view transition double-exposes |
| 24 | Feedback | 4 | 7 | Underline, press, zoom, "Copied" |
| 25 | Accessibility | 8 | 8 | axe: 1 moderate; focus jump |
| 26 | Performance | 9 | 9 | 157 KB initial, CLS 0 |
| 27 | Cross-browser | 6? | 6? | Chromium only |
| 28 | Consistency | 7 | 6 | Fenergo tile differs; specificity bug |
| 29 | Memorability | 4 | 5 | The work sticks, Marco doesn't |
| 30 | Craftsmanship | 7 | 7 | Sloppy edges |
| | **Average** | **5.9** | **6.4** | |

**Baseline top 20.** Fixed: 1, 3, 8, 11, 12, 14, 15, 16, 18. Partly fixed: 2, 4, 6, 7, 13, 17. Not fixed: 5, 9, 10, 19, 20.

## 2. Page gate (pass = 8)

- **Home 6.5:** flaws 1–3, 5–7, 9, 10, 12–15. The cover labels are cut by the 900 px fold (they end at y=911).
- **Work 6:** the "Employer work: described, not shown" placeholder remains, and Home shows a different tile. The Fenergo row is taller than the others.
- **Fenergo 6:** each team is told twice. The strip touches its rule. At 1024 px, "Completed" wraps and the headings sit 24 px out of line.
- **Vesta 7:** the hero is nearly the same frame as the recording's poster. At 390 px the table cuts words with no scroll cue (`m/vesta-table-390.png`).
- **Oddlings 7.5:** the best page. The phone stops 6 px short of the band's edge (`c/odd-phone-edge.png`).
- **SaveThePlanet 6:** the photo covers the UI (`c/stp-overlap.png`). No outcome, no colour of its own.
- **Experience 6:** a third copy of the grid and the strip. The year spine is half empty.
- **About 6:** the same photo again. The `<h1>` is a 15 px label. The fine-art sentence appears twice.
- **Contact 6.5:** correct but adds nothing.
- **Writing/Lab 6:** doubled rules. Notes leaves its left 40% empty. Lab is filed under Writing.

## 3. Fifteen flaws, ranked

1. **The Fenergo block is repeated.** The same grid and strip appear on Home, Experience and Fenergo (`index.html:135`, `experience/index.html:118`, `work/fenergo/index.html:112`). *Fix:* Home shows titles, team names and a link. Experience keeps the full entries. Fenergo drops the `.fen__team` cards.
2. **The outcome strip is the fake-stats trope.** "Beta" and "Exceeding" are set as 44 px figures. Ledger #11 (not for publication) contradicts #64. *Fix:* delete `.fen__outcomes`. If Marco wants the rating, give it one clause in "Now".
3. **A specificity bug.** `ul[class], ol[class]{padding:0}` (site.css:113) beats `.fen__outcomes`, `.fen__titles`, `.prog__titles` and `.show__flow`. Figures sit 1 px under their rule. *Fix:* `:where(ul[class], ol[class]){list-style:none;padding:0}`.
4. **Focus in the masthead scrolls the page.** At 390 px on Vesta, the menu moved the page 1200→770→340→0. Shift+Tab jumped 458 px. The cause is the root `scroll-padding-top` plus the sticky masthead. *Fix:* replace it with `[id]{scroll-margin-top:calc(var(--masthead) + 1rem)}`, and call `toggle.focus({preventScroll:true})`.
5. **Generic positioning.** "Software engineer and product builder." is the largest sentence on the site (56 px), and the proof is grey. At 320 px it breaks one word per line. *Fix copy:* "Promoted to Associate a year after joining Fenergo. Outside work, I build Vesta and ONE Oddlings." Below 400 px, `.hero__statement{grid-column:1/-1}`.
6. **One weak portrait is used three times.** The hand covers the mouth. Home uses it twice; the hero serves 240w at 204 px. *Fix:* remove `.story__portrait` from Home, and ask Marco for a portrait of at least 1200 px.
7. **The view transition double-exposes** two "Vesta" titles and two ledes (`m/vt-3-crop.png`). *Fix:* add `view-transition-name:vt-vesta-title` to `.show__name` and `.case__title`, the same for each project. Fade the old root out in 90 ms. Unify the ledes.
8. **The SaveThePlanet photo cuts the UI mid-word** ("weathe", "Vali"). *Fix:* `.stage--duo .stage__window{width:100%}` and `.stage__photo{position:static;margin:var(--s-5) 0 0 auto;width:34%}`.
9. **The capability index restates the work.** It is 447 px tall and duplicates Experience's skill map. *Fix:* remove it from `home.mjs`.
10. **Home shows the work twice.** The cover strip is followed by a 504 px "Two products of my own…" band. "See the work" skips the index 95 px below it. *Fix:* delete that head. Make the primary button "Email me".
11. **The contents list goes stale after jumping to the top.** It still marks "What I learned" (`toc.py`). *Fix:* on scroll, mark the last section above 35% of the viewport; if there is none, clear the mark.
12. **The wordmark overshoots the grid.** Its glyphs end at 1412; the grid ends at 1392. *Fix:* `.hero__name{font-size:11.2cqi}`.
13. **The Vesta clip is too tall to see whole.** At 1344×851 it can't fit the 832 px visible, so the title bar and Stop are never on screen together. The native controls sit over Stop, and the link floats 620 px away from its text. *Fix:* `.show--vesta .clip{max-width:1160px;margin-inline:auto}`. Drop `controls` for a custom pause button, and move the link under the text.
14. **The two creams compete.** The story's #ede6d9 is almost Oddlings' #f3ebdd. *Fix:* `.story{background:var(--bg-2)}`, and give SaveThePlanet a field in its sidebar green.
15. **Rules and voids.**
    - Home Experience: the rules sit at y=1045 and y=1148.
    - The story rule stops at 1278.
    - About has a 280 px gap.
    *Fix:* `.story__text{grid-column:6/-1}`, a top rule on `.fen__titles`, and move the About facts up.

**Also:**
- Stack the Vesta table below 600 px.
- At 844×390 the fold shows only the name. *Fix:* `@media(max-height:500px){--masthead:3.25rem}`.
- Thumbnails are 320w in 318 px slots.
- The 320 px CTAs have unequal widths.
- The video takes five tab stops.
- `#decisions` needs an `aria-label`.

## 4. Remove

- The outcome strip (×3).
- Home: the capability index, the "Selected work" head, the story portrait, and "See the work".
- The Fenergo case-study cards.
- The `/work/` placeholder.
- Native video controls.
- The "01/02" counters on lessons.
- The 404's rebuild line.
- About's duplicate fine-art clause.
