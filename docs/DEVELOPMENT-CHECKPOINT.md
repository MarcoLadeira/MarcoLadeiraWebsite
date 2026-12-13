# Digital Architect development checkpoint

13 December 2026 · Fluid Worlds · Phase 8, local review. Branch `feature/digital-architect`. Latest validated implementation `902e0b3`. Previous direction preserved at `5e7b78c`. Nothing pushed or deployed.

## Implemented

- Hero · The new seated photograph is the source. Run `node scripts/sculpt.mjs <original.webp>` with the exact 1536 × 1024 upload, then `node src/build.mjs`. The source stays outside the site. Its hash is checked before sampling. The art is a head-and-shoulders crop with approximate depth from one view. Keep the camera close to the original angle. The matching still and depth-sorted buffer ship together. 43,060 points on desktop, 35,566 on compact devices.
- Motion · `assets/js/current.js` reuses a single WebGL surface across six joins. Scroll controls the folds and UV distortion. The shader samples existing artwork. Semantic text and controls stay in HTML. Reduced motion, context loss and no WebGL retain the content. The separate portrait renderer sleeps after settling. The chapter picker, inspection controls, replay and parallax live in `assets/js/showcase.js`.
- Products · Vesta crops come from the 1200 × 760 running capture. Keep the component coordinates in sync. ONE assets match preview `52588c5`. The slowed handset replay comes from a real solution in `/oddlings?v=3&seed=stage-capture` with VITE_FIX_PROTOTYPE=1 and VITE_PUBLISH=preview. Select the top-right diamond and the middle-left square. The case study retains its labelled historical footage.
- Stories · Fenergo separates title history from the three teams. SaveThePlanet lifts its forecast chart from the real screen. NASA uses an original orbital environment around the archived app. Source lives in `src/` and `assets/`. Commit regenerated HTML alongside source changes.

## Checks and next action

- Run `node --test tests/unit/*.test.mjs` and `node node_modules/playwright/cli.js test`. With port 4173 serving the built site, run `node scripts/check-motion.mjs`. It covers seven widths, landscape, touch, keyboard, rapid and reverse jumps, suspension, replay, reduced motion and WebGL loss.
- 29 unit checks passed. Chromium desktop and mobile passed 61 checks with three skips. The targeted Firefox and WebKit pass before final shader tuning passed 15 with one skip. Screenshots and the walkthrough are in the sibling fluid-worlds directory.
- Local headless Chromium draw submissions per second were 58 for the portrait at both 1440 × 900 and 390 × 844 (4× CPU slowdown on mobile). Liquid measured 44 and 46 respectively on a scripted 1.75 s scroll. Zero idle portrait draws over 400 ms. LCP 180 and 528 ms, CLS zero. Field performance remains unverified.
- Next · Profile frame delivery on real iOS and Android hardware, especially at the navy-to-cream boundary. Tune transition resolution against GPU time if needed. Review the crop and motion with Marco before publication.
