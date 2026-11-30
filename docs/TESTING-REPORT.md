# Testing report

## Phase 3: 30 November 2026, branch `redesign/phase-3`

The environment is the same as below: Chromium only, local server `scripts/serve.mjs`.

**Automated tests.**
- Unit: 29 of 29 pass (`npm run test:unit`).
- End-to-end: 59 of 59 pass on desktop and mobile Chromium (`CHROME_PATH=/usr/bin/google-chrome npx playwright test`).

New end-to-end checks:
- The hero: work is visible in the first screen on desktop, the portrait is never inside the name, and the wordmark always shows.
- Team labels and the one-sentence Fenergo proof; the stat strip is gone.
- The recording has one Play/Pause button and no native controls.
- Moving focus into the masthead never scrolls the page.
- Showcase links work, and the focus ring is visible on the Oddlings paper.

**Lighthouse 13.6.** Lab data, run locally with gzip, mobile preset unless noted.

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 99 | 100 | 100 | 100 | 2.0 s | 0 | 0 ms |
| Work | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| Engineering at Fenergo | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| Vesta | 100 | 100 | 100 | 100 | 1.8 s | 0.001 | 30 ms |
| ONE Oddlings | 100 | 100 | 100 | 100 | 1.8 s | 0 | 10 ms |
| SaveThePlanet | 100 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |
| Experience | 100 | 100 | 100 | 100 | 1.0 s | 0 | 0 ms |
| About | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
| Contact | 100 | 100 | 100 | 100 | 1.0 s | 0 | 0 ms |
| Writing | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| Lab | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| Home (desktop) | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| Case studies, Experience, About (desktop) | 100 | 100 | 100 | 100 | 0.2–0.5 s | 0 | 0 ms |

- **Homepage LCP** is the hero portrait. Mobile LCP went from 1.8 s to 2.0 s because the hero now has more in it; it is still within the 2.5 s target.
- **Vesta recording.** The video loads nothing until it is on screen (`preload="none"`); only its 31 KB poster loads up front.

**Manual and scripted checks.**
- **Overflow:** none on 13 routes at 320, 390, 768, 844×390, 1024, 1280, 1440, 1920 and 2560 px (review 2).
- **axe:** 0 violations (WCAG 2.2 AA plus best practice) on all routes at 1440 and 390 px (review 2).
- **Reduced motion:** every transition and animation is 0 ms and the recording never plays.
- **No JavaScript:** no content is hidden, and "Menu" becomes a link to the footer's site links.
- **View transitions:** home to case study names only the picture on screen when the link is followed. Duplicate names: none. Console errors: none.
- **Landscape phones** (667×375, 844×390, 932×430): the hero shows the actions, and the menu sheet fits in two columns.

**Not verified here.** Firefox and Safari (WebKit), real devices and assistive technology. Container query units (`cqi`), `:has()` and cross-document view transitions should be checked in Safari 18+ and Firefox before relying on them; all degrade to a static, readable page.

---

## Phase 2: 29 November 2026, branch `redesign/marco-reconstruction`

### Environment

- **Tools:** Linux sandbox, Node 22, Google Chrome (headless), Playwright, axe-core and Lighthouse 13.6.
- **Browser:** only Chromium was available. Playwright's Firefox and WebKit downloads are blocked by the environment's network policy, and no physical devices were used.
- **Mobile:** results come from Chromium device emulation and fixed viewports.
- **Local server:** `scripts/serve.mjs` mimics GitHub Pages. It uses the `/MarcoLadeiraWebsite/` base path, a real 404, gzip for text, and the `_config.yml` exclusions.

### Automated tests

| Suite | Command | Result |
|---|---|---|
| Unit: build output and factual guards | `npm run test:unit` | **29 / 29 pass** |
| End-to-end: Playwright and axe, desktop and mobile projects | `CHROME_PATH=/usr/bin/google-chrome npm run test:e2e` | **57 pass, 3 skipped** |

**Unit tests** check the build output:

- Pages, legacy URLs and redirects.
- Every internal link and asset.
- Unique ids, canonical URLs and social metadata, including that `og:image` exists.
- The CSP hash, JSON-LD, image alt text and sizes, video attributes and the heading order.
- The wordmark, with no monogram.
- The navigation order and the CV action.
- That the CV is identical at both URLs.
- The Pages exclusions.
- The homepage word count.

**Factual regression tests**:

- Promotion month: Sep 2026.
- Three teams, with the AI initiative completed and never current.
- No "three-person" wording in the present tense.
- No AWS certification anywhere. The exam-prep course is labelled as such and left off the CV. The retired note redirects and is out of the feed and sitemap.
- No "first AI initiative" and no CTO reporting line.
- No absolute product claims and no reply-time promise.
- No implied win or Microsoft relationship.
- One email address.
- Personal and employer-internal phrases, checked from the local, untracked `tests/private/guards.json`.

**End-to-end tests** run on every page, at desktop and mobile size:

- No console or network errors.
- No horizontal overflow.
- Axe WCAG 2.2 AA with zero violations.

They also cover:

- The first viewport on the homepage.
- That the completed and current teams are labelled correctly.
- Current-page marking in the navigation.
- The mobile menu: focus, Escape and focus return.
- The CV download from both URLs.
- Legacy URLs and the 404.
- Back and forward navigation.
- The whole-row focus ring on projects.
- The Capacity Lab.
- The skip link and case-study contents.
- Reduced motion and no JavaScript, where everything stays visible.
- The clip not autoplaying under reduced motion.
- 320 px overflow.
- The Oddlings rules demo.
- The copy-email announcement.
- The masthead hand-off.

Three cases are desktop-only or mobile-only by design.

### Lighthouse

Local lab data, mobile preset unless noted.

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| Work | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| Engineering at Fenergo | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| Vesta | 100 | 100 | 100 | 100 | 1.9 s | 0 | 0 ms |
| ONE Oddlings | 100 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |
| SaveThePlanet | 100 | 100 | 100 | 100 | 1.8 s | 0 | 20 ms |
| Experience | 100 | 100 | 100 | 100 | 0.8 s | 0 | 20 ms |
| About | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
| Contact | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| Lab | 100 | 100 | 100 | 100 | 0.8 s | 0 | 10 ms |
| Writing | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| Home (desktop preset) | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| Vesta (desktop preset) | 100 | 100 | 100 | 100 | 0.5 s | 0 | 0 ms |

All targets are met:

- Performance ≥ 95.
- Accessibility 100.
- Best practices ≥ 95.
- SEO ≥ 95.
- LCP ≤ 2.5 s.
- CLS ≤ 0.1.

Three changes during the work mattered:

- **Phone image:** the Oddlings phone image was hidden on small screens but still loaded eagerly. It is now lazy, so it never loads there.
- **Unused italic font:** an italic face was pulled in by one italic line. That style was removed.
- **Compression:** the local server now gzips text the way Pages does. Before that, case-study LCPs read 2.3–3.0 s because the CSS was sent uncompressed.

INP can't be measured in the lab, so TBT stands in for it. Field data (CrUX) will only exist once the site has enough real traffic.

### Visual, motion and manual checks

- **Screenshots:** every route was captured full-page at 1440, 768 and 390 px, plus 320 and 1920 for overflow. Two independent reviewers went through them (`QUALITY-REVIEW.md`).
- **Motion:** recorded as frame strips at desktop and mobile size. It covers the name rising on load, the reveals under fast scroll, and the menu opening and closing. Reduced motion removes all movement.
- **Keyboard:** a walkthrough covered the skip link, the navigation, the menu, project rows, the case-study contents, the Lab form and toggles, the Oddlings demo and email copy.
- **Without JavaScript:** all content is visible and navigation works. The copy button and the clip auto-play are the only features that need JavaScript.
- **CV:** the PDF is one A4 page, and its text extracts cleanly with `pdftotext`, which is a fair ATS proxy.
- **Word counts** inside `<main>` at 1440 px:

  | Page | Words |
  |---|---|
  | Home | 515 (baseline 832, 38 % less) |
  | Vesta | 895 |
  | ONE Oddlings | 854 |
  | SaveThePlanet | 747 |
  | Fenergo | 455 |

### Not verified here

- Real Safari, Firefox and physical phones.
- What LinkedIn's crawler renders for the social card. The tags and the 1200×630 images are in place, but checking needs LinkedIn's Post Inspector, signed in.
- The deployed site from the shell, which can't reach github.io. The deployment is checked through the GitHub deployments API and a real browser. The result is in the pull request.
