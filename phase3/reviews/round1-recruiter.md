# Phase 3 review 1: hiring panel and fact-check

Snapshot: local build, 29 Nov 2026 23:55 UTC, including the uncommitted OG and CV changes. I reviewed every page, the CV PDF, metadata, JSON-LD, OG PNGs, alt text, notes, essays and the ledger. No repo files were edited.

## 1. Six readers, 30 seconds each

| Reader | Remembers | Would interview because | Missing / friction | Score |
|---|---|---|---|---|
| Engineering manager | Associate at Fenergo, promoted in a year, "Exceeding"; event-sourced C#/.NET; Vesta's Stop path | Concrete engineering stories: the process-tree cancel and the independent board checker | No public C#/.NET; day job described generically; Vesta private; Oddlings has no source link | 7.5 |
| Technical recruiter | Title, employer, Dublin, CV in the nav, C#/TS/Python/AWS | Clean one-page CV; promotion plus rating | No target role, level or availability; LinkedIn cross-checks fail (#7; headline "Full-Stack") | 7 |
| CTO | Honest labelling: sample data, estimates, recorded vs simulated | Judgment about failure paths and trust | "AI agents do much of the typing" plus "7,900 pytest functions" reads as volume; "temporary" ×12 sounds defensive | 7 |
| Product manager | SaveThePlanet's narrowed question; seven-minute flow | Real scoping and team leadership | No user evidence anywhere; Vesta's user and alternatives unnamed | 6 |
| International employer | Dublin, EN/PT native, Fenergo explained in a line | Bilingual, regulated-fintech background | Work authorisation and relocation not stated; "Level 7/8", "QQI", "Grade 2" unexplained; "Exceeding" has no scale | 6 |
| Startup founder | Builds whole products with design sense; AI-native | Range: product, design, engineering, lead | Nothing released or usable; Vesta idle since Oct 2026; Work says "I'm building" | 6.5 |

Average 6.7.

## 2. Fact-check

| # | Location | Quote | Issue | Sev | Replacement |
|---|---|---|---|---|---|
| 1 | Home hero | "I build enterprise software and AI systems at work" | Implies current AI work. The initiative is over and the current domain is private. | High | "I build enterprise software at Fenergo, and products of my own outside it." |
| 2 | `og/default.png` | "Enterprise software, AI systems and products of my own." | Same implication on every share | High | "Enterprise software at Fenergo; developer tools and a game of my own." |
| 3 | Home, What I work on | "Language models in workflows with a person in control" (links Fenergo) | Present tense; describes an internal product | Med | "LLM integration on a completed Fenergo initiative; agents you can watch and stop in Vesta." |
| 4 | CV | "Sep 2025 – early 2026"; "2026, completed" | Site says "Jan 2026" and "Jan 2026, for a few months" | Med | Use the site's dates |
| 5 | Team photo alt (home, STP, About) | "Four team members working at laptops" | Five or six people are visible, not clearly all the team | Med | "Marco and teammates at Hack the Climate 2026" (confirm who is pictured) |
| 6 | Work lede | "two products I'm building on my own" | Vesta last developed Oct 2026 | Med | "two products of my own" |
| 7 | Experience, CV | MaLi IT; Level 7 "2021 – 2024"; degree title | Not on LinkedIn; LinkedIn says 2021–25; DkIT title differs | Med (owner) | Confirm |
| 8 | Oddlings art, OG card | "character art with ChatGPT" | Rights review still open | Med (owner) | Approve or hold |
| 9 | Training | "Exam-prep course: AWS Machine Learning – Specialty (MLS-C01)" | Exam code and AWS issuer still skim as a credential | Low | "AWS ML Specialty exam-prep course (not certified)" |
| 10 | Outcomes, CV | "Exceeding — my performance review rating" | No cycle or scale | Low | "Rated Exceeding in my [year] review" |
| 11 | Note, Jan 2026 | "More to come as the initiative develops." | Dangling present tense after the 29 Nov edit | Low | Delete |
| 12 | Note, Oct 2025 | "TypeScript and C# inside real platform constraints" | The platform skills don't include TypeScript | Low | Align |
| 13 | Oddlings | "broken in exactly one place … one swap fixes it" | The checker accepts any valid swap, and there can be several | Low | "Every board is one swap from its goal." |
| 14 | STP card, glance | "on real EirGrid data" | The lede and CV say "historical"; "real" next to "forecasts" blurs them | Low | "recorded EirGrid data" |
| 15 | Vesta features; inner `twitter:title` | alt "Vesta: Choose a model…"; "Experience" | The alt repeats the heading; the title drops the name | Low | Describe each screen; add "— Marco Ladeira" |
| 16 | Ledger | #11, "Not published: performance ratings", #54, #59 | These contradict #64, #68 and the live site | Low | Mark superseded |

Verified clean:
- Titles and the promotion date.
- "CTO-led", with no reporting line implied.
- STP: venue only, no win implied, with recorded, predicted and simulated labels.
- No reply-time promise.
- No "first AI initiative", "certified" or "from scratch".
- Person JSON-LD.
- The CV is one page, as Contact says.

## 3. Repetition and copy

- **The Fenergo page says the AI initiative three times.**
  - The progression summary.
  - "For a few months in 2026, I was one of three engineers…"
  - "The initiative was temporary. When it ended…", then "Since the initiative ended…"
  - Fix: use the compact progression here, keep the prose and say "temporary" once.
- **Experience copies Fenergo verbatim:** the progression, skills and outcomes. The "about" sentence and the outcomes strip are on home too. Show the outcomes on home, Fenergo and the CV only.
- **Repeated phrases:**
  - "exactly one place" appears 8 times. Keep it in the lede.
  - The Stop line appears 5 times ("really stops", "actually stop", "stops it", "buttons that stop"). Keep the heading.
  - "Microsoft's Dublin campus" appears 5 times. Keep it in the STP case study and Experience.
  - The STP judges anecdote and "seven minutes" each appear twice, as does "first ten seconds" on About. Keep one of each.
- "Current team" with its "Current" badge reads "Current team Current". Rename it to "A different team".
- **AI-sounding copy:**
  - The Fenergo pull quote, "a confident wrong answer is worse than no answer", is the page's largest text and generic. Cut it.
  - "from a blank page to a product": change to "apps I designed and built".
  - In the note: "built to be relied on, rather than a demo" and "matter more than novelty" (the hybrid essay uses it too).
  - In the essays: "force multiplier", "sweet spot is composition", "centre of gravity is moving upward". Ground each essay in one Vesta example.
- The CV summary repeats the header title. Open with "Engineer with experience across…".

## 4. Consistency

**Consistent:** titles and promotion date; current team "2026 – present"; statuses (Vesta private alpha, Oddlings in development, STP complete, AI initiative completed) across home, Work, case studies, CV and OG cards; STP facts; education years.

**Mismatched:** CV team dates (#4); present-tense AI in hero and default OG card (#1–2); STP "real" vs "historical" (#14); TypeScript in the 2025 note (#12); site vs LinkedIn (#7).

**AI assistance:** once per case study, left off the CV as briefed. Adding "(AI-assisted)" once on the CV would head off an interview surprise. That's Marco's call.
