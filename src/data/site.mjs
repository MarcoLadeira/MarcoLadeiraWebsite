// Single source of truth for identity, links and navigation.
// Every page, the CV, structured data and social previews read from here.

export const site = {
  origin: "https://marcoladeira.github.io",
  base: "/MarcoLadeiraWebsite/",
  lang: "en-IE",
  locale: "en_IE",
  name: "Marco Ladeira",
  wordmark: "MARCO LADEIRA",
  role: "Associate Software Engineer",
  employer: "Fenergo",
  employerUrl: "https://www.fenergo.com/",
  location: "Dublin, Ireland",
  email: "marcoladeirawork@gmail.com",
  linkedin: "https://www.linkedin.com/in/marco-ladeira/",
  github: "https://github.com/MarcoLadeira",
  cv: "assets/marco-ladeira-cv.pdf",
  // One line used for meta descriptions, the CV summary and social cards.
  summary:
    "Associate Software Engineer at Fenergo in Dublin, with experience across enterprise software, full-stack development and AI systems.",
  description:
    "Marco Ladeira is an Associate Software Engineer at Fenergo in Dublin. Since joining as a graduate in 2025 he has worked across three engineering teams, and he designs and builds products of his own.",
  updated: "2026-11-29",
  updatedLabel: "November 2026",
};

// Primary navigation. The CV is a separate action in the masthead.
export const nav = [
  { href: "work/", label: "Work" },
  { href: "experience/", label: "Experience" },
  { href: "about/", label: "About" },
  { href: "contact/", label: "Contact" },
];

// Secondary destinations, linked from the footer and in context.
export const secondary = [
  { href: "writing/", label: "Writing" },
  { href: "lab/", label: "Lab" },
];

/** Absolute-from-root URL inside the site (respects the GitHub Pages base path). */
export const url = (path = "") => site.base + path.replace(/^\//, "");
/** Fully-qualified URL for canonical/OG tags. */
export const absUrl = (path = "") => site.origin + url(path);
