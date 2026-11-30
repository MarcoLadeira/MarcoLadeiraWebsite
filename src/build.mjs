// Static site build. No dependencies: `node src/build.mjs`.
// Renders every page from src/data into the repository root, which GitHub Pages serves.

import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site, absUrl } from "./data/site.mjs";
import { projects } from "./data/projects.mjs";
import { essays, notes } from "./data/writing.mjs";
import { home } from "./pages/home.mjs";
import { workIndex, caseStudy, fenergoPage } from "./pages/work.mjs";
import { experience, about, contact } from "./pages/profile.mjs";
import { writingIndex, article } from "./pages/writing.mjs";
import { lab } from "./pages/lab.mjs";
import { redirect, notFound } from "./pages/misc.mjs";
import { rfc822 } from "./lib/dates.mjs";
import { escape } from "./lib/html.mjs";
import { typeset } from "./lib/typography.mjs";
import { cvHtml, ogHtml } from "./pages/cv.mjs";
import { srcFor } from "./components/media.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const written = [];

function out(path, content) {
  const file = join(ROOT, path.endsWith("/") || path === "" ? join(path, "index.html") : path);
  if (file.endsWith(".html")) content = typeset(content);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content.endsWith("\n") ? content : content + "\n");
  written.push(path);
}

const pages = [];
const page = (path, render, { priority = 0.6, index = true } = {}) => {
  out(path, render());
  if (index) pages.push({ path, priority });
};

page("", home, { priority: 1 });
page("work/", workIndex, { priority: 0.9 });
page("work/fenergo/", fenergoPage, { priority: 0.8 });
projects.forEach((p, i) => page(`work/${p.slug}/`, () => caseStudy(p, i), { priority: 0.8 }));
page("experience/", experience, { priority: 0.9 });
page("about/", about, { priority: 0.7 });
page("contact/", contact, { priority: 0.7 });
page("lab/", lab, { priority: 0.5 });
page("writing/", writingIndex, { priority: 0.6 });
essays.forEach((e) => page(e.path, () => article(e, "Essay"), { priority: 0.5 }));
// The notes index now lives on the Writing page; the old address forwards there.
out("updates/", redirect("updates/", "writing/#notes", "Notes, on the Writing page"));
notes.forEach((e) => page(e.path, () => article(e, "Note"), { priority: 0.4 }));

// Preserved legacy URLs.
out("now/", redirect("now/", "about/", "About"));
out("updates/portfolio-redesign-march-2026/", redirect("updates/portfolio-redesign-march-2026/", "writing/", "Writing"));
// Retired 29 Nov 2026: the note described an exam-prep course as a certification. The URL keeps working.
out("updates/aws-ml-specialty-and-current-ai-focus/", redirect("updates/aws-ml-specialty-and-current-ai-focus/", "writing/", "Writing"));
out("404.html", notFound());

// Sitemap, robots, feed, manifest.
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${absUrl(p.path)}</loc><lastmod>${site.updated}</lastmod><priority>${p.priority.toFixed(1)}</priority></url>`).join("\n")}
</urlset>`
);
out("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${absUrl("sitemap.xml")}\n`);
const feedItems = [...essays, ...notes].sort((a, b) => (a.date < b.date ? 1 : -1));
out(
  "feed.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escape(site.name)} — Writing</title>
  <link>${absUrl("writing/")}</link>
  <description>Essays and notes on software engineering and AI systems.</description>
  <language>en-ie</language>
  <atom:link href="${absUrl("feed.xml")}" rel="self" type="application/rss+xml"/>
${feedItems
  .map(
    (e) => `  <item>
    <title>${escape(e.title)}</title>
    <link>${absUrl(e.path)}</link>
    <guid>${absUrl(e.path)}</guid>
    <pubDate>${rfc822(e.date)}</pubDate>
    <description>${escape(e.summary)}</description>
  </item>`
  )
  .join("\n")}
</channel>
</rss>`
);
out(
  "manifest.json",
  JSON.stringify(
    {
      name: site.name,
      short_name: "Marco Ladeira",
      start_url: site.base,
      scope: site.base,
      display: "browser",
      background_color: "#0e0d0b",
      theme_color: "#0e0d0b",
      icons: [
        { src: `${site.base}icon-192.png`, sizes: "192x192", type: "image/png" },
        { src: `${site.base}icon-512.png`, sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2
  )
);


// Sources for rendered assets (CV PDF, social images). Printed by scripts/render-assets.py.
const GEN = ".generated/";
out(`${GEN}cv.html`, cvHtml());
out(`${GEN}og-default.html`, ogHtml({ kicker: "Dublin, Ireland", title: "Software engineer and product builder", sub: "Associate Software Engineer at Fenergo, Dublin. Building enterprise software, AI systems and products of my own.", portrait: srcFor("marco/portrait-tall", 368) }));
out(`${GEN}og-fenergo.html`, ogHtml({ kicker: "Experience", title: "Engineering at Fenergo", sub: "Graduate to Associate Software Engineer, three engineering teams, an AI application to beta." }));
projects.forEach((p) => out(`${GEN}og-${p.slug}.html`, ogHtml({ kicker: p.kind === "Independent product" ? "Independent product" : "Product Owner and Team Lead", title: p.name, sub: p.category + " · " + p.status, image: srcFor(p.stage.main, 1200), note: p.slug === "vesta" ? "Screen rendered with sample data" : "" })));

// Remove files a previous build generated that this build no longer produces
// (e.g. a renamed case study), so stale pages can't stay published.
const MANIFEST = join(ROOT, "src/.build-manifest.json");
const previous = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : [];
const now = written.filter((p) => !p.startsWith(GEN)).map((p) => (p.endsWith("/") || p === "" ? `${p}index.html` : p));
for (const old of previous) if (!now.includes(old)) rmSync(join(ROOT, old), { force: true }) || console.log(`Removed stale ${old}`);
writeFileSync(MANIFEST, JSON.stringify(now.sort(), null, 1) + "\n");

console.log(`Built ${written.length} files.`);
