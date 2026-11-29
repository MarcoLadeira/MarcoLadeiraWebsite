# Handoff

Reconstruction of the portfolio, 29 November 2026.

## Where things are

- **Branch:** `redesign/marco-reconstruction`, merged into `master` through a pull request. The PR has the merge commit, the before and after screenshots and the test evidence.
- **Live:** https://marcoladeira.github.io/MarcoLadeiraWebsite/ (GitHub Pages, "Deploy from a branch", `master`, `/`).
- **Source of truth:** `src/` is the source. The generated HTML at the repository root is committed on purpose. After any edit, run `npm run build`.
- **Screenshots:** the review and PR screenshots are on the `design-artifacts` branch. That branch is never deployed.

## Commands

```bash
npm install
npm run build                       # pages, sitemap, feed, manifest; removes stale generated pages
CHROME=/usr/bin/google-chrome npm run assets   # CV PDF, social cards, icons (Python Playwright + Chrome)
npm run serve                       # http://localhost:4173/MarcoLadeiraWebsite/ (mirrors Pages, incl. exclusions)
npm run test:unit
CHROME_PATH=/usr/bin/google-chrome npm run test:e2e
python3 scripts/prepare-media.py    # only when replacing screenshots; prunes unused variants
```

## What was done

- **Audit:**
  - The live site and every route were screenshotted at three widths and reviewed (`PORTFOLIO-AUDIT.md`).
  - Every published claim was checked against LinkedIn, the project repositories and the brief (`CONTENT-FACT-CHECK.md`, 63 rows).
- **Design:**
  - Three prototypes were built and an independent reviewer chose between them (`DESIGN-DIRECTION.md`).
  - The full system is documented in `DESIGN-SYSTEM.md`.
- **Build:** every page was rebuilt in a dark Swiss editorial system:
  - The uppercase wordmark.
  - Text-first project rows, with a different stage for each project.
  - A two-track Fenergo progression (titles separate from teams).
  - Case studies that open differently.
  - A one-page ATS-friendly CV.
  - New social cards and icons.
- **Media:**
  - Vesta and ONE Oddlings were re-captured from their current builds.
  - A 28-second Oddlings gameplay recording was made.
  - SaveThePlanet uses the team's own screenshots and the hackathon photo.
  - Nothing is generated or retouched.
- **Reviews:** two rounds of independent design and recruiter/fact review, each followed by fixes (`QUALITY-REVIEW.md`).
- **Testing:** unit and end-to-end tests, axe, Lighthouse, 320–1920 px screenshots and a motion recording (`TESTING-REPORT.md`).

## Decisions worth knowing

- **Promotion and teams are separate on purpose.** The title changed once: Graduate (Sep 2025) → Associate (Sep 2026). There were three teams: platform, the completed CTO-led AI initiative, and the current team. Nothing links the promotion to the AI work.
- **AWS:** LinkedIn shows an exam-prep course, not a certification. The site lists it under Training as "Exam-prep course: … · not a certification" and leaves it off the CV. The March 2026 note that called it a certification is retired, and its URL redirects to Writing. If the exam is passed, add the Credly link and restore it.
- **AI assistance is disclosed** for Vesta and ONE Oddlings ("Sole developer, AI-assisted").
- **Fenergo content** stays at the level Marco has made public. There are no screenshots, metrics, team names, clients or architecture. The current team is described only as "a different engineering team and product area, working across the stack".
- **What Pages publishes:** Pages leaves `docs/`, `src/`, `tests/`, `scripts/`, `README.md` and the package files off the website (`_config.yml`). Don't add `.nojekyll`. These files are still public in the GitHub repository.
- **Private guard phrases:** the factual guards check for personal and employer-internal phrases from `tests/private/guards.json`. The file is untracked and local only, so the test never publishes what it guards. On a fresh clone the guards are skipped with a note. To restore them, recreate the file as a JSON list of `{ "pattern", "why", "text"? }` objects.
- **No framework.** The generator is a small Node script with an escaping `html` template. Build-time typography curls quotes. Media are content-hashed WebP.
- **Motion:**
  - The name rises once on load.
  - Below-the-fold blocks reveal once.
  - No scroll hijacking, no splash screen.
  - Everything is visible without JavaScript and with reduced motion.

## Waiting on Marco

1. A public, employer-safe description of the current team's product area, and one concrete Fenergo contribution (problem, action, result in words). This is the single biggest improvement still available.
2. The exact award titles on both DkIT parchments. DkIT lists "BSc (Hons) in Computing in Software Development". Also the Level 7 dates (the site says 2021–2024, LinkedIn says 2021–2025).
3. Whether MaLi IT should stay (it is not on LinkedIn), and whether PostgreSQL and Azure DevOps should stay on the CV.
4. Approval to keep showing the ONE Oddlings character art before its rights review closes.
5. A higher-resolution portrait (at least 1000 px) and the original hackathon team photo. The current sources are 460 px and 480 px.
6. Optional: a public code sample, and a 30-second recording of Vesta's Stop working, for the homepage.

## Known issues and limits

- **Browser coverage:** only Chromium (desktop and mobile emulation). Firefox and WebKit could not be downloaded in the build environment, and no physical devices were used.
- **Lighthouse is lab data** from a local server that compresses like Pages. Field data will only exist once there is real traffic.
- **Repository history:**
  - Older public commits on `master` still contain the previous CV with a phone number.
  - An earlier test file that spelled out the private guard phrases is also in those commits.
  - Removing either needs a history rewrite and a force-push, which is Marco's call.
  - This branch's own commits were scrubbed before they were pushed.
- **Essays:** the two essays are Marco's own words and were not rewritten. The second reviewer found they read as machine-written. Consider one new piece on the Vesta Stop bug.
- **Search:** `robots.txt` under a project path is ignored by crawlers. Submit `sitemap.xml` in Google Search Console.

## Re-capturing media

The route-screenshot, motion and word-count scripts used on 29 Nov are on the `design-artifacts` branch (`capture/`). Their paths are absolute to the sandbox, so adjust them before reuse. The Vesta and ONE capture scripts were not published, because they reference those private repositories.

- **Vesta:** render the front end through its mock-bridge Playwright setup at 1200×760, DPR 2, using fixture data. The screenshots then show sample names and amounts, never real ones.
- **ONE Oddlings:** serve the preview locally with the Vite dev server from the ONE repository, then capture at 1440×900 and 390×844, DPR 2, with the clock fixed. Never capture Fever, which is unfinished.
- **SaveThePlanet:** uses the team repository's own `docs/screenshots`.
- **After capturing:** run `python3 scripts/prepare-media.py`. It writes responsive WebP and `src/data/media.json`, and prunes old variants. Then build and run the tests.

## Next steps

1. Answer the "Waiting on Marco" items. Edit `src/data/experience.mjs`, `projects.mjs` or `site.mjs`.
2. Run `npm run build && CHROME=/usr/bin/google-chrome npm run assets && npm run test:unit`, then commit and push to `master`.
3. Check the deployment in the repository's Deployments tab, then open the live site.
