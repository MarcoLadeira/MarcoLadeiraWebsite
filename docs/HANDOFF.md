# Handoff

Reconstruction of the portfolio, 29 November 2026, and the phase 3 redesign, 30 November 2026.

## Where things are

- **Branches:** `redesign/marco-reconstruction` (phase 1–2) and `redesign/phase-3`, each merged into `master` through a pull request. The PRs have the before and after screenshots and the test evidence.
- **Phase 3 working log:** `PHASE3-PROGRESS.md` (done, decisions, known issues), `PHASE3-AUDIT.md` (baseline), `DESIGN-RESEARCH.md` (references).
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

### Phase 3 (30 Nov)

- **Research and audit:** 14 references (`DESIGN-RESEARCH.md`) and a 30-category baseline averaging 5.9 (`PHASE3-AUDIT.md`).
- **Homepage, in order:**
  - A hero with the wordmark name, the portrait in its own column, Marco's positioning line, and four cover lines so work shows in the first screen.
  - Fenergo straight after: titles, three dated teams and one proof sentence.
  - Three showcases, each in its project's own colour field: Vesta with a muted recording, the Oddlings paper, SaveThePlanet's green.
  - Where each kind of work can be seen.
  - The fine-art story on stone.
  - Contact.
- **Inner pages:**
  - Experience is a timeline with skills mapped to evidence.
  - Case studies open in the project's colour, with an at-a-glance band; Vesta opens on its recording.
  - The Fenergo case study has a team map and a stack per team.
  - About is shorter and factual.
- **Motion by role:**
  - The name rises once.
  - The portrait unmasks.
  - Text fades in place; pictures clip-reveal; lists arrive in order.
  - Pressing shows feedback.
  - Cross-document view transitions morph the picture you clicked into the case study's opening.
  - All of it is off under reduced motion.
- **Copy:** every unsourced line found by three review rounds was removed or restated as a fact (`CONTENT-FACT-CHECK.md`, rows 64–93).
- **Results:**
  - Lighthouse 99–100 everywhere.
  - axe clean.
  - The design review went 5.9 → 7.1 in round 2, and the hiring panel 6.7 → 7.2 (`QUALITY-REVIEW.md`).

## Decisions worth knowing

- **Promotion and teams are separate on purpose.** The title changed once: Graduate (Sep 2025) → Associate (Sep 2026). There were three teams: platform, the completed CTO-led AI initiative, and the current team. Nothing links the promotion to the AI work.
- **AWS:** LinkedIn shows an exam-prep course, not a certification. The site lists it under Training as "Exam preparation: AWS Machine Learning – Specialty (MLS-C01)", issued as a course, and leaves it off the CV. The March 2026 note that called it a certification is retired, and its URL redirects to Writing. If the exam is passed, add the Credly link and restore it.
- **AI assistance is disclosed once per project** (in each case study's engineering notes), and once on the CV under Selected projects. Delete the CV line in `src/pages/cv.mjs` if you'd rather not have it.
- **Fenergo content** stays at the level Marco has made public. There are no screenshots, metrics, team names, clients or architecture. The current team is called "Current team" and described only in Marco's LinkedIn words: features, pull requests, API integrations and production fixes, across the stack.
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
2. The AI initiative's end month and the current team's start month. Both currently read as "from Jan 2026, for several months" and "2026 – present".
3. Your exact SaveThePlanet contributions, if you want more than the team README's wording. The README itself still says "Technical Lead"; the site says "Product Owner and Team Lead", as in your brief.
4. Whether you're comfortable naming EventStoreDB, DynamoDB and CQRS for the platform team. You published them yourself (October 2025 note), but the Fenergo job ad the reviewer checked names only C#/.NET and AWS.
5. Optional: a line on work authorisation or relocation, for international employers.
6. The exact award titles on both DkIT parchments. DkIT lists "BSc (Hons) in Computing in Software Development". Also the Level 7 dates (the site says 2021–2024, LinkedIn says 2021–2025).
7. Whether MaLi IT should stay (it is not on LinkedIn), and whether PostgreSQL and Azure DevOps should stay on the CV.
8. Approval to keep showing the ONE Oddlings character art before its rights review closes.
9. A higher-resolution portrait (at least 1000 px) and the original hackathon team photo. The current sources are 460 px and 480 px.
10. Optional: a public code sample.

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
