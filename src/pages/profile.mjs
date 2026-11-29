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

export function experience() {
  const body = html`
${pageHead("Experience", "Graduate to Associate Software Engineer at Fenergo across three engineering teams, a hackathon team I led, and the education behind it.")}

<section class="section section--first" aria-labelledby="xp-fen">
  <div class="wrap">
    <div class="section__grid section__grid--head">
      <header class="section__side">
        <h2 class="section__label" id="xp-fen">Fenergo</h2>
      </header>
      <div class="section__main">
        <p class="section__text section__text--main">${fenergo.place}, since September 2025. Graduate Software Engineer, then Associate Software Engineer from September 2026, across three engineering teams.</p>
        <p class="section__more"><a class="link" href="${url("work/fenergo/")}">Read the Fenergo case study ${raw(icon("arrow-right"))}</a></p>
        <div class="xp__prog">${progression({ headingLevel: 3 })}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-other">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="xp-other">Before Fenergo</h2></header>
    <ol class="section__main xp">
      ${otherRoles.map((r) => row({ when: r.period, title: r.title, org: r.org, meta: r.place, text: r.summary }))}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-lead">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="xp-lead">Leadership</h2></header>
    <ol class="section__main xp">
      ${leadership.map((r) => row({ when: r.period, title: r.title, org: r.role, text: r.detail, link: ["SaveThePlanet case study", r.link] }))}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-edu">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="xp-edu">Education</h2></header>
    <ol class="section__main xp">
      ${education.map((e) => row({ when: e.period, title: e.title, org: e.org, meta: e.detail, text: e.notes }))}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-train">
  <div class="wrap section__grid">
    <header class="section__side">
      <h2 class="section__label" id="xp-train">Training</h2>
      <p class="section__text">Courses and certificates of completion.</p>
    </header>
    <ol class="section__main xp">
      ${training.map((t) => row({ when: t.date, title: t.title, meta: t.issuer }))}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="xp-lang">
  <div class="wrap section__grid">
    <header class="section__side"><h2 class="section__label" id="xp-lang">Languages</h2></header>
    <dl class="section__main langs">${languages.map(([l, lvl]) => html`<div><dt>${l}</dt><dd>${lvl}</dd></div>`)}</dl>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="cv-band" data-reveal>
      <p class="cv-band__text">The same, on one page.</p>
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
${pageHead("About")}
<section class="section section--first">
  <div class="wrap about">
    <figure class="about__portrait" data-reveal="media">${img("marco/portrait", { alt: "Marco Ladeira, in a white shirt and black tie", sizes: "(min-width: 900px) 300px, 60vw", eager: true })}</figure>
    <div class="about__main prose prose--large">
      <p class="lead">I'm Marco, a software engineer at Fenergo in Dublin. I like building software end to end, from the back-end rules to the details on screen.</p>
      <h2>How I got here</h2>
      <p>Before computing, I spent a year studying fine art and graphic design. It's why I care how software looks and feels, as well as how it runs.</p>
      <p>From 2021 I studied at Dundalk Institute of Technology: first a BSc in Computing, then an honours degree in Software Development, which I finished in 2025. In my final year I did freelance front-end and Java work for a start-up, and I led front-end development of our team's smart pill-dispenser app.</p>
      <p>I joined Fenergo as a Graduate Software Engineer in September 2025, on event-driven back-end services for its client lifecycle platform. In 2026 I spent a few months as one of three engineers on an AI initiative that took an enterprise application to beta. I'm now in a third team, working across the stack. I was promoted to Associate Software Engineer in September 2026.</p>
      <h2>What I build</h2>
      <p>Outside work, I build products of my own. <a href="${url("work/vesta/")}">Vesta</a> started because I use AI coding tools every day and wanted to see and control what they do. <a href="${url("work/oddlings/")}">ONE Oddlings</a> is a game, which is a harsher test: if it isn't fun in the first ten seconds, people leave. At Hack the Climate 2026 I led a team of four as Product Owner and Team Lead on <a href="${url("work/savetheplanet/")}">SaveThePlanet</a>.</p>
      <h2>How I like to work</h2>
      <ul>
        <li><strong>Show where claims come from.</strong> If software states a cost, a forecast or a fix, it should be able to show its source. I'd rather label an estimate than oversell it.</li>
        <li><strong>Design the failure path.</strong> Stop buttons that stop, fallbacks that keep a demo alive, and retries that can't do the same thing twice.</li>
        <li><strong>Care about the last ten per cent.</strong> Copy, motion, keyboard support and the first ten seconds of use are where people decide whether to trust software.</li>
      </ul>
    </div>
    <aside class="about__side" aria-label="Facts">
      <dl class="facts facts--stack">
        <div><dt>Now</dt><dd>${site.role}, ${site.employer}</dd></div>
        <div><dt>Based in</dt><dd>${site.location}</dd></div>
        <div><dt>Studied</dt><dd>BSc (Hons) in Software Development, DkIT, 2025</dd></div>
        <div><dt>Languages</dt><dd>English and Portuguese (native), some Spanish</dd></div>
      </dl>
      <p><a class="button" href="${url(site.cv)}" download>${raw(icon("download"))} CV (PDF)</a></p>
      <p><a class="link" href="${url("experience/")}">Full experience ${raw(icon("arrow-right"))}</a></p>
    </aside>
  </div>
</section>`;
  return layout({
    path: "about/",
    section: "about/",
    title: "About",
    description: "About Marco Ladeira: from fine art and graphic design to software engineering at Fenergo, and why he builds his own products.",
    body,
    preload: [srcFor("marco/portrait", 460)],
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
