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
  // Outcomes Marco has confirmed (phase 3 brief, 29 Nov 2026) and that are public on his profile.
  outcomes: [
    { figure: "Three", label: "engineering teams in my first year, from platform services to full-stack product work" },
    { figure: "Beta", label: "an enterprise AI application, built by three engineers" },
    { figure: "Associate", label: "promoted from Graduate in September 2026, a year after joining" },
    { figure: "Exceeding", label: "my performance review rating" },
  ],
  titles: [
    { title: "Graduate Software Engineer", period: "Sep 2025 – Sep 2026", start: "2025-09" },
    { title: "Associate Software Engineer", period: "Sep 2026 – present", start: "2026-09", current: true },
  ],
  // Engineering teams Marco has worked in, in order. `status` is the truth today.
  teams: [
    {
      id: "platform",
      name: "Platform engineering",
      when: "Sep 2025 – Jan 2026",
      status: "past",
      short: "Event-driven C# and .NET services for the core client lifecycle platform.",
      summary:
        "Joined as a graduate on back-end services for the core client lifecycle platform: event-driven C#/.NET, where state is rebuilt from the events that happened.",
      skills: ["C#/.NET", "CQRS and event sourcing", "Optimistic concurrency", "Idempotent processing", "EventStoreDB", "DynamoDB"],
    },
    {
      id: "ai",
      name: "AI initiative",
      when: "Jan 2026, for a few months",
      status: "complete",
      short: "A temporary, CTO-led initiative: three engineers, an enterprise AI application delivered to beta.",
      summary:
        "One of three engineers on a temporary, CTO-led initiative. We built an enterprise AI application and delivered it to beta, then the assignment ended.",
      skills: ["C#/.NET", "TypeScript/React", "LLM integration", "Requirements through release testing"],
    },
    {
      id: "current",
      name: "Current team",
      when: "2026 – present",
      status: "current",
      short: "A different team and product area, working across the stack.",
      summary:
        "A different engineering team and product area, working across the stack: building features, reviewing pull requests, integrating APIs and fixing production issues.",
      skills: ["C#/.NET", "TypeScript/React", "AWS", "Docker"],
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
  {
    org: "Ó Fiaich Institute of Further Education",
    title: "Fine Art and Graphic Design (QQI)",
    detail: "",
    period: "2020 – 2021",
    notes: "",
  },
];

// Courses and certificates of completion. These are training, not professional certifications.
export const training = [
  { title: "Career Essentials in Generative AI", issuer: "Microsoft and LinkedIn", date: "Jul 2026" },
  { title: "Microsoft Azure AI Essentials Professional Certificate", issuer: "Microsoft and LinkedIn", date: "Jun 2026" },
  { title: "Exam-prep course: AWS Machine Learning – Specialty (MLS-C01)", issuer: "Amazon Web Services · not a certification", date: "Jan 2026", cv: false },
  { title: "React Essential Training", issuer: "LinkedIn Learning", date: "Oct 2025" },
];

export const languages = [
  ["English", "Native"],
  ["Portuguese", "Native"],
  ["Spanish", "Limited working proficiency"],
];
