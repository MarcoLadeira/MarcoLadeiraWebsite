import { html, raw } from "../lib/html.mjs";
import { layout } from "../lib/layout.mjs";
import { site, url, absUrl } from "../data/site.mjs";
import { essays, notes } from "../data/writing.mjs";
import { formatDate } from "../lib/dates.mjs";
import { icon } from "../components/icons.mjs";
import { readFileSync } from "node:fs";

/** Keep the arrow on the same line as the last word. */
const lastWordWithArrow = (title) => {
  const i = title.lastIndexOf(" ");
  return html`${title.slice(0, i + 1)}<span class="nowrap">${title.slice(i + 1)}&nbsp;${raw(icon("arrow-right"))}</span>`;
};

const content = (slug) => readFileSync(new URL(`../content/${slug}.html`, import.meta.url), "utf8");

const list = (items, headingLevel = 3) => html`<ul class="posts">
  ${items.map(
    (e) => html`<li class="post" data-reveal>
    <time class="post__date" datetime="${e.date}">${formatDate(e.date)}</time>
    ${raw(`<h${headingLevel} class="post__title">`)}<a href="${url(e.path)}">${e.title}</a>${raw(`</h${headingLevel}>`)}
    <p class="post__summary">${e.summary}</p>
  </li>`
  )}
</ul>`;

export function writingIndex() {
  const body = html`
<section class="page-head">
  <div class="wrap">
    <h1 class="page-head__title">Writing</h1>
    <p class="page-head__lede">A few essays on how AI is changing software engineering, and dated notes from work. The deeper technical writing is in the <a href="${url("work/")}">case studies</a>.</p>
  </div>
</section>
<section class="section section--first" aria-labelledby="essays">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="essays">Essays</h2></header>
    <div class="section__main">${list(essays)}</div>
  </div>
</section>
<section class="section section--tight" aria-labelledby="notes">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="notes">Notes</h2><p class="section__text">Short checkpoints, kept as they were written. Each describes its date, not today.</p></header>
    <div class="section__main">${list(notes)}</div>
  </div>
</section>
<section class="section section--tight" aria-labelledby="lab-title">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="lab-title">Lab</h2></header>
    <div class="section__main"><p class="section__text section__text--main"><a href="${url("lab/")}">Capacity Lab</a> is an interactive back-of-the-envelope sizing tool: traffic in, tiers out, and switches to break the cache, lose a node or fail over the database.</p></div>
  </div>
</section>`;
  return layout({
    path: "writing/",
    section: "writing/",
    title: "Writing",
    description: "Essays and notes by Marco Ladeira on AI-assisted software engineering, systems judgment and engineering at Fenergo.",
    body,
  });
}

export function updatesIndex() {
  const body = html`
<section class="page-head"><div class="wrap">
  <p class="crumb"><a href="${url("writing/")}">Writing</a> <span aria-hidden="true">/</span> Notes</p>
  <h1 class="page-head__title">Notes</h1>
  <p class="page-head__lede">Short checkpoints from work, kept as they were written. Essays are on the <a href="${url("writing/")}">writing page</a>.</p>
</div></section>
<section class="section section--first"><div class="wrap section__grid"><div class="section__main section__main--flush">${list(notes, 2)}</div></div></section>`;
  return layout({ path: "updates/", section: "writing/", title: "Notes", description: "Short, dated notes from Marco Ladeira's work at Fenergo and on AI systems.", body });
}

export function article(e, kind) {
  const all = kind === "Essay" ? essays : notes;
  const i = all.indexOf(e);
  const other = all[(i + 1) % all.length];
  const body = html`
<article class="article">
  <header class="page-head page-head--article">
    <div class="wrap wrap--narrow">
      <p class="crumb"><a href="${url("writing/")}">Writing</a> <span aria-hidden="true">/</span> ${kind}</p>
      <h1 class="article__title">${e.title}</h1>
      <p class="article__summary">${e.summary}</p>
      <p class="article__meta"><time datetime="${e.date}">${formatDate(e.date)}</time> · ${e.minutes} min read</p>
    </div>
  </header>
  <div class="wrap wrap--narrow">
    ${e.context ? html`<aside class="notice" aria-label="Context"><p>${e.context}</p></aside>` : ""}
    ${e.correction ? html`<aside class="notice" aria-label="Correction"><p>${e.correction}</p></aside>` : ""}
    <div class="prose article__body">${raw(content(e.slug))}</div>
  </div>
  <nav class="next" aria-label="More writing">
    <div class="wrap wrap--narrow">
      <a class="next__link" href="${url(other.path)}"><span class="next__label">Next ${kind.toLowerCase()}</span><span class="next__name next__name--small">${lastWordWithArrow(other.title)}</span></a>
    </div>
  </nav>
</article>`;
  return layout({
    path: e.path,
    section: "writing/",
    title: e.title,
    description: e.summary,
    body,
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": kind === "Essay" ? "BlogPosting" : "Article",
        headline: e.title,
        description: e.summary,
        datePublished: e.date,
        ...(e.correction ? { dateModified: "2026-11-29" } : {}),
        author: { "@type": "Person", name: site.name, url: absUrl("") },
        mainEntityOfPage: absUrl(e.path),
      },
    ],
  });
}
