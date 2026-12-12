# Digital Architect development checkpoint

12 December 2026 · Reference-led redesign · Local visual review and responsive pass complete.
Latest validated implementation is `efb0710` on `feature/digital-architect`. Recovery branch `checkpoint/print-portrait` retains the rejected implementation at `73e1f93`. No push or deployment.

## Implemented

- Hero · The name, portrait and work links share one viewport. `scripts/sculpt.mjs` samples Marco’s 460 px portrait into 34,710 vertices. It models depth around the eye line, nose, jaw, hand and collar. The original crops through the hair, so the top contour is inferred. Keep any orbit small. Run `node scripts/sculpt.mjs` to rebuild both the static still and the packed vertex file together.
- Motion · `assets/js/portrait.js` projects these points with WebGL2. The still remains for reduced motion, unavailable WebGL, a lost context or disabled scripts. The portrait stops drawing when settled or out of view. The camera and object choreography in `assets/js/showcase.js` uses ordinary scrolling.
- Vesta · The base and three extruded crops share one perspective. The seats and guides show how they fit. Buttons level individual parts for inspection. The labels follow the case study. Keep coordinates aligned to the 1200 × 760 desktop capture when changing assets.
- Oddlings · Local ONE preview at `52588c5`, using `VITE_FIX_PROTOTYPE=1` and `VITE_PUBLISH=preview`. Recaptured Today and the first run at 390 × 844 and 1320 × 840, plus the Meet page. The board used `/oddlings?v=3&seed=stage-capture`. Cast poses and matte pieces are from that revision’s `src/experiments/fix/art`. The handset crops depend on the 390 px capture. The existing gameplay clip is explicitly historical.
- Supporting sections · Repeated italic accents, a larger contact close, a framed Vesta recording and restrained NASA approach. No new runtime dependency. The active source is in `src/` and `assets/`. Commit generated root HTML after rebuilding.

## Validation

- `npm run build` then `npm test`. All 29 unit checks passed. Chromium desktop and mobile passed 61 checks with three device skips. Targeted Firefox and WebKit passed 15 with one skip. A final Chromium subset after mobile spacing adjustments passed nine with one skip.
- With `npm run serve` on port 4173 run `node scripts/check-motion.mjs`. Checked touch, idle, off-screen pause, keyboard selection, seven widths from 320 to 1920, 844 × 390 landscape, reduced motion and unavailable or lost WebGL.
- Local Chromium samples on the redesigned hero, one run each. 1440 × 900 recorded LCP 144 ms and 59 draws/s. At 390 × 844 with 4× CPU throttling, LCP was 376 ms and 58 draws/s. Both recorded zero layout shift and zero draws in the 400 ms idle check. Frame gaps reached 43 and 59 ms respectively. These are local observations of draw submissions. Real GPU frame delivery, network performance, battery use and field INP remain unverified.

## Next

Review the new walkthrough and screenshots in the sibling `exhibition` folder. Check the fine point field and Vesta detail readability on physical iOS and Android phones, particularly a lower-power device. The overview establishes spatial relationships and the controls expose readable crops. A higher-resolution uncropped source photo could improve the crown and hair detail. Obtain permission before publishing.
