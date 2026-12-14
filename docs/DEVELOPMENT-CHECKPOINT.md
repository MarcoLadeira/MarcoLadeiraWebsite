# Digital Architect development checkpoint

## 14 December 2026 · Creative Quality Pass 12

Started from `6083f56` on `pass-12`. The owner requested publication via GitHub Pages from master. Site revision `489f8ad` includes the final handset bezel fix. Review files are kept outside the published tree.

- The folding opening, compact Menu and scene-seeking film reuse the studio portrait, project prints and original square footage. Keep Skip, Escape, warm visits, keyboard return and the short-phone clearance check.
- The fictional box office demonstrates event replay, permission routing and a separate ticket design scenario. It does not show employer systems. The forecast remains mounted through charging image decode. The regression test delays the response and then changes the selection.
- The optical lab shares the liquid renderer through a separate shader variant. Pointer displacement and lighting approximate refraction. Reduced motion and context loss use a straight cut. Preserve the existing Vesta and Oddlings cameras and the genuine portrait at contact.
- Local Chromium checks covered 320, 390, 430, 768, 1024, 1440 and 1920 px. 29 unit checks and 83 browser tests passed with three device-specific skips. One initial Vesta keyboard timeout passed eight isolated repetitions and the full rerun. Motion and exhibit checks passed. Video review then caught the bezel briefly covering the phone. The open-centre border keeps the display visible through the face-on handoff.
- Single local LCP samples were 172 ms desktop and 424 ms at 4× phone CPU slowdown, versus 192 and 460 ms before. The liquid sweep submitted 47 and 38 draws per second with zero additional idle draws in the 450 ms sample. Presentation rate and physical devices were not measured.

## 14 December 2026 · Creative Quality Pass 11

Publication update · The homepage now keeps navigation behind Menu until opened. The two requested captions were removed. The checks and recordings below describe the preceding local revision.

Local branch `pass-11`, validated site `5f6c2bb`. The branch `checkpoint/before-pass-11` preserves `25ab66f`, the starting master and Pages version. The review stays local. The entries below Pass 11 describe earlier releases.

- Four project stills unfold into the studio portrait. The title clears the larger preview, and a lighter shirt crop keeps the name readable on phones. The 11.67 s silent film uses the project material and loads when requested. Preserve skip, revisit, deep link, missing image and reduced motion behavior.
- Keep native scrolling. The adaptive masthead, full-screen explorer, reading progress, pointer hints and case entrances share the site's existing assets. Numbers preview on touch, links navigate and Escape returns focus. Cross-document transitions depend on browser support.
- Role dates lead to the professional case. The fictional box office demonstrates event replay, supervised tools and product delivery locally. It uses no employer systems, private data or live AI.
- Under the hood reuses the Vesta to Oddlings shader. Keyboard and drag input also work on the split fallback. Preserve the playable board, Vesta inspection, EPIC dates and the existing Say hello closing portrait.

### Validation and evidence

- Run `npm.cmd run check` for generated files and unit tests. Run `node scripts/serve.mjs 4192` and set `$env:PORTFOLIO_URL='http://127.0.0.1:4192/MarcoLadeiraWebsite/'` in the test shell. Use `npm.cmd run test:e2e`, then `node scripts/check-motion.mjs`, `node scripts/check-exhibits.mjs` and `node scripts/profile-motion.mjs`. Set `ALL_BROWSERS=1` for additional installed engines.
- 29 unit tests passed. The optional private phrase list was absent. The full Chromium run at `5dd52bc` passed 81 with three device skips. At `5f6c2bb`, the final focused Chromium, Firefox and WebKit run passed 32 with four device skips. Both supplemental scripts passed, including seven widths, touch, approval, history and graphics failure.
- Local software-rendered Chromium at 1440 × 900 and 390 × 844 with 4× phone CPU slowdown measured LCP of 180 and 544 ms, a 302 ms longest phone startup task and no opening WebGL draws. The Vesta transition submitted 51 and 40 draws/s and stopped at rest. Device frame rates remain unmeasured.
- One earlier WebKit rapid seek timed out. Four isolated retries and the final focused check passed. Verify on physical iOS and Android. A style audit flagged small labels and possible mid-scroll occlusion, alongside intentional shadows and project numbering. Review those at small sizes. The reference study was selective. Lusion and Aristide Benoist only reached their opening views.
- Evidence lives outside the repository in `../Review/index.html`, `../Review/measurements.json` and the three MP4 walkthroughs. Desktop and mobile footage precedes the final cover, preview and spacing corrections. The navigation video and final stills show those refinements.

---


14 December 2026 · Creative Quality Pass 09 · The opening credits

GitHub Pages served [8312b9b](https://github.com/MarcoLadeira/MarcoLadeiraWebsite/commit/8312b9b65b03ecfa8c460404e3b9efa4980d0113) from master. The [live homepage](https://marcoladeira.github.io/MarcoLadeiraWebsite/) matched the generated HTML after normalising line endings. This checkpoint is a separate documentation commit. Pass 08 is recoverable at `checkpoint/the-fold` (0b1e993).

## Opening and closing

- The owner retired the particle treatment. Its renderer, depth map, optical plates, generators and unused italic display face are in the previous checkpoint. The new cover uses the original 1536 × 1024 studio WebP unmodified. Keep the wall shadow and the space between the eyes and the name.
- Three browser studies preceded the build. The studio cover supported the strongest still image. The contact sheet introduced the work at a glance. The optical study obscured the type. The final cut opens four apertures around Marco and moves the name into the empty wall space. On phones the name crosses the shirt below the chin.
- `src/lib/layout.mjs` starts the 1.82-second first-visit sequence. `assets/js/credits.js` handles skip, Escape, scrolling, reduced motion and replay. A return visit, fragment URL or missing scripts leave the content accessible without the sequence. A delayed or failed photo displays the four project frames until the image is available. The project links are usable with no scripts. Pointer and keyboard focus reveal a larger print. A touch button opens the print and its link.
- The existing frame scheduler moves the crop towards the first Fenergo marker during native scroll. The compact layout connects the Experience link to the section heading. Contact uses the second photograph, a large email link, copy, CV, LinkedIn and GitHub.
- The showcase template, director, showcase and liquid modules and project media did not change. Preserve Vesta and ONE Oddlings as creative benchmarks.

## Release evidence

- Open `../pass-09/review.html` in the local workspace for both walkthroughs, studies, grayscale comparison, source links, mobile captures, fallbacks and project pairs. Evidence stays outside the Pages tree. The Bisous site returned 403 and Podium only reached its loader, so their design notes rely on the supplied case studies.
- `npm.cmd run check` passed including the generated-file comparison and 29 unit tests. Chromium passed 81 tests across desktop and phone layouts with three device-specific skips. Twelve focused checks passed across Firefox and WebKit iPhone emulation. The no-script Firefox check now verifies the actual photo response and visible image without relying on a JavaScript property read in a script-disabled context.
- `node scripts/check-motion.mjs` passed the seven-width check, replay and skip, previews, Vesta alignment, liquid reversal, both tile orders, reduced motion and WebGL loss. On Pages the Vesta recording moved to 16.3 s and back to 6.9 s. The nine-tile puzzle solved, the charging control worked and the Earth reader reached 19:01 UTC.
- `node scripts/profile-motion.mjs` on local Chromium measured a 168 ms largest contentful paint at 1440 × 900 and 428 ms at 390 × 844 with 4× CPU throttling. Title animation ended 1,977 ms and 2,246 ms after navigation. The five hero images totalled 411,874 encoded bytes. The opening submitted zero WebGL draws, with no animations running at rest. The liquid transition submitted 45 and 42 draws/s with maximum observed gaps of 59 and 37 ms, then stopped.
- The longest task in the throttled startup sample was 315 ms. These are local observations. Real phone frame pacing, cold mobile networks and physical touch remain unverified. A useful next check is the first title reveal and touch preview on physical iOS and Android devices.
- After source changes run `node src/build.mjs`, commit the generated pages, then run `npm.cmd run check`. Browser and motion checks use the local preview on port 4173.

---

## Previous release

14 December 2026 · Creative Quality Pass 08 · The fold

GitHub Pages served the site from master at [323023f](https://github.com/MarcoLadeira/MarcoLadeiraWebsite/commit/323023f). The published homepage matched the generated HTML after normalising line endings. The previous release is recoverable at the local branch `checkpoint/directors-cut` (75df30f). The [live portfolio](https://marcoladeira.github.io/MarcoLadeiraWebsite/) is built from checked-in HTML.

## Design decisions

The owner supplied the technique library, portfolio list, visual reference index and five earlier contact sheets. The local review covers the 13 named sites and marks where published stills were necessary. The pre-implementation comparison in `../pass-08/review.html` includes the preceding release, the three motion studies and the Vesta experiment. Study A obscured the eyes. B made the architecture dominant. C put the portrait between two polished folds with a signature in two typefaces. Vesta's diagonal assembly reads as a single machine in grayscale.

- The cover and contact share one WebGL portrait from Marco's own sitting, the existing relief, and Bodoni Moda italic for the name. The shader now changes focus per point. Keep full-frame blur out of the opening. The two independent plates are generated by `node scripts/foil.mjs`. The self-hosted font subset and SIL licence live in assets/fonts. Skip, replay, keyboard sweep, motion preferences and the static still remain available.
- The Vesta opening cuts three regions from the same running capture used for inspection. The desktop camera lands on the player. Rapid cue changes retain the last requested time while a seek is in progress. The original reversible liquid transition carries the recording into the playable Oddlings board on a banked surface.
- SaveThePlanet uses an illustrated wind farm. The historical reading and simulated charging plan remain separate. The NASA limb is a graded crop of the EPIC exposure. The viewer keeps the original photograph, UTC and [observation metadata](https://epic.gsfc.nasa.gov/api/natural/date/2015-07-06) together.
- The Fenergo years come from the role start dates. The engineering index turns the selected evidence print. Native vertical scrolling and the chapter selector remain in place.

## Verification

- The generated-file check and 29 unit tests passed. The full Chromium run on the visual redesign passed 75 tests with three layout-specific skips. After the cue fix, six consecutive WebKit runs passed the original seek check. The expanded rapid-change test passed in desktop and mobile Chromium, WebKit iPhone emulation and Firefox. Firefox also timed out in separate runs, once during browser setup. The seven-width motion check passed after the shader change, including touch, reversal, WebGL loss and reduced motion.
- Two final local profiles used Chromium software rendering at 1440 × 900 and 390 × 844 with 4× CPU throttling on the phone emulation. The portrait submitted 31 draws/s on desktop and 52 then 51 on mobile, compared with 9 on the earlier desktop build using full-frame blur. The liquid transition submitted 11 then 40 draws/s on desktop and 42 then 44 on mobile. One desktop transition had a 1.23 s gap. The longest gap on repeat was 43 ms. Both canvases stopped drawing at rest. These counts measure WebGL submissions. Physical device frame pacing remains unverified.
- On Pages, verified the live portrait, three raised panels, cue seeking in both directions, nine tiles and a solved board, charging plan, observation switch to 19:01 UTC and the closing canvas. The walkthroughs were recorded locally in Chromium.
- The site commit above is separate from this documentation update. Run `node src/build.mjs` after source edits, commit generated output, then run `npm.cmd run check`. Keep the local evidence directory outside the Pages tree.
- The next useful check is on physical iOS and Android hardware with attention to the first camera move, decoder seeks and the liquid handoff. No device frame-rate guarantee has been made.
