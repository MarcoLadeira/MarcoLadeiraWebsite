# Digital Architect development checkpoint

13 December 2026 · Creative Quality Pass 05 · Phase G complete locally on `feature/living-exhibition`. Latest validated implementation `2e27cb5`. Recovery branch `checkpoint/cinematic-continuity` and local `master` remain at `67ceb79`. No Pass 05 push or deployment.

## Creative and engineering decisions

- Marco’s seated portrait overlaps the name, responds to pointer velocity and resolves into three timeline lines. Fenergo separates title progression from dated assignments. The full monochrome silhouette returns at contact. The camera stays near the source angle because one photo supplies relative depth only.
- Keep the shared scene scheduler in `assets/js/director.js`. Vesta's recording and inspection use the same 1200 × 760 coordinate system. Selection redirects immediately. Resizing or moving away cancels the selection transition so that the plate can track the recording. The two-texture fold in `current.js` is reversible and art-directed. Keep essential controls in HTML, including reduced-motion and WebGL fallbacks.
- ONE accepts the raised diamond and square in either order by drag, taps or keyboard. The response is a recorded solve from build `52588c5`, seed `stage-capture`. Tiles pass behind the ridge. Illustrative contours resolve into the historical comparison from 27 January 2026, 4,773 MWh forecast and 5,921 MWh observed.
- The ridge meets the curvature of Earth. A native dialog reframes the same 6 July 2015 DSCOVR EPIC photograph with keyboard zoom and focus return. Explorer's five integrations are archival. The orbit becomes a keyboard-accessible capability index with links to real work.

## Reproduce and verify

- Edit `src/` and `assets/`, run `node src/build.mjs` and commit the regenerated pages. Only to regenerate the portrait, run `node scripts/sculpt.mjs <original.webp>` against the hash-checked 1536 × 1024 upload outside Git. The relative depth field is checked in. No model ships.
- `node --test tests/unit/*.test.mjs` passed 29. Playwright passed 65 Chromium checks with three skips and 19 targeted Firefox/WebKit checks with one skip. With `npm run serve` on port 4173 run `node scripts/check-motion.mjs`. Repeated final runs passed alignment, reversal, focus, replay, navigation, touch, reduced motion and context loss. No horizontal overflow at 320, 390, 430, 768, 1024, 1440 or 1920 px.
- Two local `node scripts/profile-motion.mjs` samples measured desktop and emulated mobile at 4× CPU slowdown for the phone. LCP was 140–144 / 340–452 ms, CLS zero. Portrait draws per second were 60 / 54–58 and liquid 38–40 / 39–41. Both stopped when idle. GPU frame presentation remains unmeasured. The slowest mobile task was 290 ms.
- The sibling `../living/review.html` outside Git contains 65 captures, a 63-second walkthrough, source links and the weighted 8.8/10 assessment. The walkthrough predates only the final interruption fix. Next, profile cold entry and reverse scroll on physical iOS and Android phones, check Vesta's small text and capture a verified EPIC results view from a working Explorer build to tighten the archived app reveal.
