# Marco Ladeira — portfolio

Live: https://marcoladeira.github.io/MarcoLadeiraWebsite/

A hand-built static site in a dark Swiss editorial style. Pages are generated from structured data by a small, dependency-free Node script and committed to the repository root, which GitHub Pages serves from `master`. No framework, no client-side rendering, no trackers.

## Structure

```text
src/
  build.mjs           renders every page, sitemap, feed, manifest, CV + social-card sources
  data/               single source of truth: site.mjs, experience.mjs, projects.mjs, writing.mjs, media.json
  pages/              page templates (home, work + case studies + Fenergo, profile, writing, lab, cv, misc)
  components/         progression, project stages, media, capabilities, contact, icons
  content/            essay and note bodies (HTML)
assets/
  css/site.css        the whole design system
  js/site.js          progressive enhancement: menu, reveals, copy email, clip playback, contents
  js/lab-model.js     Capacity Lab maths (pure, unit-tested)  ·  js/lab.js  its UI  ·  js/verifier.js  Oddlings rules demo
  fonts/              ML Display (renamed Mona Sans subset) + Instrument Sans, OFL licences alongside
  img/ video/         real, content-hashed captures of each project; OG cards
  marco-ladeira-cv.pdf  generated one-page CV (also copied to assets/cv.pdf for old links)
scripts/
  serve.mjs           local server that mimics GitHub Pages (base path, 404, gzip, _config.yml exclusions)
  render-assets.py    prints the CV PDF, social images and PNG icons with headless Chrome
  prepare-media.py    converts project captures into responsive WebP + media.json
tests/
  unit/               node --test: Lab model, verifier, links, metadata, headings, factual regressions
  private/            untracked: personal and employer-internal phrases the factual guards check for (see docs/HANDOFF.md)
  e2e/                Playwright + axe: every page, navigation, menu, reduced motion, no-JS, Lab, legacy URLs
docs/                 audit, fact check, design direction + system, quality review, testing report, handoff
```

Generated output (`index.html`, `work/`, `experience/`, … `sitemap.xml`, `feed.xml`) is committed on purpose: Pages serves the branch root, so there is no deploy step to break.

## Commands

```bash
npm install                  # dev-only: Playwright + axe
npm run build                # regenerate all pages from src/
npm run assets               # CV PDF, OG images, icons (needs Python Playwright + Chrome)
npm run serve                # http://localhost:4173/MarcoLadeiraWebsite/
npm run test:unit
CHROME_PATH=/usr/bin/google-chrome npm run test:e2e    # ALL_BROWSERS=1 adds Firefox + WebKit
```

## Editing content

- Role, contact details, links → `src/data/site.mjs`
- Fenergo titles and teams, other roles, education, training, languages → `src/data/experience.mjs` (titles and team assignments are separate on purpose)
- Projects and case studies → `src/data/projects.mjs`: each case study is a list of blocks (every number must be traceable to the project's own repo; see `docs/CONTENT-FACT-CHECK.md`)
- Essays/notes → `src/data/writing.mjs` + `src/content/<slug>.html`

Then `npm run build && npm run assets && npm run test:unit`, commit everything, push to `master`.

## Deployment

GitHub Pages ("Deploy from a branch", `master`, `/`). `_config.yml` lets Pages' Jekyll step leave `docs/`, `src/`, `tests/`, `scripts/` and the package files off the public site; every built file is copied as it is (none start with front matter, and a unit test keeps it that way). Don't add a `.nojekyll` file: it would switch those exclusions off.
