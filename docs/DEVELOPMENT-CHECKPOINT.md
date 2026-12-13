# Digital Architect development checkpoint

13 December 2026 · Creative Quality Pass 04 · Phase G complete locally. Branch `feature/digital-architect`. Validated site `5a545c5`, validated profiling script `ad7899e`. Recovery point `checkpoint/fluid-worlds` at `9e85789`. Nothing pushed or deployed.

## Current direction

- Hero and finale · Marco’s supplied seated portrait drives 44,203 points, 36,326 in the compact sample. The camera stays close to the source angle. One photograph yields relative depth only. The eyes return at contact. To rebuild with the checked-in depth field, run `node scripts/sculpt.mjs <original.webp>` using the hash-checked 1536 × 1024 original outside the repo. Optional offline calibration uses `scripts/estimate-depth.mjs`, Depth Anything V2 Small and ONNX Runtime. No model ships.
- Motion · `assets/js/director.js` schedules active chapters. `current.js` refracts two capped textures across the Vesta-to-ONE handoff and releases them on page exit. `showcase.js` aligns the recording to the plate before inspection. Preserve their shared corners. Keep content and controls in HTML. Reduced motion and WebGL loss retain readable alternatives. Native cross-document transitions progressively enhance existing case URLs and history.
- Evidence · Fenergo separates title progression from team assignments. Vesta uses the real 1200 × 760 coordinate system. ONE accepts the top-right diamond and middle-left square in either order, then plays captured feedback from preview `52588c5`, seed `stage-capture`. SaveThePlanet separates illustrative terrain from the 27 January 2026 forecast replay. NASA uses a credited DSCOVR EPIC exposure, a keyboard-accessible image viewer and the archived five-API project.
- Edit `src/` and `assets/`, then `node src/build.mjs`. Commit regenerated HTML. The sibling `continuity/review.html` contains 43 browser captures, a 55-second walkthrough, the weighted assessment and sourcing notes. Review media is outside the site.

## Validation and next action

- `node --test tests/unit/*.test.mjs` passed 29. Chromium desktop/mobile passed 61 with three skips. Targeted Firefox/WebKit passed 15 with one skip. Five rapid and normal case-study returns restored scroll within 4 CSS px. With `npm run serve` on port 4173 run `node scripts/check-motion.mjs` for seven widths, touch, keyboard, aligned handoff, reversal, interruption, replay, dialog focus, reduced motion and WebGL loss.
- `node scripts/profile-motion.mjs` measured desktop 1440 × 900 and emulated 390 × 844 at 4× CPU slowdown. Local LCP 144 / 408 ms, CLS zero. Draw submissions per second were 59 / 59 for assembly and 42 / 41 for the lens. Another run reached 37 / 32 for the lens. Both renderers stopped when idle. These are local CPU observations. Frame presentation and GPU load remain unverified.
- Remaining risks · Throttled startup reached a 253 ms main-thread task, and the jump to Vesta reached 197 ms. Fine text in the recording is small on phones. The index after NASA is the quietest transition. Next profile cold entry and reverse scroll on real iOS and Android hardware and check small-screen inspection with Marco before publication.
