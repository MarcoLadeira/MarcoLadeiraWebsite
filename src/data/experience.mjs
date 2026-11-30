// Career, education and training. Dates are only as precise as the verified source allows.
// See docs/CONTENT-FACT-CHECK.md for where each line comes from.
// Deliberately absent: user counts, internal systems or team names, clients, metrics.
//
// Employment titles, promotion history and team assignments are separate on purpose:
// the title changed once (Sep 2026); the team changed twice; neither caused the other.

export const fenergo = {
  org: "Fenergo",
  url: "https://www.fenergo.com/",
  place: "Dublin, Ireland",
  start: "2025-09",
  about:
    "Fenergo makes client lifecycle management software that banks and other financial institutions use for onboarding, KYC and anti-money-laundering work.",
  titles: [
    { title: "Graduate Software Engineer", period: "Sep 2025 – Sep 2026", start: "2025-09" },
    { title: "Associate Software Engineer", period: "Sep 2026 – present", start: "2026-09", current: true },
  ],
  // Engineering teams Marco has worked in, in order. `status` is the truth today.
  teams: [
    {
      id: "platform",
      name: "Domain engineering",
      when: "Sep 2025 – Jan 2026",
      status: "past",
      short: "Core platform domains, plus an MCP server project demoed to the CTO.",
      summary:
        "Joined as a graduate on a team that owns several of the platform's core domains: event-driven C#/.NET. Alongside it, built MCP back-end server and tools for Fenergo on a project led by a VP of Engineering, demoed to the CTO.",
      skills: ["C#/.NET", "CQRS and event sourcing", "EventStoreDB", "DynamoDB", "MCP servers and tools"],
    },
    {
      id: "ai",
      name: "AI initiative, under the CTO",
      when: "From Jan 2026, for several months",
      status: "complete",
      short: "Three engineers under the CTO, with live demos to the C-suite every week.",
      summary:
        "One of three engineers in a specialised team reporting to the CTO. I demoed the application live to the CTO and the C-suite every week, and we built it with Claude and other AI coding tools before the company had adopted them, to test whether they were ready. The application reached beta and the CTO presented it at Fenergo's client council.",
      skills: ["C#/.NET", "TypeScript/React", "LLM integration", "MCP", "Claude and AI coding tools"],
    },
    {
      id: "current",
      name: "Current team",
      when: "2026 – present",
      status: "current",
      short: "Product engineering, and now the AI-PDLC initiative.",
      summary:
        "A product engineering team, working across the stack: features, pull request reviews, API integrations and production fixes. Promoted to Associate here, and now part of the AI product development lifecycle (AI-PDLC) initiative, bringing AI tools into how Fenergo builds software.",
      skills: ["C#/.NET", "TypeScript/React", "AWS", "Docker", "AI coding tools"],
    },
  ],
};

export const otherRoles = [
  {
    org: "MaLi IT",
    title: "Freelance Software Developer",
    period: "2024 – 2025",
    place: "Ireland · remote",
    summary: "Front-end and Java back-end work for an early-stage technology-services start-up, alongside final-year study.",
  },
];

export const leadership = [
  {
    title: "Hack the Climate 2026",
    role: "Product Owner and Team Lead",
    period: "Sep 2026",
    detail: "Led a four-person team through a climate-tech hackathon held at Microsoft's Dublin campus, from problem definition to the final pitch.",
    link: "work/savetheplanet/",
  },
];

export const education = [
  {
    org: "Dundalk Institute of Technology",
    title: "BSc (Hons) in Software Development",
    detail: "Level 8 honours degree",
    grade: "Second Class Honours, Grade 2",
    period: "2024 – 2025",
    notes: "Led front-end development of the ORO patient app for a smart pill dispenser, shown at the DkIT Computing Expo 2025.",
  },
  {
    org: "Dundalk Institute of Technology",
    title: "BSc in Computing",
    detail: "Level 7 degree",
    period: "2021 – 2024",
    notes: "Web, mobile, data structures, networks and cloud computing.",
  },
];

// Courses and certificates of completion. These are training, not professional certifications.
export const training = [
  { title: "Career Essentials in Generative AI", issuer: "Microsoft and LinkedIn", date: "Jul 2026" },
  { title: "Microsoft Azure AI Essentials Professional Certificate", issuer: "Microsoft and LinkedIn", date: "Jun 2026" },
  { title: "Exam preparation: AWS Machine Learning – Specialty (MLS-C01)", issuer: "Course · Amazon Web Services", date: "Jan 2026", cv: false },
  { title: "React Essential Training", issuer: "LinkedIn Learning", date: "Oct 2025" },
];

export const languages = [
  ["English", "Native"],
  ["Portuguese", "Native"],
  ["Chinese", "Limited working proficiency"],
];
