// Essays and shorter notes. Bodies live in src/content/<slug>.html (the author's own words).
// URLs are preserved from earlier versions of the site: /writing/<slug>/ and /updates/<slug>/.
// Notes are dated checkpoints: they describe the moment they were written, not today.

export const essays = [
  {
    slug: "hybrid-workflow-cli-mcp-agents",
    path: "writing/hybrid-workflow-cli-mcp-agents/",
    title: "The best AI workflow is hybrid",
    summary: "Not CLI versus MCP versus agents. It's about knowing what each is good at and combining them on purpose.",
    date: "2026-03-18",
    minutes: 3,
  },
  {
    slug: "software-engineering-in-the-age-of-ai",
    path: "writing/software-engineering-in-the-age-of-ai/",
    title: "Software engineering is moving toward systems judgment",
    summary: "AI isn't removing the need for engineers. It's shifting the work toward intent, interfaces and reliable boundaries.",
    date: "2025-12-24",
    minutes: 3,
  },
];

export const notes = [
  {
    slug: "aws-ml-specialty-and-current-ai-focus",
    path: "updates/aws-ml-specialty-and-current-ai-focus/",
    title: "AWS ML exam prep, and where my AI focus is heading",
    summary: "What preparing for the AWS Machine Learning Specialty sharpened: model integration, evaluation and the trade-offs of production ML.",
    date: "2026-03-14",
    minutes: 1,
    correction: "Corrected 29 November 2026. An earlier version of this note described a certification. It was an exam-preparation course, completed in January 2026, and the text now says so.",
  },
  {
    slug: "fenergo-ai-initiative",
    path: "updates/fenergo-ai-initiative/",
    title: "Joining an AI initiative at Fenergo",
    summary: "Moving from platform work to a small team bringing practical AI into enterprise financial software.",
    date: "2026-01-12",
    minutes: 1,
    context: "This note was written in January 2026, as the work began, and lightly edited on 29 November 2026 to remove internal detail. The initiative has since finished: the team delivered an enterprise AI application to beta, and I've moved to another team.",
  },
  {
    slug: "first-months-at-fenergo",
    path: "updates/first-months-at-fenergo/",
    title: "First months at Fenergo",
    summary: "A fast education in event-driven back ends: CQRS, optimistic concurrency, idempotency, EventStoreDB and DynamoDB.",
    date: "2025-10-31",
    minutes: 1,
  },
];
