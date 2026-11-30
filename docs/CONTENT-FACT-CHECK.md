# Content fact check — claim ledger

Audit date: 29 November 2026. Baseline: `master` @ `a341ec4` (confirmed as the commit GitHub Pages last deployed, via the repository's deployments API; the live HTML references the same content-hashed CSS and media as a local build of that commit).

Sources consulted:

- **REPO** — this repository (`src/data/*`, `src/content/*`, generated pages, CV PDF, history incl. the reverted Phase 2 merge `53c9881` → revert `aecdad5`).
- **LI** — Marco's LinkedIn profile, read 29 Nov 2026 (experience, education, licences & certifications, languages, projects, featured).
- **BRIEF** — Marco's reconstruction brief (Project Marco), 29 Nov 2026.
- **VESTA** — `MarcoLadeira/Vesta` `main` @ `16d5ec9` (13 Oct 2026; no later push on any branch; no releases).
- **ONE** — `MarcoLadeira/ONE` `codex/oddlings-mobile-rescue` @ `5bbd742` (27 Nov 2026, PR #281), plus `docs/ODDLINGS.md`, `ODDLINGS-RELEASE-READINESS.md`, `docs/ASSETS-AND-CLAIMS.md`.
- **STP** — `MarcoLadeira/SaveThePlanet` `main` @ `28a304a` (README, evidence ledger).
- **DKIT** — dkit.ie programme pages.

Status key: ✅ verified · ⚠️ outdated · ❓ ambiguous · ❌ unsupported.

## Identity and employment

| # | Claim (as published) | Where | Source | Status | Correction | Publish? |
|---|---|---|---|---|---|---|
| 1 | Name: Marco Ladeira | everywhere | LI, BRIEF | ✅ | Wordmark set as MARCO LADEIRA | Yes |
| 2 | Associate Software Engineer at Fenergo | site.mjs, all pages, CV, JSON-LD | LI (Sep 2026 – present), BRIEF | ✅ | — | Yes |
| 3 | Promoted "2026" | experience.mjs, CV | LI: Associate from **Sep 2026** | ⚠️ imprecise | Graduate **Sep 2025 – Sep 2026**, Associate **Sep 2026 – present** | Yes |
| 4 | Joined Fenergo Sep 2025 as Graduate Software Engineer | experience, about, home | LI, BRIEF | ✅ | — | Yes |
| 5 | "One of a three-person engineering team that built an enterprise AI application" — presented as the **current** role summary, homepage hero, Fenergo case-study title, CV summary, OG card | experience.mjs (Associate role), projects.mjs `fenergo`, home, about, CV | BRIEF: the initiative was temporary (a few months), delivered to beta and **is over** | ⚠️ outdated | Past tense; one chapter of three; never the current team | Yes, as past work |
| 6 | "Building enterprise AI for financial-services compliance" as what Marco does now | site.description, home hero, about lead, CV summary, OG default | BRIEF: now in a different team and product domain (details not supplied) | ⚠️ outdated | Broad, accurate wording for the current team; no invented domain | Yes (broad) |
| 7 | Worked across three engineering teams | — (absent) | BRIEF | ✅ new | Added: platform/backend → AI initiative → current team | Yes |
| 8 | Core platform: event-driven backend, C#/.NET, CQRS, optimistic concurrency, idempotency, EventStoreDB, DynamoDB, CLM / KYC/AML | experience.mjs, notes | REPO note "First months at Fenergo" (Oct 2025), LI ("C#/.NET … CLM, KYC/AML") | ✅ | Keep at technology level only | Yes |
| 9 | "Selected for the company's **first** AI initiative" / "1st AI initiative at the company" stat | home proof, case study, note | LI says "one of Fenergo's first" | ❓ | Drop "first"; say "a CTO-led AI initiative" | Yes (narrowed) |
| 10 | Initiative was CTO-led | — | BRIEF | ✅ | Say "CTO-led initiative"; never "reported to the CTO" | Yes |
| 11 | Usage figures for the AI application and performance-review outcomes | LI only | LI | ❌ for publication (usage figures); **superseded for the rating by #64** | Internal metrics stay excluded by policy and by a unit test; the "Exceeding" rating is published since Marco supplied it in the phase 3 brief | **No** (metrics) |
| 12 | Location Dublin, Ireland | site.mjs | LI experience (Dublin · Hybrid) | ✅ | — | Yes |
| 13 | Email marcoladeirawork@gmail.com | site, CV | REPO handoff (confirmed 27 Nov) | ✅ | — | Yes |
| 14 | MaLi IT, Freelance Software Developer, 2024–2025 | experience.mjs, CV | Previous owner-reviewed site/CV (PR #2); not on LI | ❓ | Keep, low prominence (CV, experience) | Yes |
| 15 | LinkedIn headline "Full-Stack Software Engineer" | LI | LI | ❓ | Site uses the official title, Associate Software Engineer | — |

## Education, certifications, languages

| # | Claim | Where | Source | Status | Correction | Publish? |
|---|---|---|---|---|---|---|
| 16 | **AWS Certified Machine Learning — Specialty** (2026) | experience.mjs `certifications`, experience page, CV, note title/body, profile memory | LI lists "AWS Certified Machine Learning **Exam Prep** – Specialty", a course completed 5 Jan 2026; Phase 2 audit records Marco confirming it is exam preparation; no credential ID/Credly | ❌ as a certification | Removed as a certification everywhere. Listed under training as "AWS Machine Learning Specialty exam preparation (course), Jan 2026". The 14 Mar 2026 note is retitled and its body corrected; URL kept. Unit test forbids "AWS Certified" | Yes (corrected) |
| 17 | Microsoft Azure AI Essentials Professional Certificate (Microsoft & LinkedIn), Jun 2026 | — | LI | ✅ | Add under training | Yes |
| 18 | Career Essentials in Generative AI (Microsoft & LinkedIn), Jul 2026 | — | LI | ✅ | Add under training | Yes |
| 19 | React Essential Training (LinkedIn Learning), Oct 2025 | — | LI | ✅ | Add under training | Yes |
| 20 | BSc (Hons) in Software Development, Level 8, DkIT, 2024–2025, 2.2 | experience.mjs, CV | LI ("Bachelor's degree (Honours), Software Development", Sep 2024 – May 2025), previous CV audit (2.2) | ✅ / ❓ exact title | DkIT's programme is titled "BSc (Hons) in **Computing in** Software Development" (dkit.ie). Kept Marco's own wording; flagged for confirmation against the parchment | Yes |
| 21 | BSc in Computing, Level 7, DkIT, 2021–2024 | experience.mjs, CV | Old CV; LI shows "Bachelor's degree, Computer Science, 2021–2025" | ❓ | Kept "BSc in Computing (Level 7)", flagged | Yes |
| 22 | QQI Fine Art / Graphic Design, Ó Fiaich Institute, 2020–2021 | — | LI | ✅ new | Mentioned once on About (it explains the design interest) | Yes |
| 23 | Languages: English and Portuguese (native/bilingual), Spanish (limited working) | — | LI | ✅ new | Add to About and CV | Yes |
| 24 | ORO: "**sole developer** of the patient app" | experience.mjs notes, projects.mjs archive, about | LI: "Lead Front-End Developer … and Mahara Project Manager" | ⚠️ overstated | "Led front-end development of the ORO patient app" | Yes |

## Projects

| # | Claim | Where | Source | Status | Correction | Publish? |
|---|---|---|---|---|---|---|
| 25 | Vesta: private alpha, v0.2.1 Alpha.1, no public package | projects.mjs, CV | VESTA README (`0.2.1a1`), no releases | ✅ | — | Yes |
| 26 | Vesta "now" / actively developed | projects.mjs `year: 2026 — now` | VESTA: last commit 13 Oct 2026 | ⚠️ | "Private alpha · last development October 2026"; no claim of active work | Yes |
| 27 | Vesta "routes each task to the **cheapest model that can do it**", "**stopped instantly**" | projects.mjs lede | VESTA README (routing to "cheapest safe path"; cancellation polls ~5×/s) | ❌ as absolute | "Chooses a cheaper route where it can and asks before paid calls"; "Stop that ends the whole process tree" | Yes (narrowed) |
| 28 | Vesta test counts (~7,900 pytest fns, ~1,360 JS cases) | home proof row, case study | recount 29 Nov (grep): 7,936 `def test_`; about 1,350 JS `test(`/`it(` calls | ✅ | Moved out of prominent positions into the engineering section; removed from the CV | Yes (detail only) |
| 29 | Vesta 550+ PRs, 1,800+ commits, ~126k lines | home proof, results, CV | VESTA PR numbering shared with issues; LOC count depends on method (≈300k incl. tests) | ❓ vanity | Removed | No |
| 30 | Vesta screenshots | case study | VESTA visual-regression snapshots / mock-bridge render with fixture data | ✅ | Captions say "fixture data" | Yes |
| 31 | Oddlings: "Four characters … Circle, Square, Triangle and Diamond" | projects.mjs lede/overview | ONE preview now shows a larger cast (Heart, Crescent in preview art) | ⚠️ | No character count in copy | Yes |
| 32 | Oddlings: 20,000 boards re-verified, zero failures | home proof, case study, CV | ONE: latest report checked **60,000** boards (schedules 2, 3, 5), zero failures; adaptive schedules 40,000 | ⚠️ stale | Updated to the 27 Nov evidence, in the case study only | Yes |
| 33 | Oddlings "~1,100 tests" | home proof, case study, CV | ONE `npm run check`: 1,353 unit tests (27 Nov) | ⚠️ stale | "1,300+ unit tests" in case study detail | Yes |
| 34 | Oddlings status "in development, not yet public" | projects.mjs | ONE readiness: "Release recommendation: hold"; private preview | ✅ | — | Yes |
| 35 | Oddlings art | case study | ONE ASSETS-AND-CLAIMS: owner made the art with ChatGPT; rights review pending | ✅ | Say "character art made with ChatGPT under my direction"; show only preview-build captures; never Fever (owner marked it unfinished) | Yes |
| 36 | Oddlings media on master (run, today, meet, phone, video) | case study, home | Captured from an earlier preview; title screen current, board sprites older | ⚠️ | Re-captured from `5bbd742` | Yes |
| 37 | SaveThePlanet role "Product Owner & **Technical** Lead" | projects.mjs, experience, CV | LI: "Team Lead … and Product Owner"; BRIEF: "Product Owner and Team Lead"; STP README: "Product Owner & Technical Lead" | ❓ | "Product Owner and Team Lead" (Marco's current wording) | Yes |
| 38 | Hack the Climate 2026, Sep 2026, Microsoft's Dublin campus, four-person team | projects.mjs | STP README; LI ("at Microsoft Ireland") | ✅ | State the venue only; no Microsoft employment, endorsement or win implied | Yes |
| 39 | 475 automated tests (documented historical count) | home proof, case study, CV | STP evidence ledger | ✅ | Case-study detail only | Yes |
| 40 | Hackathon team photo, demo video | Phase 2 (reverted) | LI Featured (photo, YouTube demo in Marco's name) | ✅ | Team photo used small, credited to the event | Yes |
| 41 | NASA Space Explorer, Achievr, ORO archive entries | projects.mjs archive | Public repos | ✅ | ORO wording per #24 | Yes |
| 42 | Portrait | — | `assets/img/marco-ladeira.webp` from Marco's GitHub avatar (Phase 2 history), matches LinkedIn | ✅ authentic | Used on About and homepage; never generated or altered | Yes |

## Added after the independent review (29 Nov)

| # | Claim | Source | Status | Action |
|---|---|---|---|---|
| 47 | Current team: "building features, reviewing pull requests, integrating APIs and fixing production issues"; C#/.NET, TypeScript/React, AWS, Docker | Marco's own LinkedIn description of the Associate role | ✅ public, Marco's words | Kept at that level; no product area named |
| 48 | AWS course "MLS-C01", issuer AWS | LI licence entry and its attachment (completed 5 Jan 2026) | ✅ | Listed as a course |
| 49 | Oddlings stress test of 110,000 candidate boards | ONE `docs/ADAPTIVE.md`, `docs/DECISIONS.md` | ✅ | Kept in the case study |
| 50 | Vesta "tries the cheapest one" / tools send "nearly every task to the most expensive model" | — | ❌ absolute | Narrowed to "tries a cheaper capable one first" and "it's easy to send every small task to the most expensive model" |
| 51 | "from a blank page to something people use" | — | ❌ (products unreleased) | Reworded |
| 52 | January 2026 note: "inside real production systems", "internal workflows", "MCP-powered tooling" | — | ⚠️ inaccurate / internal detail | Edited, with a dated note on the page |
| 53 | SaveThePlanet credited to Marco alone in structured data | — | ⚠️ | JSON-LD now lists him as a contributor with his role; status text credits the four-person team |

## Added after the second independent review (29 Nov)

| # | Claim | Source | Status | Action |
|---|---|---|---|---|
| 54 | *(Wording superseded by #68.)* ONE Oddlings and Vesta are built with AI coding agents under Marco's direction | ONE `AGENTS.md` ("for every agent: Claude Code, Codex…"), `codex/*` branches; Vesta README and case study | ✅ | "Sole developer, AI-assisted" on both case studies, the work index and the CV; a "How it's built" line on Oddlings to match Vesta's |
| 55 | SaveThePlanet "using real Irish grid data" (home card, lede, CV) | STP README and evidence ledger: recorded EirGrid data, replayed forecasts, simulated fleet and tariffs | ⚠️ blurred | "Replays curtailment forecasts on real EirGrid data and plans charging for a simulated EV fleet" |
| 56 | AI initiative "from scratch" | not in any source | ❌ | Removed |
| 57 | First team dates "From Sep 2025" (no end) | January 2026 note marks the move to the AI initiative | ⚠️ read as concurrent | "Sep 2025 – early 2026" |
| 58 | Fenergo facts strip "Title: Associate · Since: September 2025"; work index "Associate · 2025 – now" | — | ⚠️ implied Associate since 2025 | Strip removed; index reads "Graduate, then Associate Software Engineer · Sep 2025 – now" |
| 59 | *(Wording superseded by #75.)* AWS exam-prep course listed under Training with a bold title | LI | ⚠️ skims as a credential | Title starts "Exam-prep course:", issuer line says "not a certification"; left off the CV |
| 60 | The March 2026 AWS note | — | ⚠️ its correction banner drew attention to the old claim and the note had little else | Retired; the URL redirects to Writing and the note is out of the feed and sitemap |
| 61 | CV skills PostgreSQL, Azure DevOps | Marco's previous CV (`a341ec4:src/pages/cv.mjs`) | ✅ his own earlier wording | Kept; no project on the site shows them, so worth confirming |
| 62 | Grade "Second Class Honours, Grade 2" | previous CV audit | ✅ | Kept on the CV, left off the website |
| 63 | Hero and Fenergo "Now" copy repeated the three-team summary and the current-team sentence verbatim on several pages | — | copy | Hero rewritten without the team list; Fenergo "Now" reworded; homepage section order changed so the teams appear once |

## Writing

| # | Item | Status | Action |
|---|---|---|---|
| 43 | "AWS ML Specialty and where my AI focus is heading" (14 Mar 2026) | ❌ claims a certification | First corrected in place; then retired after the second review (#60). The URL redirects to Writing |
| 44 | "Selected for Fenergo's first AI initiative" (12 Jan 2026) | ⚠️ "first", present tense | Kept as a dated historical note; title narrowed to "Joining an AI initiative at Fenergo"; banner notes the initiative has since finished |
| 45 | "First months at Fenergo" (31 Oct 2025) | ✅ historical | Kept, dated |
| 46 | Two essays (Dec 2025, Mar 2026) | ✅ opinion pieces in Marco's words | Kept; light copy-edit only; no new opinions added |

## Not published (by design)

Internal architecture, metrics, user counts, client names, screenshots of Fenergo software, internal team or product names, anything from Fenergo source code. (The "Exceeding" rating is the one exception, supplied by Marco: #64.)

## Needs Marco's confirmation (also in HANDOFF.md)

1. A public, employer-safe description of the current team's product area (site currently says "a different engineering team and product area").
2. Exact award titles on both DkIT parchments (programme pages use "BSc (Hons) in Computing in Software Development").
3. A Credly link if the AWS certification exam is ever passed — until then only the prep course is listed.
4. Whether the MaLi IT freelance role should stay (not on LinkedIn).
5. Approval to keep showing ONE Oddlings art publicly before its rights review closes.
6. The Level 7 dates (site and CV say 2021–2024; LinkedIn says 2021–2025) and whether PostgreSQL and Azure DevOps should stay on the CV.
7. A higher-resolution portrait and team photo (the sources are 460 px and 480 px, soft on high-density screens).

## Added in phase 3 (29 Nov)

| # | Claim | Source | Status | Action |
|---|---|---|---|---|
| 64 | Rated "Exceeding" in his performance review | Marco's phase 3 brief (stated as fact); also on his LinkedIn | ✅ | Shown as an outcome on the homepage, Experience, the Fenergo case study and the CV. No date is given, because none was supplied |
| 65 | "Promoted from Graduate in September 2026, a year after joining" | rows 3–4 | ✅ | Outcome line; not linked to any team or project |
| 66 | Platform team "Sep 2025 – Jan 2026"; AI initiative "Jan 2026, for a few months" | the 12 Jan 2026 note on joining the initiative | ✅ month of the move; the end month isn't public | Dates as written |
| 67 | Hack the Climate 2026 was held at Microsoft's Dublin campus | Marco's phase 3 brief; Hack the Climate listing | ✅ | Named as the venue only; no Microsoft role or endorsement implied |
| 68 | AI assistance on Vesta and ONE Oddlings | rows 54 | ✅ | Acknowledged once per project, in its engineering notes, as the brief asks; removed from role labels and the CV |
| 69 | Vesta recording | recorded from Vesta's real front end through its test bridge with sample events (the same fixtures as the screenshots) | ✅ | Captioned as such on the homepage and the case study; nothing in it is real usage |
| 70 | "The path a Stop takes" (Vesta) | Vesta `docs/CANCELLATION_AND_STREAMING.md`, `vestahub/accounts.py` | ✅ | Four steps as documented; the process-tree kill matches the current code excerpt |
| 71 | Hero line "Building enterprise software, AI systems and products of my own" | Marco's phase 3 brief (his suggested positioning) | ✅ | Used as he wrote it, on the homepage and the default social card. Review 1 asked for "enterprise software at Fenergo" only; kept his wording because AI systems covers the completed initiative and Vesta, and it doesn't say the current team does AI |
| 72 | "What I work on: AI systems" row | rows 5, 10 | ⚠️ was present tense ("language models in workflows…") | Now names the completed beta at Fenergo and Vesta separately |
| 73 | Team photo | LI Featured | ⚠️ alt said "four team members"; five people are visible and not all are confirmed teammates | Alt now "Marco and teammates at laptops…"; captions name the event only. Microsoft's campus is named twice (STP case study, Experience) |
| 74 | STP data wording | the team's README and demo script | ⚠️ "real" and "historical" were used for the same thing | "Recorded EirGrid data" everywhere, matching the provenance labels |
| 75 | AWS course | row 48 | ⚠️ the "not a certification" line from #59 wasn't rendered | Title now "AWS Machine Learning – Specialty exam-prep course (not a certification)"; still off the CV |
| 76 | CV team dates | row 66 | ⚠️ CV said "early 2026" and "2026, completed" | CV now matches the site |
| 77 | Fenergo case study pull quote and "reliability, security and human oversight came first" | no source; added in phase 1 | ❌ | Removed. The page keeps only what Marco did and what was delivered |
| 78 | About, "How I like to work" (three principles) and "if it isn't fun in the first ten seconds…" | no source; phase 2 wording | ❌ | Replaced by Marco's own words from the original About page ("software that feels composed… restraint, readability… not trying to impress through noise") and three facts from the projects |
| 79 | STP: "the judges' questions were about the data…" and "took an evening" | no source | ❌ | Removed. The new lesson quotes the team's own decision order (the repo's `CONTRIBUTING.md`: working demo, judge-visible value, reliability, polish) |
| 80 | "Every board breaks its goal in exactly one place" | ONE `docs/ODDLINGS.md` | ⚠️ the checker accepts any fixing swap, and the case study says so | Superseded by #87: the lede now says "one swap from its goal" everywhere |
| 81 | Fenergo platform: "It taught me to think about what must never happen twice…" | none (added 27 Nov, `2e1bd89`) | ❌ invented reflection | Removed |
| 82 | AI initiative bullets ("turning ambiguous requirements…", "testing and validating releases") and "each of us worked across the whole lifecycle" | none | ❌ | Cut back to the brief (three engineers, CTO-led, beta, full-stack C#/.NET and TypeScript/React) and Marco's own Jan 2026 note ("bringing MCP tooling and LLM workflows into enterprise financial software"). Same on the CV |
| 83 | STP role items ("Turned a broad climate brief…", "Built parts of the dashboard… reviewed code", "Wrote the business case and the demo script…") | STP README, "My contribution" | ⚠️ went beyond the README | Now the README's own wording: helped define the problem and direction; divided the work; coordinated integration and priorities; shaped the UX, business case and demo; forecasting, battery and EV work shared |
| 84 | Lessons: "stopped me from believing my own roadmap", "check them twice…", "the most useful thing I made…", homepage "so I like building products end to end" | none | ❌ written for him | Removed or restated as facts (Vesta's cancellation design notes; the generator plus an independent checker; the 110,000-board stress test; the team's decision order) |
| 85 | "for a few months" (AI initiative) | the brief says "several months" | ⚠️ | "From Jan 2026, for several months" on every surface |
| 86 | Current team name | the brief: don't invent details | ✅ | "Current team" everywhere (site and CV); no product area or team name |
| 87 | Oddlings lede, meta and social text | ONE docs, verify.ts | ✅ | "Every board is one swap from its goal" |
| 88 | CV, Oddlings "(60,000 boards checked, zero failures)" | row 32 (case study only) | ⚠️ volume figure as headline evidence | "a seeded board generator checked by an independent verifier" |
| 89 | CV: AI assistance | rows 54, 68 | ✅ owner may remove | One line under Selected projects: "Vesta and ONE Oddlings are my own products, built with AI coding agents under my direction." |
| 90 | Hackathon role label | STP README; the brief | ✅ | "Product Owner and Team Lead" on every surface (was "team lead" in three places). The STP README itself still says "Technical Lead": Marco's to change |
| 91 | About headline "where platform engineering meets product clarity" | Marco's March 2026 About page | ⚠️ dated, abstract | "I'm Marco, a software engineer at Fenergo in Dublin." His original wording stays in the "What I care about" paragraph |
| 92 | AWS line | row 48 | ✅ | "Exam preparation: AWS Machine Learning – Specialty (MLS-C01)", issuer "Course · Amazon Web Services". Still off the CV |
| 93 | `/updates/` index | duplicated the Writing notes | — | Now forwards to `/writing/#notes`; every note page keeps its address |
| 94 | Fine art and graphic design year (row 22) | Marco, 30 Nov: "I'd rather not mention it" | — | Removed everywhere: the homepage story section, About, Experience timeline and lede, About meta description |
| 95 | Languages: Chinese (limited working proficiency) replaces Spanish | Marco, 30 Nov | ✅ | Experience, About and CV |
| 96 | NASA Space Explorer showcase on the homepage | public repo README (`MarcoLadeira/NasaAPI`) | ✅ | Five NASA APIs, Express back end, React Query, route tests, Docker on Railway; hosted demo retired. Screenshot is the app's own home route, built from the public source on 30 Nov (no API data needed for that screen) |
| 97 | NASA Space Explorer case study | public repo: README, Dockerfile, `backend/src/routes`, `backend/tests`, commit history | ✅ | Built June 2025 (first commits 15 Jun 2025); route tests added June 2026; Curiosity and Perseverance only (Spirit and Opportunity were removed); the APOD route validates dates; Helmet with a CSP allowing NASA domains; health endpoint; Vercel + Render → one Docker image on Railway because of CORS. No rate limiting is claimed (the README mentions it, the code doesn't have it). No AI-assistance claim either way (unknown) |
| 98 | Fenergo career detail (30 Nov, from Marco) | Marco, in chat | ✅ | First team owns core platform domains (stand-ups, seniors, QA, POs, domain knowledge); MCP back-end server and tools on a VP-of-Engineering-led project, demoed to the CTO, mentored by the VP and team; then a specialised three-engineer team under the CTO with senior engineers and VPs; weekly live demos to the CTO and C-suite; built with Claude and AI tools before company adoption (rest of engineering on Copilot) to test whether they were good enough; app reached beta and the CTO presented it at the client council; then the current product team, promotion to Associate, and the AI-PDLC initiative. No names, metrics, internal system names or client details. "Conversational" role read as a standard product-engineering role |
