# Digital Architect development checkpoint

12 December 2026 · Phase 6 complete for the local build on `feature/digital-architect`.
Latest validated implementation is `d5b712d`, based on `origin/master` at `1f6a65a`. No push or deployment.

## Completed

- The November reconstruction and redesign are already merged. See `HANDOFF.md` for the older work. Keep the existing editorial hierarchy, project palettes, recording and case studies.
- Phase 2 · `assets/js/portrait.js` samples the existing 368 × 460 photograph using WebGL2 points. The square crop matches the HTML fallback. The renderer caps density, sleeps after assembly and spring recovery, and releases resources on motion preference changes, context loss and page exit.
- Phase 3 · The Vesta figure uses three measured crops from `vesta/running`. Scroll separates and reunites them. The buttons isolate a crop for reading. If replacing the capture, update the 720 × 456 coordinates in `assets/js/showcase.js`. Routing and cancellation follow `src/data/projects.mjs`.
- Phase 4 · Oddlings separates two device planes. NASA settles into a front view. SaveThePlanet stays still. No new runtime dependencies or scroll interception.
- Phases 5–6 · Improved small screens, handset shadows and desktop work-title visibility. Windows builds now produce consistent asset hashes and test paths.

## Validation

- Run `npm ci`, `npm run build` and `npm test`. Run `node scripts/check-motion.mjs` with `npm run serve` listening on 4173. Commit generated root HTML with source edits.
- 29 unit checks passed. Chromium desktop and mobile passed 61 checks with three device-specific skips. Targeted Firefox and WebKit checks passed with one desktop skip after an isolated rerun of the WebKit menu test.
- Checked 320, 390, 430, 768, 1024, 1440 and 1920 px, keyboard selection, touch recovery, idle and off-screen rendering, reduced motion, disabled JavaScript, unavailable WebGL and lost context.
- One cold local Chromium sample per viewport before the final spacing pass. At 1440 × 900, LCP was 104 ms. At 390 × 844 with 4× CPU throttling, LCP was 332 ms. Both recorded zero layout shift, about 60 portrait draws per second during assembly and zero in a 400 ms idle window. These are local observations. Field INP, network performance, physical GPU frame delivery and battery use remain unmeasured.

## Quality and next action

Editorial judgement under the brief’s weights is **8.4/10**. First impression 8.7, originality 8.1, art direction 8.6, portrait 8.4, storytelling 8.5, motion 8.3, performance 8.0, mobile 8.1 and accessibility 8.5. The face remains clear and the work stays easy to reach. The small source photograph limits close detail and the three Vesta crops need individual inspection on phones.

Next, check the portrait and Vesta controls on physical iOS and Android devices, especially a lower-power phone. Prioritise any measured regressions. Obtain permission before publishing.
