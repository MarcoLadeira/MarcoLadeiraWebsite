import { html, raw } from "../lib/html.mjs";
import { layout, personJsonLd } from "../lib/layout.mjs";
import { site, url } from "../data/site.mjs";
import { fenergo, otherRoles, leadership, education, training, languages } from "../data/experience.mjs";
import { progression } from "../components/progression.mjs";
import { emailBlock, elsewhere } from "../components/contact.mjs";
import { img, srcFor } from "../components/media.mjs";
import { icon } from "../components/icons.mjs";

const pageHead = (title, lede) => html`<section class="page-head">
  <div class="wrap">
    <h1 class="page-head__title">${title}</h1>
    ${lede ? html`<p class="page-head__lede">${lede}</p>` : ""}
  </div>
</section>`;

const row = ({ when, title, org, meta, text, link }) => html`<li class="xp__row" data-reveal>
  <p class="xp__when">${when}</p>
  <div class="xp__body">
    <h3 class="xp__title">${title}${org ? html`<span class="xp__org">${org}</span>` : ""}</h3>
    ${meta ? html`<p class="xp__meta">${meta}</p>` : ""}
    ${text ? html`<p class="xp__text">${text}</p>` : ""}
    ${link ? html`<p><a class="link" href="${url(link[1])}">${link[0]} ${raw(icon("arrow-right"))}</a></p>` : ""}
  </div>
</li>`;

// Where each skill was used: built from the team and project data, so it can't drift from them.
const skillMap = [
  ["C# and .NET", [["Platform engineering", "work/fenergo/#platform"], ["AI initiative", "work/fenergo/#ai-initiative"], ["Current team", "work/fenergo/#now"]]],
  ["TypeScript and React", [["AI initiative", "work/fenergo/#ai-initiative"], ["Current team", "work/fenergo/#now"], ["ONE Oddlings", "work/oddlings/"]]],
  ["Event sourcing and CQRS, EventStoreDB, DynamoDB", [["Platform engineering", "work/fenergo/#platform"]]],
  ["Language-model integration", [["AI initiative", "work/fenergo/#ai-initiative"], ["Vesta", "work/vesta/"]]],
  ["Python", [["Vesta", "work/vesta/"], ["SaveThePlanet", "work/savetheplanet/"]]],
  ["AWS and Docker", [["Current team", "work/fenergo/#now"]]],
  ["Testing: pytest, Vitest, Playwright", [["Vesta", "work/vesta/"], ["ONE Oddlings", "work/oddlings/"]]],
  ["Leading a team, product ownership", [["SaveThePlanet", "work/savetheplanet/"]]],
];

export function experience() {
  const earlier = [
    ...leadership.map((r) => ({ year: "2026", when: r.period, title: r.title, org: r.role, text: r.detail, link: ["SaveThePlanet case study", r.link] })),
    ...otherRoles.map((r) => ({ year: "2024", when: r.period, title: r.title, org: r.org, text: r.summary })),
    ...education.map((e) => ({ year: e.period.slice(0, 4), when: e.period, title: e.title, org: e.org, meta: e.detail, text: e.notes })),
  ];
  const years = [...new Set(earlier.map((e) => e.year))];
  const body = html`
${pageHead("Experience", "A promotion and three engineering teams at Fenergo, a hackathon team I led, and the degree and the year of fine art before them.")}

<section class="xpf" aria-labelledby="xp-fen">
  <div class="wrap xpf__grid">
    <header class="xpf__head">
      <p class="section__label">Now</p>
      <h2 class="xpf__org" id="xp-fen">Fenergo</h2>
      <p class="xpf__meta">${fenergo.place} · Sep 2025 – present</p>
      <p class="xpf__about">${fenergo.about}</p>
      <p class="section__more"><a class="link" href="${url("work/fenergo/")}">Read the case study ${raw(icon("arrow-right"))}</a></p>
    </header>
    <div class="xpf__body">${progression({ headingLevel: 3 })}</div>
    <ul class="xpf__outcomes fen__outcomes" aria-label="Outcomes so far" data-reveal="list">
      ${fenergo.outcomes.map((o) => html`<li><span class="fen__figure">${o.figure}</span><span class="fen__label">${o.label}</span></li>`)}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="xp-before">
  <div class="wrap">
    <p class="section__label" id="xp-before">Before and around Fenergo</p>
    <ol class="tl">
      ${years.map(
        (y) => html`<li class="tl__year">
        <p class="tl__label" aria-hidden="true">${y}</p>
        <ol class="tl__items">
          ${earlier.filter((e) => e.year === y).map(
            (e) => html`<li class="tl__item" data-reveal>
            <p class="tl__when">${e.when}</p>
            <h3 class="tl__title">${e.title}<span class="tl__org">${e.org}</span></h3>
            ${e.meta ? html`<p class="tl__meta">${e.meta}</p>` : ""}
            ${e.text ? html`<p class="tl__text">${e.text}</p>` : ""}
            ${e.link ? html`<p class="tl__link"><a class="link" href="${url(e.link[1])}">${e.link[0]} ${raw(icon("arrow-right"))}</a></p>` : ""}
          </li>`
          )}
        </ol>
      </li>`
      )}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="xp-skills">
  <div class="wrap">
    <p class="section__label" id="xp-skills">Skills, and where I used them</p>
    <dl class="skillmap" data-reveal="list">
      ${skillMap.map(([skill, where]) => html`<div class="skillmap__row"><dt>${skill}</dt><dd>${where.map(([l, h], i) => html`${i ? html`<span aria-hidden="true"> · </span>` : ""}<a href="${url(h)}">${l}</a>`)}</dd></div>`)}
    </dl>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-train">
  <div class="wrap xp-pair">
    <div>
      <p class="section__label" id="xp-train">Training</p>
      <ul class="plain">
        ${training.map((t) => html`<li><span class="plain__title">${t.title}</span><span class="plain__meta">${t.issuer} · ${t.date}</span></li>`)}
      </ul>
    </div>
    <div>
      <p class="section__label" id="xp-lang">Languages</p>
      <dl class="langs">${languages.map(([l, lvl]) => html`<div><dt>${l}</dt><dd>${lvl}</dd></div>`)}</dl>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="cv-band">
      <p class="cv-band__text">All of this on one page, for applications.</p>
      <a class="button button--primary" href="${url(site.cv)}" download>${raw(icon("download"))} Download CV (PDF)</a>
    </div>
  </div>
</section>`;
  return layout({
    path: "experience/",
    section: "experience/",
    title: "Experience",
    description: "Marco Ladeira's experience: Associate Software Engineer at Fenergo (promoted from Graduate), three engineering teams, a hackathon team he led, and a BSc (Hons) in Software Development from DkIT.",
    body,
    jsonLd: [personJsonLd()],
  });
}

export function about() {
  const body = html`
<section class="aboutx">
  <div class="wrap aboutx__grid">
    <figure class="aboutx__portrait" data-reveal="media">${img("marco/portrait-tall", { alt: "Marco Ladeira, in a white shirt and black tie, resting his chin on his hand", sizes: "(min-width: 960px) 300px, 60vw", eager: true })}</figure>
    <div class="aboutx__intro">
      <h1 class="aboutx__title">About</h1>
      <p class="aboutx__lead">I'm Marco, a software engineer in Dublin. I studied fine art before computing, and I still like to build things whole, from the rules underneath to the details on screen.</p>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap aboutx__body">
    <div class="prose prose--large aboutx__text">
      <h2>Art, then computing</h2>
      <p>I spent a year on fine art and graphic design at Ó Fiaich Institute of Further Education before computing. It's why I care how software looks and feels, as well as how it runs.</p>
      <p>From 2021 I studied at Dundalk Institute of Technology: a BSc in Computing, then an honours degree in Software Development, which I finished in 2025. In my final year I led front-end development of our team's smart pill-dispenser app and did freelance work for a start-up.</p>
      <h2>Work</h2>
      <p>I joined Fenergo as a Graduate Software Engineer in September 2025 and was promoted to Associate a year later. I've worked in three engineering teams there so far; <a href="${url("experience/")}">the detail is on Experience</a>.</p>
      <h2>What I build</h2>
      <p>Outside work, I build products of my own. <a href="${url("work/vesta/")}">Vesta</a> started because I use AI coding tools every day and wanted to see and control what they do. <a href="${url("work/oddlings/")}">ONE Oddlings</a> is a game, which is a harsher test: if it isn't fun in the first ten seconds, people leave.</p>
    </div>
    <figure class="aboutx__photo" data-reveal="media">
      ${img("savetheplanet/team", { alt: "Marco's four-person team working at laptops at Hack the Climate 2026", sizes: "(min-width: 960px) 420px, 92vw" })}
      <figcaption class="caption">Hack the Climate 2026, at Microsoft's Dublin campus, where I led a team of four on <a href="${url("work/savetheplanet/")}">SaveThePlanet</a>.</figcaption>
    </figure>
    <div class="prose prose--large aboutx__text">
      <h2>How I like to work</h2>
      <ul>
        <li><strong>Show where claims come from.</strong> If software states a cost, a forecast or a fix, it should be able to show its source. I'd rather label an estimate than oversell it.</li>
        <li><strong>Design the failure path.</strong> Stop buttons that stop, fallbacks that keep a demo alive, and retries that can't do the same thing twice.</li>
        <li><strong>Care about the last ten per cent.</strong> Copy, motion, keyboard support and the first ten seconds of use are where people decide whether to trust software.</li>
      </ul>
    </div>
    <aside class="aboutx__side" aria-label="Facts">
      <dl class="facts facts--stack">
        <div><dt>Now</dt><dd>${site.role}, ${site.employer}</dd></div>
        <div><dt>Based in</dt><dd>${site.location}</dd></div>
        <div><dt>Studied</dt><dd>BSc (Hons) in Software Development, DkIT, 2025</dd></div>
        <div><dt>Languages</dt><dd>English and Portuguese (native), some Spanish</dd></div>
      </dl>
      <p class="aboutx__actions"><a class="button" href="${url(site.cv)}" download>${raw(icon("download"))} CV (PDF)</a> <a class="link" href="${url("contact/")}">Get in touch ${raw(icon("arrow-right"))}</a></p>
    </aside>
  </div>
</section>`;
  return layout({
    path: "about/",
    section: "about/",
    title: "About",
    description: "About Marco Ladeira: from fine art and graphic design to software engineering at Fenergo, and why he builds his own products.",
    body,
    jsonLd: [personJsonLd()],
  });
}

export function contact() {
  const body = html`
${pageHead("Contact", "The quickest way to reach me is by email. I'm based in Dublin, on Irish time.")}
<section class="section section--first contact">
  <div class="wrap">
    ${emailBlock()}
    ${elsewhere()}
  </div>
</section>`;
  return layout({
    path: "contact/",
    section: "contact/",
    title: "Contact",
    description: "Contact Marco Ladeira by email or LinkedIn, see his GitHub, or download his CV.",
    body,
    bodyClass: "page-contact",
  });
}
