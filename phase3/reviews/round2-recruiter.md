# Portfolio review 2: hiring panel and fact-check

Commit `7fa1aa9`, 30 Nov 2026. I read all routes, the CV PDF, the five OG cards, the meta tags, JSON-LD and alt text. The shipped HTML matches a fresh build. Claims were checked against the ledger, the owner facts and the Vesta, ONE and STP repos. Screenshots are in `shots/`.

## Readers

| Reader | Remembers | Why interview | Friction | Score |
|---|---|---|---|---|
| Eng. manager | Promoted in a year, Exceeding, three teams; then Vesta's Stop path | Fast growth and real debugging depth | Little on his own Fenergo scope; "A different team" is empty; some reflections read as ghost-written | 7 |
| Recruiter | Title, employer, C#/.NET + TS/React, CV in the first screen | Clean .NET/full-stack match; one-page ATS CV | Odd dates; defensive AWS line; four labels for the hackathon role | 8 |
| CTO | Vesta recording, decisions table, independent checker | Judgement; sample data and estimates labelled | "Agents do much of the typing" raises "what did you write?"; Oddlings lede contradicts its body | 7 |
| Product manager | STP's narrow problem, provenance labels | Thinks in flows and scope | No users or outcomes; STP role claims go beyond the team README | 7 |
| International employer | Dublin; English and Portuguese native | Bilingual, regulated fintech | Nothing on work authorisation or relocation; NFQ/QQI/"Exceeding" unexplained | 6.5 |
| Startup founder | "Product builder", two products of his own | AI-native, complete UX | Nothing to try: no live build, private repos | 7.5 |

**Average: 7.2 / 10.**

## Fact-check

| # | Location | Quote | Issue | Sev. | Replacement |
|---|---|---|---|---|---|
| 1 | Fenergo #platform | "It taught me to think about… what must never happen twice, which I now apply…" | Invented reflection (agent, `2e1bd89`); no ledger row; not in his Oct 2025 note | **High** | Delete |
| 2 | STP, "my role" | "Turned a broad climate brief into one problem", "Built parts of the dashboard… reviewed code", "Wrote the business case and the demo script, and kept the evidence ledger" | Claims more than the team README: "helped define the problem and product direction… shaped the user experience, business case and end-to-end demonstration". Single-commit repo can't confirm who wrote what | **High** | "Helped define the problem and product direction; set scope. Coordinated integration and priorities. Shaped the business case and end-to-end demo." |
| 3 | Fenergo #ai-initiative | "each of us worked across the whole lifecycle", plus the three bullets | No ledger source; claims about employer work | Med | Cite the source (LinkedIn?) or cut to ledger rows 25 and 47 |
| 4 | Lessons | "stopped me from believing my own roadmap"; "check them twice"; "the most useful thing I made was the shared product flow" | Agent-written philosophy | Med | Keep only the sourced lessons (110,000 boards; decision order). Vesta: "Vesta's design docs keep measured facts apart from plans." |
| 5 | Home About band | "…so I like building products end to end." | Added in phase 3 (`283f805`) | Med | Cut |
| 6 | Oddlings lede, meta, og/twitter | "breaks its pattern in exactly one place" | The body says "at least one swap… including ones the generator didn't plan" | Med | "Every board is one swap from its goal: swap two characters to fix it, and the next one drops in." |
| 7 | CV, Oddlings | "(60,000 boards checked, zero failures)" | Ledger row 32 says case study only; a test-volume figure used as headline evidence | Med | "…a seeded generator checked by an independent verifier" |
| 8 | CV, Vesta and Oddlings | "Sole developer" | The CV travels alone and never mentions AI assistance | Med (owner) | Once: "Independent products, built with AI coding agents under my direction." |
| 9 | Home, Fenergo, Experience | "A different team" | Called "Current team" in the skills map and CV | Med | "Current team" everywhere |
| 10 | 4 surfaces | "Jan 2026, for a few months" | The owner says "several" | Low | "From Jan 2026, for several months" |
| 11 | Home, "What I work on" | "Event-driven C#/.NET services… built for retries…" | Present tense for a team that ended in Jan 2026 | Low | "What I've worked on"; add "(my first Fenergo team)" |
| 12 | Home capabilities | "products I designed and built myself" | Claims more, given the agents | Low | "products of my own" |
| 13 | About lead | "where platform engineering meets product clarity" | His March 2026 words, now dated and abstract | Low | "I'm Marco, a software engineer at Fenergo in Dublin." |
| 14 | Experience, Training | "…exam-prep course (not a certification)" | Accurate but defensive | Low | "Exam preparation for AWS ML – Specialty (MLS-C01)" with "Course · AWS · Jan 2026" beneath |
| 15 | Fenergo, home, Experience, CV | EventStoreDB, DynamoDB, CQRS on the "core… platform" | The closest thing to internal architecture. He published it himself (row 8), but the Fenergo [job ad](https://builtin.com/job/senior-software-engineer-c/6555933) I checked names only C#/.NET and AWS | Low (confirm) | Keep on the Fenergo page and in the note; drop from the CV |
| 16 | OG, home and Work indexes | "Team lead" / "Hackathon team lead" | Four labels for one role | Low | "Product Owner and Team Lead" |
| 17 | Default og:image:alt; unused `outcomes` and `site.summary` | "…in my first year" | The alt doesn't describe the card; the dead data holds an unconfirmed claim | Low | Rewrite the alt; delete the dead data |

**Confidentiality:** nothing else found. There are no metrics, clients, team names or Fenergo screens.

**Verified:** titles and dates, Exceeding, CTO-led, three teams, beta, Microsoft campus as venue only, team of four. AWS is listed as a course and is absent from the CV. Vesta: 0.2.1a1, Oct 2026, 20-minute timeout, worktrees, revocable push consent. Oddlings: 60,000, 1,353, 110,000, Glicko, −15 s. STP: 475 tests, 7-minute demo, EirGrid day in May 2026.

## Repetition and copy

- "three engineering teams": 7 times on 6 surfaces. "to beta": 9 times on 5, including 3 on the homepage.
- "Exceeding": the same sentence shape on 4 surfaces. "Product Owner and Team Lead": 6 times. "Hack the Climate 2026": 8 times.
- "fine art": 7 times on 4 surfaces, including a whole homepage section, although ledger row 22 meant it for About only. The homepage band nearly repeats About word for word ("looks and feels… how it runs"). Replace it with a one-line About teaser.
- Generic copy:
  - CV summary "Engineer with experience across enterprise software, full-stack development and AI systems." → "Since joining Fenergo in September 2025 I have worked in three teams, including a CTO-led AI initiative that took an enterprise AI application to beta, and I build products of my own."
  - "making sure the demo told the truth" → "making sure every number was labelled by source".
  - "Most of the game's feel comes from engineering." → "The feel comes from small details:".
  - Lab "the first hour of a design review, made interactive" → cut.

## Consistency

- ✅ Titles and dates, Vesta "Private alpha", AWS handling, JSON-LD, and OG cards match the pages (except the STP kicker).
- ❌ Current team name; STP role (four labels, and the linked README says "Technical Lead"); the Oddlings rule (exactly one place / one swap from its goal / at least one swap).
- ⚠️ The current team has no start month; the AI initiative is "a few" here but "several" in the owner's words.

## Needs the owner's confirmation

1. STP specifics: dashboard code, code review, demo script, ledger. Also update the README's "Technical Lead".
2. The source of the AI-initiative bullets.
3. Should the CV carry one AI-assistance line?
4. The AI initiative's end month and the current team's start month.
5. Is Fenergo comfortable with EventStoreDB, DynamoDB and CQRS being named?
6. Where "Exceeding" sits on Fenergo's scale, if that can be said.
7. A work-authorisation, relocation or remote line.
8. The Lab is an agent rebuild (`2e1bd89`) of his May 2026 experiment. Is he happy to present it?
9. Carried over from the ledger: degree titles, Level 7 dates, MaLi IT, PostgreSQL and Azure DevOps, Oddlings art rights.
