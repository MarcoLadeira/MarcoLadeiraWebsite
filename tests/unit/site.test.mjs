// Static checks over the built site: links, metadata, accessibility basics and factual guards.
// Run after `npm run build`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../../src/data/site.mjs";
import { fenergo, training } from "../../src/data/experience.mjs";
import { projects } from "../../src/data/projects.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SKIP = new Set(["node_modules", ".git", "src", "tests", "docs", ".generated", "scripts", "test-results", "playwright-report"]);

function htmlFiles(dir = ROOT) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (SKIP.has(f)) return [];
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return f.endsWith(".html") ? [p] : [];
  });
}
const pages = htmlFiles().map((file) => ({ file, rel: file.slice(ROOT.length + 1).split(sep).join("/"), html: readFileSync(file, "utf8") }));
const isRedirect = (p) => p.html.includes('http-equiv="refresh"');
const content = pages.filter((p) => !isRedirect(p));
const page = (rel) => content.find((p) => p.rel === rel);
/** Visible-ish text: tags, scripts and styles stripped, entities for apostrophes normalised. */
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#39;|&rsquo;|[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const generated = (f) => readFileSync(join(ROOT, ".generated", f), "utf8");
const read = (f) => readFileSync(join(ROOT, f), "utf8");
const cvHtml = () => generated("cv.html");
const PRIVATE = join(ROOT, "tests", "private", "guards.json");
const privateGuards = existsSync(PRIVATE) ? JSON.parse(readFileSync(PRIVATE, "utf8")) : [];
if (!privateGuards.length) console.log("# note: tests/private/guards.json not found; private-phrase guards skipped");
// Everything a visitor, a crawler or a recruiter could read: pages, metadata, feed, CV source, social cards.
const everything = () =>
  [
    ...pages.map((p) => p.html),
    readFileSync(join(ROOT, "feed.xml"), "utf8"),
    readFileSync(join(ROOT, "sitemap.xml"), "utf8"),
    readFileSync(join(ROOT, "manifest.json"), "utf8"),
    ...readdirSync(join(ROOT, ".generated")).map(generated),
  ].join("\n");

test("the site has the expected pages", () => {
  for (const p of [
    "index.html", "work/index.html", "work/fenergo/index.html", "work/vesta/index.html", "work/oddlings/index.html",
    "work/savetheplanet/index.html", "experience/index.html", "about/index.html", "contact/index.html", "lab/index.html",
    "writing/index.html", "404.html",
  ]) {
    assert.ok(existsSync(join(ROOT, p)), p);
  }
});

test("legacy URLs still exist (as pages or redirects)", () => {
  for (const p of [
    "now/index.html", "updates/index.html", "updates/portfolio-redesign-march-2026/index.html", "updates/fenergo-ai-initiative/index.html",
    "updates/first-months-at-fenergo/index.html", "updates/aws-ml-specialty-and-current-ai-focus/index.html",
    "writing/hybrid-workflow-cli-mcp-agents/index.html", "writing/software-engineering-in-the-age-of-ai/index.html",
    "assets/cv.pdf",
  ]) {
    assert.ok(existsSync(join(ROOT, p)), p);
  }
});

test("every internal link and asset resolves to a file", () => {
  const missing = [];
  for (const p of pages) {
    for (const [, url] of p.html.matchAll(/(?:href|src|poster)="([^"#?]+)[^"]*"/g)) {
      if (!url.startsWith(site.base)) continue;
      let path = join(ROOT, url.slice(site.base.length));
      if (url.endsWith("/")) path = join(path, "index.html");
      if (!existsSync(path)) missing.push(`${p.rel} → ${url}`);
    }
    for (const [, set] of p.html.matchAll(/srcset="([^"]+)"/g)) {
      for (const part of set.split(",")) {
        const url = part.trim().split(" ")[0];
        if (!existsSync(join(ROOT, url.slice(site.base.length)))) missing.push(`${p.rel} → ${url}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test("in-page anchors point at real ids, and ids are unique", () => {
  const bad = [];
  for (const p of content) {
    const ids = [...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dupes.length) bad.push(`${p.rel} duplicate ids: ${dupes.join(", ")}`);
    for (const [, id] of p.html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(id)) bad.push(`${p.rel}#${id}`);
  }
  assert.deepEqual(bad, []);
});

test("every page has a title, description, canonical under the base path, social image and exactly one h1", () => {
  for (const p of content) {
    assert.match(p.html, /<title>[^<]{5,}<\/title>/, p.rel);
    assert.match(p.html, /<meta name="description" content="[^"]{40,}"/, p.rel);
    const canon = p.html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (p.html.includes('content="noindex"')) assert.equal(canon, undefined, `${p.rel} noindex page has no canonical`);
    else assert.ok(canon?.startsWith(site.origin + site.base), `${p.rel} canonical ${canon}`);
    const og = p.html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(og && existsSync(join(ROOT, og.slice((site.origin + site.base).length))), `${p.rel} og:image ${og}`);
    assert.equal((p.html.match(/<h1[\s>]/g) || []).length, 1, `${p.rel} h1 count`);
    assert.match(p.html, /<html lang="en-IE"/, p.rel);
    assert.match(p.html, /<meta name="color-scheme" content="light">/, p.rel);
  }
});

test("titles are unique and every page carries a CSP", () => {
  const titles = content.map((p) => p.html.match(/<title>([^<]+)/)[1]);
  const csp = content.filter((p) => !p.html.includes('http-equiv="Content-Security-Policy"'));
  assert.deepEqual(csp.map((p) => p.rel), [], "every page carries a CSP");
  assert.equal(new Set(titles).size, titles.length);
});

test("structured data parses and describes the current role", () => {
  for (const p of content) {
    for (const [, json] of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const data = JSON.parse(json);
      if (data["@type"] === "Person") {
        assert.equal(data.jobTitle, "Associate Software Engineer", p.rel);
        assert.equal(data.worksFor.name, "Fenergo", p.rel);
        assert.equal(data.hasCredential, undefined, `${p.rel} claims no credentials`);
      }
    }
  }
});

test("images have alt text and intrinsic size; video is muted, has controls and never autoplays by attribute", () => {
  for (const p of content) {
    // Decorative images (alt="") are only allowed inside an aria-hidden wrapper, next to text that names the link.
    const decorative = [...p.html.matchAll(/aria-hidden="true">\s*<img\b[^>]*>/g)].map((m) => m[0].slice(m[0].indexOf("<img")));
    for (const [tag] of p.html.matchAll(/<img\b[^>]*>/g)) {
      if (!decorative.includes(tag)) assert.match(tag, /\salt="[^"]{8,}"/, `${p.rel}: ${tag.slice(0, 80)}`);
      else assert.match(tag, /\salt=""/, p.rel);
      assert.match(tag, /\swidth="\d+"/, p.rel);
      assert.match(tag, /\sheight="\d+"/, p.rel);
    }
    for (const [tag] of p.html.matchAll(/<video\b[^>]*>/g)) {
      assert.match(tag, /\smuted\b/, p.rel);
      assert.match(tag, /\scontrols\b/, p.rel);
      assert.match(tag, /\saria-label="/, p.rel);
      assert.doesNotMatch(tag, /\sautoplay\b/, p.rel);
    }
  }
});

test("headings never skip a level", () => {
  for (const p of content) {
    const levels = [...p.html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    levels.forEach((l, i) => i && assert.ok(l <= levels[i - 1] + 1, `${p.rel}: h${levels[i - 1]} → h${l}`));
  }
});

test("the wordmark is the full name in capitals; there is no monogram", () => {
  for (const p of content) {
    assert.match(p.html, /class="wordmark"[^>]*>MARCO LADEIRA</, `${p.rel} masthead wordmark`);
    assert.doesNotMatch(p.html, /brand__mark|class="icon-mark"/, `${p.rel} monogram`);
  }
  assert.match(page("index.html").html, /<h1 class="hero__name"[^>]*>.*Marco.*Ladeira/s);
});

test("primary navigation is Work, Experience, About, Contact, with the CV as its own action", () => {
  const html = page("index.html").html;
  const nav = html.match(/<ul class="menu__list">([\s\S]*?)<\/ul>/)[1];
  assert.deepEqual([...nav.matchAll(/>([A-Za-z]+)<\/a>/g)].map((m) => m[1]), ["Work", "Experience", "About", "Contact"]);
  assert.match(html, /class="menu__cv" href="\/MarcoLadeiraWebsite\/assets\/marco-ladeira-cv\.pdf" download/);
});

/* ---------------------------------------------------------------- Factual regressions */

test("employment data: one employer, titles and teams kept separate, the AI initiative is finished", () => {
  assert.deepEqual(fenergo.titles.map((t) => t.title), ["Graduate Software Engineer", "Associate Software Engineer"]);
  assert.equal(fenergo.titles.find((t) => t.current).start, "2026-09", "promoted in September 2026");
  assert.equal(fenergo.teams.length, 3, "three engineering teams");
  const current = fenergo.teams.filter((t) => t.status === "current");
  assert.equal(current.length, 1);
  assert.notEqual(current[0].id, "ai", "the AI initiative is not the current team");
  assert.equal(fenergo.teams.find((t) => t.id === "ai").status, "complete");
  assert.doesNotMatch(current[0].summary, /three|AI initiative|beta/i, "current team is not described as the AI team");
});

test("the completed three-person AI initiative is never described as current", () => {
  const all = text(everything());
  const present = [
    /\b(I am|I'm|am|is|are|currently|now|today)\b[^.]{0,60}\b(one of (a )?three|three-person|three engineers)/i,
    /\b(one of (a )?three|three-person)[^.]{0,40}\b(building|builds|working on|work on)\b/i,
    /help build enterprise AI for financial-services compliance/i,
    /building enterprise AI for financial-services compliance/i,
  ];
  for (const re of present) assert.doesNotMatch(all, re);
  // Wherever the three engineers are mentioned, the sentence is in the past tense or marked complete.
  for (const m of all.matchAll(/[^.]*\b(one of three|three-person team|three engineers)\b[^.]*\./gi)) {
    assert.match(m[0], /\b(was|were|built|delivered|took|completed|temporary|spent|joined)\b/i, m[0]);
  }
});

test("no AWS certification is claimed anywhere — only the exam-prep course, and not on the CV", () => {
  const all = everything();
  assert.doesNotMatch(all, /AWS Certified/i);
  assert.doesNotMatch(text(all).replace(/not a certification/gi, ""), /AWS[^.]{0,60}\bcertif(ied|ication)\b/i);
  const aws = training.find((t) => /AWS/.test(t.title));
  assert.match(aws.title, /^Exam preparation:/);
  assert.match(aws.issuer, /^Course\b/);
  assert.equal(aws.cv, false, "the exam-prep course is left off the CV");
  assert.doesNotMatch(cvHtml(), /AWS Machine Learning/);
  // The retired note now redirects, and is in neither the feed nor the sitemap.
  assert.ok(isRedirect(pages.find((p) => p.rel === "updates/aws-ml-specialty-and-current-ai-focus/index.html")));
  assert.doesNotMatch(read("feed.xml") + read("sitemap.xml"), /aws-ml-specialty/);
});

test("factual guards: no outdated, overstated or private details are published", () => {
  const all = everything();
  const t = text(all);
  // Personal and employer-internal phrases are checked from a local, untracked list (tests/private/guards.json),
  // so the guard itself never publishes what it guards. See docs/HANDOFF.md.
  for (const g of privateGuards) assert.doesNotMatch(g.text ? t : all, new RegExp(g.pattern, g.flags || "i"), g.why);
  assert.doesNotMatch(all, /nasaapi-production\.up\.railway\.app/, "dead demo link");
  assert.doesNotMatch(t, /actively (looking|seeking)|open to (new )?roles/i, "job-search signal");
  assert.doesNotMatch(t, /first AI initiative|1st AI initiative/i, "unsupported 'first'");
  assert.doesNotMatch(t, /sole developer of the (ORO )?patient/i, "ORO role was front-end lead");
  assert.doesNotMatch(t, /reply within|usually reply|respond within/i, "response-time promise");
  assert.doesNotMatch(t, /Software that shows its working/i, "retired tagline");
  assert.doesNotMatch(t, /reported (directly )?to the CTO/i, "reporting line not confirmed");
  assert.doesNotMatch(t, /cheapest model that can do it|stopped instantly|instant cancellation/i, "absolute product claims");
  const emails = new Set([...all.matchAll(/mailto:([^"?<\s]+)/g)].map((m) => m[1]));
  assert.deepEqual([...emails], [site.email], "one consistent email address");
});

test("project statuses are explicit and honest", () => {
  const status = Object.fromEntries(projects.map((p) => [p.slug, p.statusLong]));
  assert.match(status.vesta, /private alpha/i);
  assert.match(status.vesta, /not publicly released/i);
  assert.match(status.oddlings, /not yet released/i);
  assert.match(status.savetheplanet, /hackathon prototype/i);
  assert.match(status.nasa, /demo retired/i);
  const stp = text(page("work/savetheplanet/index.html").html);
  assert.match(stp, /Product Owner and Team Lead/);
  assert.doesNotMatch(stp, /\b(won|winner|winning|first place|award-winning)\b/i, "no victory implied");
  assert.doesNotMatch(stp, /Microsoft (employee|partner|endorse|invest)/i, "no Microsoft relationship implied");
});

// Phase 3 asked for a homepage a recruiter can read without leaving it (Fenergo outcomes, three showcases),
// so the cap moved from 560 to 650 words. It still guards against padding.
test("homepage copy stays lean (no more than 650 words in <main>)", () => {
  const html = page("index.html").html;
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const words = text(main).split(" ").filter(Boolean).length;
  assert.ok(words <= 650, `homepage has ${words} words`);
});

test("sitemap lists only real, indexable pages under the base path", () => {
  const xml = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 15);
  for (const l of locs) {
    assert.ok(l.startsWith(site.origin + site.base), l);
    const rel = l.slice((site.origin + site.base).length);
    const file = join(ROOT, rel, rel.endsWith(".html") ? "" : "index.html");
    assert.ok(existsSync(file), l);
    assert.doesNotMatch(readFileSync(file, "utf8"), /noindex/, `${l} is indexable`);
  }
});

test("the CV exists at both the new and the legacy URL, identical", () => {
  const a = readFileSync(join(ROOT, "assets/marco-ladeira-cv.pdf"));
  const b = readFileSync(join(ROOT, "assets/cv.pdf"));
  assert.equal(a.subarray(0, 4).toString(), "%PDF");
  assert.ok(a.equals(b), "legacy CV URL serves the same file");
});

test("GitHub Pages leaves internal folders off the public site", () => {
  const cfg = read("_config.yml");
  for (const dir of ["docs/", "src/", "tests/", "scripts/", "README.md"]) assert.match(cfg, new RegExp(`^\\s*- ${dir.replace(".", "\\.")}\\s*$`, "m"), dir);
  assert.ok(!existsSync(join(ROOT, ".nojekyll")), ".nojekyll would switch the exclusions off");
  // Jekyll only rewrites files that start with front matter; none of the built files may.
  for (const p of pages) assert.ok(!p.html.startsWith("---"), p.rel);
});
