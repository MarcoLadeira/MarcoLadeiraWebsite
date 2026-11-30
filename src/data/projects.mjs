// Project and case-study content. Every number is traceable to the project's own repository
// (see docs/CONTENT-FACT-CHECK.md). `status` must describe the real state of the work today.
//
// Each case study is an ordered list of blocks, so every project can tell its story in its
// own order with its own media, while sharing one design system. Block types are rendered by
// src/pages/work.mjs; ids become the in-page contents.

export const projects = [
  {
    slug: "vesta",
    name: "Vesta",
    kind: "Independent product",
    category: "AI coding workspace",
    status: "Private alpha",
    statusLong: "Private alpha · v0.2.1 Alpha.1 · not publicly released",
    glance: [
      ["The problem", "AI coding tools spend tokens you can't see, take actions that are hard to inspect, and are hard to stop."],
      ["What I built", "A desktop app and CLI on one Python core: model routing, a live work log, cost tracking and a Stop button that ends the whole task."],
      ["My role", "Sole developer: product, design and engineering."],
      ["Where it stands", "Private alpha, v0.2.1. Not publicly released."],
    ],
    recording: {
      src: "assets/video/vesta-stop-8773d76154.mp4", poster: "vesta/recording-poster", width: 1200, height: 760,
      caption: "Recorded from Vesta's own front end with sample events: a task runs, the work log fills in, and Stop ends it.",
    },
    year: "2026",
    role: "Sole developer: product, design and engineering",
    roleShort: "Sole developer",
    team: "Solo",
    stack: ["Python", "PySide6 / QtWebEngine", "JavaScript", "SQLite", "pytest", "Vitest", "Playwright"],
    card: "A desktop app and CLI for AI-assisted coding. Pick a model or let it choose, watch each step as it runs, stop it at any point and see what it cost.",
    lede: "A desktop app and CLI for AI-assisted coding. Pick a model or let it choose, watch each step as it runs, stop it at any point and see what it cost.",
    stage: { kind: "window", main: "vesta/running", alt: "Vesta's desktop app mid-task: a live work log of files read and a test command running, with a red Stop button in the composer" },
    blocks: [
      {
        t: "text",
        id: "what",
        h: "What it is",
        body: [
          "Vesta sits between a developer and the AI coding tools they already use: Claude, Codex, Copilot and local models. You describe a task. Vesta picks a model, or uses the one you choose, then runs it with a live work log. It records what the run cost and lets you stop it at any moment.",
          "One Python core drives both a desktop app and a command-line interface, so the two can't drift apart.",
        ],
      },
      {
        t: "video",
        id: "run",
        h: "See it run",
        src: "assets/video/vesta-stop-8773d76154.mp4",
        poster: "vesta/recording-poster",
        width: 1200,
        height: 760,
        label: "Vesta running a task, then stopped",
        caption: "Recorded from Vesta's own front end with sample events, at 1.25× speed: a task runs, the work log fills in as files are read and commands run, and Stop ends it. The stopped card offers Retry or Edit prompt.",
      },
      {
        t: "features",
        id: "product",
        h: "The product",
        items: [
          { key: "vesta/models", alt: "Vesta's model menu: Auto marked Recommended, then Claude, Codex, Copilot and Gemini models and a local Qwen coder, above a search box", title: "Choose a model, or let Auto decide", body: "Auto tries cheaper routes first (deterministic tools, then local models), and paid cloud models only run once you confirm. You can still override the model for any task." },
          { key: "vesta/finished", alt: "A finished Vesta run: a one-line summary, a table of checks that passed, and the changed file with its added and removed lines", title: "See what actually happened", body: "A finished run ends with a short summary, the checks that passed and the files that changed, each with its diff." },
          { key: "vesta/usage", alt: "Vesta's Usage screen: spending today and this month, what remains of a daily limit, a monthly limit and an ask-before threshold of $0.50", title: "Know what it costs", body: "Spending today and this month, budgets, and a threshold that asks before a task that would cost more. Costs are estimates and are labelled as estimates." },
          { key: "vesta/safety", alt: "Vesta's Safety and Privacy screen: permissions, a Use local only button, a switch to ask before using cloud models, and privacy guarantees", title: "Stay in control", body: "Run modes and permissions decide what an agent may do. Edits run in isolated Git worktrees, and pushing needs explicit consent that you can revoke." },
        ],
        note: "Screens rendered from Vesta's real front-end with its test fixtures, so names and amounts are sample data.",
      },
      {
        t: "text",
        id: "why",
        h: "Why I built it",
        body: [
          "I use these tools every day. They're powerful, but they spend tokens you can't see and run actions you can't easily inspect, and it's easy to send every small task to the most expensive model. I wanted three things together: a sensible route for each task, a clear view of what the agent is doing, and a Stop button that stops it.",
        ],
      },
      {
        t: "challenge",
        id: "stop",
        h: "Making Stop actually stop",
        body: "Model calls run as provider command-line subprocesses. The first version used a blocking call with a 20-minute timeout, so pressing Stop did nothing, and a late reply could overwrite the screen. I rebuilt the whole path. A cancellation signal now travels from the button, through the Qt bridge and the task pipeline, to a streaming reader that checks it about five times a second. That reader ends the entire process tree, including child processes that could otherwise keep spending money or editing the repository. Results from cancelled requests are ignored by request ID.",
        stepsTitle: "The path a Stop takes",
        steps: [
          ["Button", "Stop sends a cancel for the current request ID through the Qt bridge."],
          ["Pipeline", "The request's cancel event is set. If the model hasn't been called yet, nothing is spent."],
          ["Runner", "While streaming, the reader checks the event about five times a second and ends the CLI's whole process tree."],
          ["Screen", "Every message carries its request ID, so late output from the stopped request is dropped."],
        ],
        code: {
          lang: "python",
          label: "vestahub/accounts.py, excerpt",
          text: `def _terminate(proc, *, tracker=None) -> bool:
    """Stop a running process *and its whole tree*: grandchildren
    spawned by a provider CLI must not survive Stop and keep
    spending or mutating the repo."""
    if tracker is not None:
        tracker.force_terminate(reason_code="process_tree_termination_started")
    terminate_tree(proc)
    confirmed = proc is None or proc.poll() is not None
    if tracker is not None and confirmed:
        tracker.mark_terminated(reason_code="process_exit_observed")
    return confirmed`,
        },
      },
      {
        t: "challenge",
        id: "routing",
        h: "Routing by capability",
        body: "Auto mode first picked the first free model on the list and gave up at the first error. Now it scores the models you have against the task and tries a cheaper capable one first. It falls back automatically on empty answers, rate limits or authentication failures. It only stops to ask when a call is paid, destructive or irreversible. Measuring routing quality at scale is still to do.",
      },
      {
        t: "decisions",
        id: "decisions",
        h: "Decisions and trade-offs",
        rows: [
          ["Desktop shell", "PySide6 + QtWebEngine with a web UI inside", "Electron; native Qt widgets", "Keeps the core in Python next to the CLI. Costs a larger install and a classic fallback window to maintain."],
          ["Cost model", "Tiered estimates with configurable rates", "Exact per-provider billing", "Reproducible and honest, labelled as estimates. Not an invoice."],
          ["Safety", "Isolated Git worktrees; push needs revocable consent", "Edit in place", "A little more disk and plumbing; a bad run can't touch your working copy or remote without permission."],
          ["Testing", "Mocked provider runtimes", "Live provider calls in CI", "Fast, free and deterministic. Live behaviour is covered by a separate opt-in canary."],
        ],
      },
      {
        t: "notes",
        id: "engineering",
        h: "Engineering notes",
        body: [
          "The repository has about 7,900 pytest functions and more than 1,300 Vitest and Playwright cases. These include visual-regression snapshots of the interface in several themes, at phone, tablet and desktop sizes. A mock Qt bridge lets the real front-end JavaScript run in Chromium without Qt, and that is how the screens on this page were rendered. Model runtimes are mocked, so no test spends money or makes a network call.",
          "How it's built: I design, direct and review the work. AI coding agents do much of the typing, and every change has to pass the test suites before it merges. Vesta partly exists to make that way of working cheaper and safer.",
        ],
      },
      {
        t: "status",
        id: "status",
        h: "Status",
        body: "Private alpha (v0.2.1 Alpha.1). There is no public package or installer, and the repository is private. The most recent development was in October 2026.",
        links: [],
      },
      {
        t: "lessons",
        id: "lessons",
        h: "What I learned",
        items: [
          "Cancellation took longer to get right than the happy path: timeouts, child processes and late replies all needed their own design.",
          "Vesta's design docs keep measured facts apart from plans. That habit stopped me from believing my own roadmap.",
        ],
      },
    ],
  },
  {
    slug: "oddlings",
    glance: [
      ["The idea", "A five-minute puzzle: fix each board's pattern with one swap, then the next board drops in."],
      ["What I built", "The game, a seeded board generator, an independent checker and an on-device difficulty model."],
      ["My role", "Sole developer: game design, engineering and production."],
      ["Where it stands", "In development, in a private preview. Not released."],
    ],
    name: "ONE Oddlings",
    kind: "Independent product",
    category: "Browser puzzle game",
    status: "In development",
    statusLong: "In development · private preview · not yet released",
    year: "2026",
    role: "Sole developer: game design, engineering and production",
    roleShort: "Sole developer",
    team: "Solo",
    stack: ["TypeScript", "React", "Vite", "CSS Modules", "Web Audio", "Vitest", "Playwright"],
    card: "A five-minute puzzle game. Swap two characters to fix the pattern and the next board drops in. Every generated board is checked for fairness, and free runs get harder as you improve.",
    lede: "A five-minute browser puzzle game. Every board breaks its pattern in exactly one place: swap two characters to fix it, and the next one drops in.",
    stage: {
      kind: "play", main: "oddlings/run", phone: "oddlings/today-phone",
      alt: "A ONE Oddlings run: a 3×3 board of shape characters, the goal card 'Row buddies: same shape across each row', the score and the five-minute timer",
      phoneAlt: "ONE Oddlings' Today screen at phone size: 'Ready. Set. Fix!', a Start run button and today's daily ticket",
      // The case study opens on a different pair, so it doesn't repeat the homepage or the recording below it.
      hero: {
        main: "oddlings/today", phone: "oddlings/run-phone",
        alt: "ONE Oddlings' Today screen on desktop: 'Ready. Set. Fix!', a Start run button, today's daily ticket and the cast of shape characters",
        phoneAlt: "A run at phone size: the 3×3 board with the middle row of squares ticked, the goal 'Same shape across each row' and the timer at 4:58",
      },
    },
    blocks: [
      {
        t: "text",
        id: "game",
        h: "The game",
        body: [
          "Circle, Square, Triangle and friends stand on a 3×3 board, under a goal such as “same shape across each row”. Swap two of them to meet it. Fix as many boards as you can in five minutes. The goals start simple and work up to mirrors, weaves and shifts.",
          "There's a daily run with the same boards for everyone and one try a day, so streaks mean something. Practice mode has no clock. A wrong swap puts the board back and costs fifteen seconds, which keeps beginners moving while still rewarding accuracy.",
        ],
      },
      {
        t: "video",
        id: "play",
        h: "Play",
        src: "assets/video/oddlings-gameplay-a28e4b5896.mp4",
        poster: "oddlings/poster",
        width: 1280,
        height: 800,
        label: "ONE Oddlings gameplay recording",
        caption: "An automated playthrough of a seeded run in the preview build, at 1.25× speed and without sound. It shows two fixes, then a wrong swap (the board is restored and the clock loses 15 seconds), then two more fixes.",
      },
      { t: "demo", id: "try", h: "Try the rules" },
      {
        t: "challenge",
        id: "fair",
        h: "Every board has to be fair",
        body: "The generator builds a finished picture, then breaks it with one swap. That alone isn't enough, because a bug could still ship a board that can't be solved. A separate checker that shares no code with the generator reads each board as plain rows and columns and confirms at least one swap satisfies the goal on screen. Any swap that does is accepted, including ones the generator didn't plan. The latest quality report generated 20,000 boards for each of three board schedules and checked all 60,000 of them, with zero failures.",
        code: {
          lang: "ts",
          label: "src/experiments/fix/arcade/verify.ts, excerpt",
          text: `// Independent stated-goal checker: operates on literal row strings,
// not gameplay helpers.
export function checkedRepairs(grid: readonly Glyph[], goal: Goal): Pair[] {
  const found: Pair[] = [];
  for (let a = 0; a < 8; a++)
    for (let b = a + 1; b < 9; b++) {
      const left = grid[a], right = grid[b];
      if (!left || !right || sameLook(left, right)) continue;
      const trial = grid.map((g, i) => (i === a ? right : i === b ? left : g));
      if (check(trial, goal)) found.push([a, b]);
    }
  return found;
}`,
        },
      },
      {
        t: "challenge",
        id: "adaptive",
        h: "Difficulty that adapts, privately",
        body: "Free runs adjust to the player using an on-device skill model in the style of Glicko. It keeps one ability estimate per kind of goal, each with its own uncertainty, and predicts the chance of a clean solve. Time played, device and account never influence a choice. Daily runs never adapt, so everyone gets the same boards.",
      },
      {
        t: "media",
        id: "feel",
        h: "Feel",
        key: "oddlings/meet",
        alt: "The 'Meet the Oddlings' page: the cast of cheerful shape characters, with cards showing each one's poses",
        caption: "Meet the Oddlings. I made the character art with ChatGPT and cleaned and checked it with my own asset scripts. Each character has waiting, picked-up, oops and fixed-it poses.",
        body: [
          "Most of the game's feel comes from engineering. Pieces that already fit get a tick, so your eye goes to the rest. The time bar drains steadily, and each fix in a row plays a note a semitone higher. Sound is off until you turn it on, and reduced motion removes movement without hiding any information. You can swap by tapping twice, dragging or using the keyboard.",
        ],
      },
      {
        t: "notes",
        id: "engineering",
        h: "Engineering notes",
        body: [
          "How it's built: I design the game, direct the work and review every change. AI coding agents write much of the code, and a change only merges once the checks below pass on my machine.",
          "The ONE repository holds both of its games. As of the last full check on 27 November 2026, it has more than 1,300 unit tests, plus end-to-end tests in Chromium and WebKit. Replay tests pin old board schedules, so a shared link never changes what it replays. A sprite check covers transparency, framing and a shared foot line for every character, and the build fails if a web-sized image goes stale.",
        ],
      },
      {
        t: "status",
        id: "status",
        h: "Status",
        body: "In development, in a private preview. It isn't released yet. The remaining release work is testing on real phones, a first-time player test, and a rights review of the character art. Every screenshot and the recording on this page come from the preview build.",
        links: [],
      },
      {
        t: "lessons",
        id: "lessons",
        h: "What I learned",
        items: [
          "If the rules are the product, check them twice, with two pieces of code that don't share assumptions.",
          "Measure before you promise. A stress test of 110,000 boards showed that most goals have only a handful of truly different layouts, so variety had to come from mixing goals. That changed the roadmap.",
        ],
      },
    ],
  },
  {
    slug: "savetheplanet",
    glance: [
      ["The problem", "Ireland sometimes turns wind and solar down because the grid can't use the power. Could EV charging use it instead?"],
      ["What we built", "A prototype that replays curtailment forecasts on recorded EirGrid data and plans charging for a simulated fleet."],
      ["My role", "Product Owner and Team Lead of a four-person team at Hack the Climate 2026."],
      ["Where it stands", "Complete, as a hackathon prototype. A pilot would need live data and a partner charging site."],
    ],
    name: "SaveThePlanet",
    kind: "Hackathon · team lead",
    category: "Hack the Climate 2026",
    status: "Complete",
    statusLong: "Hackathon prototype · complete",
    year: "Sep 2026",
    role: "Product Owner and Team Lead of a four-person team",
    roleShort: "Product Owner and Team Lead",
    team: "Four people",
    stack: ["Python", "JavaScript", "Forecasting model (GridToEv)", "Constraint-based optimisation"],
    card: "I led a team of four. Our prototype replays curtailment forecasts on recorded EirGrid data and plans charging for a simulated EV fleet around the energy that would be wasted.",
    lede: "Can we predict renewable electricity that's about to be wasted, and turn it into cheaper, better-timed EV charging? A four-person hackathon prototype: forecasts replayed on recorded EirGrid data, charging planned for a simulated fleet.",
    stage: { kind: "duo", main: "savetheplanet/forecast", photo: "savetheplanet/team", alt: "SaveThePlanet's Forecast screen: a replay of a past day comparing the model's predicted curtailment with what EirGrid observed", photoAlt: "Marco and teammates at laptops around a table at Hack the Climate 2026, the event's banner behind them", photoCaption: "Hack the Climate 2026, Dublin." },
    blocks: [
      {
        t: "text",
        id: "problem",
        h: "The problem",
        body: [
          "Sometimes Ireland has to turn wind and solar generation down because the grid can't use the power at that moment. Meanwhile, electric cars charge whenever their drivers plug in. So the useful question is narrower than whether there's surplus: can a specific charging site, with specific cars, use that energy in time, and does that beat ordinary smart charging?",
        ],
      },
      {
        t: "flow",
        id: "solution",
        h: "What we built",
        intro: "One product flow, the spine of the seven-minute demo:",
        steps: [
          ["Forecast", "Predict renewable energy at risk of being turned down, 30 minutes ahead."],
          ["Recover", "Decide how much a charging site could realistically absorb."],
          ["Charge", "Plan charging within site limits, charger counts and each car's arrival and departure."],
          ["Impact", "Estimate who saves what, and only make an offer when it's cheaper than ordinary smart charging."],
        ],
      },
      {
        t: "role",
        id: "role",
        h: "The team, and my role",
        intro: "Four of us built SaveThePlanet at Hack the Climate 2026, at Microsoft's Dublin campus. I was the Product Owner and Team Lead, which meant deciding what we would build, keeping four people building the same thing, and making sure the demo told the truth.",
        items: [
          ["Product", "Turned a broad climate brief into one problem and the product flow above. Set scope and priorities."],
          ["Team", "Split the work across four people, ran integration and kept the build ready to demo."],
          ["Engineering", "Built parts of the dashboard, coordinated the back end and model integration, and reviewed code. Forecasting, battery and EV work were shared across the team."],
          ["Pitch", "Wrote the business case and the demo script, and kept the evidence ledger behind every number on the slides."],
        ],
      },
      {
        t: "provenance",
        id: "real",
        h: "What's real, and what isn't",
        intro: "Every value on screen carries a label for where it came from.",
        items: [
          ["Recorded", "EirGrid dispatch-down records, for example a full curtailment day in May 2026."],
          ["Predicted", "Historical replays of the team's GridToEv model, 30 and 60 minutes ahead. These are not live forecasts."],
          ["Calculated", "Charging plans from the constraint-aware optimiser."],
          ["Simulated", "The fleet, tariffs, battery and hydrogen scenarios, and the business case. They're illustrative and labelled that way in the product."],
        ],
      },
      {
        t: "gallery",
        id: "screens",
        h: "Screens",
        items: [
          { key: "savetheplanet/charging", alt: "Charging screen: renewable supply at risk against planned charging demand over a replayed day", caption: "Charging: a replayed day, with the energy at risk against the planned charging. The data is historical, not live control." },
          { key: "savetheplanet/impact", alt: "Impact screen: how the extra saving is split between drivers, the charging operator and the platform", caption: "Impact: who saves and who earns. Every figure here is simulated and illustrative, and the screen says so." },
        ],
      },
      {
        t: "challenge",
        id: "feasible",
        h: "Checking a plan is physically possible",
        body: "The optimiser checks every plan against hard limits: site power, charger counts and rates, and each car's arrival, departure and energy need. When a car can't be served, it says why, starting with the most fundamental reason. A forecast that looks tempting but that the fleet can't absorb is shown as exactly that. The replay also can't cheat. Offers lock 30 minutes before a window, are chosen from predictions only, and never mix the 30- and 60-minute forecasts. Tests enforce these rules.",
        code: {
          lang: "python",
          label: "backend/optimizer.py, excerpt",
          text: `def check_plan(plan):
    """Every hard-constraint violation in a plan (empty list when feasible)."""
    problems = []
    for vehicle in plan.fleet['vehicles']:
        vid, site = vehicle['id'], plan.sites[vehicle['site']]
        for slot, energy in plan.alloc[vid].items():
            if slot not in plan.available[vid]:
                problems.append(f'{vid}: charged while not plugged in (slot {slot})')
            if energy > min(vehicle['maxKw'], site['chargerKw']) * SLOT_HOURS + EPS:
                problems.append(f'{vid}: exceeds vehicle/charger rate in slot {slot}')
    # ...site power and charger-count checks per half-hour
    return problems`,
        },
      },
      {
        t: "notes",
        id: "engineering",
        h: "Engineering notes",
        body: [
          "The demo's evidence ledger documents 475 automated tests from September 2026: 392 for the Python back end and 83 for the front end, run in CI on every pull request. If a network dependency failed on stage, a known-good replay scenario kept the demo working.",
        ],
      },
      {
        t: "status",
        id: "status",
        h: "Status",
        body: "Complete, as a hackathon prototype. A real pilot would need live data feeds, a partner charging site, metering and an independent emissions check. The public repository republishes the four-person team's work; the prototype's interface is titled Renewable Energy Planner.",
        links: [["Source on GitHub", "https://github.com/MarcoLadeira/SaveThePlanet"]],
      },
      {
        t: "lessons",
        id: "lessons",
        h: "What I learned",
        items: [
          "As a lead, the most useful thing I made was the shared product flow: it let four people build towards the same demo.",
          "With little time, we agreed one order for decisions: a working end-to-end demo first, then what the judges would see, then reliability, then polish.",
        ],
      },
    ],
  },
];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const archive = [
  {
    name: "NASA Space Explorer",
    year: "2025",
    kind: "Full-stack web",
    text: "React, TypeScript and an Express API over five NASA open APIs, with caching and route tests. The hosted demo has been retired; the source remains.",
    links: [["Source", "https://github.com/MarcoLadeira/NasaAPI"]],
  },
  {
    name: "ORO patient app",
    year: "2025",
    kind: "Final-year team project",
    text: "I led front-end development of the patient app for a smart pill dispenser, part of a team that also built the dispenser, a pharmacist app and the server. We showed it at the DkIT Computing Expo 2025.",
    links: [["Team repository", "https://github.com/Mayv-dev/PharmaCube"]],
  },
  {
    name: "Achievr",
    year: "2025",
    kind: "Native iOS",
    text: "A goal-tracking iPhone app built in Swift and UIKit, with GRDB and SQLite for local storage.",
    links: [["Source", "https://github.com/MarcoLadeira/iosMobileApp"]],
  },
];
