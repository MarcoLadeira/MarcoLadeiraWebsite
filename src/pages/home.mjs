import { html, raw } from "../lib/html.mjs";
import { layout, personJsonLd } from "../lib/layout.mjs";
import { site, url, absUrl } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { fenergo } from "../data/experience.mjs";
import { showcase } from "../components/showcase.mjs";
import { capabilities } from "../components/capabilities.mjs";
import { emailBlock } from "../components/contact.mjs";
import { img } from "../components/media.mjs";
import { icon } from "../components/icons.mjs";

// The homepage reads at four speeds:
//   5 s    the hero: name, role, employer, one line of why, two actions, and the work index
//   30 s   Fenergo in one screen, then three named projects with a line each
//   2 min  the showcases, what I work on, the story
//   5 min  the case studies behind every link

const byslug = Object.fromEntries(projects.map((p) => [p.slug, p]));

function heroIndex() {
  const items = [
    { href: "work/fenergo/", name: "Engineering at Fenergo", line: "Three teams, AI app to beta" },
    { href: "work/vesta/", name: "Vesta", line: "AI coding workspace", thumb: "vesta/running", alt: "Vesta's desktop app running a task" },
    { href: "work/oddlings/", name: "ONE Oddlings", line: "Browser puzzle game", thumb: "oddlings/run", alt: "A ONE Oddlings board of shape characters" },
    { href: "work/savetheplanet/", name: "SaveThePlanet", line: "Hackathon team lead", thumb: "savetheplanet/forecast", alt: "SaveThePlanet's forecast dashboard" },
  ];
  return html`<nav class="hero__index" aria-label="Work">
  <ol>
    ${items.map(
      (it) => html`<li><a class="cover" href="${url(it.href)}">
      <span class="cover__thumb${it.thumb ? "" : " cover__thumb--type"}" aria-hidden="true">${it.thumb ? img(it.thumb, { decorative: true, sizes: "(min-width: 960px) 160px, 112px" }) : html`<span>2025</span><span>→ now</span>`}</span>
      <span class="cover__text"><span class="cover__name">${it.name}</span><span class="cover__line">${it.line}</span></span>
    </a></li>`
    )}
  </ol>
</nav>`;
}

function fenergoSummary() {
  return html`<section class="fen" id="experience" aria-labelledby="fen-title">
  <div class="wrap fen__grid">
    <header class="fen__head">
      <p class="section__label">Experience</p>
      <h2 class="fen__title" id="fen-title">Engineering at Fenergo</h2>
      <p class="fen__intro">${fenergo.about}</p>
      <p class="fen__more"><a class="link" href="${url("work/fenergo/")}">Read the case study ${raw(icon("arrow-right"))}</a></p>
    </header>
    <div class="fen__body">
      <ol class="fen__titles" aria-label="Job titles">
        ${fenergo.titles.map(
          (t, i) => html`<li class="fen__role${t.current ? " is-current" : ""}">${i ? html`<span class="fen__arrow" aria-hidden="true">→</span>` : ""}<span class="fen__role-name">${t.title}</span><span class="fen__role-when">${t.period}</span></li>`
        )}
      </ol>
      <ol class="fen__teams" aria-label="Engineering teams, in order" data-reveal="list">
        ${fenergo.teams.map(
          (t) => html`<li class="fen__team${t.status === "current" ? " is-current" : ""}">
          <span class="fen__team-when">${t.when}</span>
          <h3 class="fen__team-name">${t.name}${t.status === "current" ? html` <span class="fen__now">Current</span>` : t.status === "complete" ? html` <span class="fen__done">Completed</span>` : ""}</h3>
          <p class="fen__team-text">${t.short}</p>
        </li>`
        )}
      </ol>
    </div>
    <ul class="fen__outcomes" aria-label="Outcomes so far" data-reveal="list">
      ${fenergo.outcomes.map((o) => html`<li><span class="fen__figure">${o.figure}</span><span class="fen__label">${o.label}</span></li>`)}
    </ul>
  </div>
</section>`;
}

function capabilityList() {
  return html`<section class="section caps-section" aria-labelledby="caps-title">
  <div class="wrap">
    <div class="caps__head">
      <p class="section__label">What I work on</p>
      <h2 class="caps__heading" id="caps-title">Where to see each kind of work</h2>
    </div>
    <ol class="cap" data-reveal="list">
      ${capabilities.map(
        (c) => html`<li class="cap__row">
        <h3 class="cap__title">${c.title}</h3>
        <p class="cap__text">${c.text}</p>
        <p class="cap__seen">${c.seen.map(([l, h], j) => html`${j ? html`<span aria-hidden="true"> · </span>` : ""}<a href="${url(h)}">${l}</a>`)}</p>
      </li>`
      )}
    </ol>
  </div>
</section>`;
}

export function home() {
  const body = html`
<section class="hero" aria-labelledby="hero-name">
  <div class="wrap">
    <h1 class="hero__name" id="hero-name"><span class="hero__word">Marco</span> <span class="hero__word">Ladeira</span></h1>
    <div class="hero__row">
      <figure class="hero__portrait">${img("marco/portrait-tall", { alt: "Marco Ladeira, in a white shirt and black tie, resting his chin on his hand", sizes: "(min-width: 960px) 14vw, (min-width: 600px) 176px, 120px", eager: true })}</figure>
      <p class="hero__statement">Software engineer and product builder.</p>
      <div class="hero__intro">
        <p class="hero__lead"><strong>Associate Software Engineer at <a href="${url("work/fenergo/")}">Fenergo</a>, Dublin.</strong> I build enterprise software and AI systems at work, and products of my own outside it.</p>
        <div class="hero__actions">
          <a class="button button--primary" href="#work">See the work ${raw(icon("arrow-right"))}</a>
          <a class="button" href="${url(site.cv)}" download>${raw(icon("download"))} Download CV</a>
        </div>
      </div>
    </div>
    ${heroIndex()}
  </div>
</section>

${fenergoSummary()}

<section class="work-section" id="work" aria-labelledby="work-title">
  <div class="wrap work-section__head">
    <p class="section__label">Selected work</p>
    <h2 class="work-section__title" id="work-title">Two products of my own, and a team I led</h2>
  </div>
  ${showcase(byslug.vesta)}
  ${showcase(byslug.oddlings)}
  ${showcase(byslug.savetheplanet)}
  <div class="wrap"><p class="work-section__more"><a class="link" href="${url("work/")}">All work, including earlier projects ${raw(icon("arrow-right"))}</a></p></div>
</section>

${capabilityList()}

<section class="story" aria-labelledby="story-title">
  <div class="wrap story__grid">
    <figure class="story__portrait" data-reveal="media">${img("marco/portrait", { alt: "Marco Ladeira, in a white shirt and black tie, resting his chin on his hand", sizes: "(min-width: 960px) 340px, 60vw" })}</figure>
    <div class="story__text">
      <p class="section__label">About</p>
      <h2 class="story__title" id="story-title">From fine art to software.</h2>
      <p class="story__body">Before computing, I spent a year studying fine art and graphic design. It still shapes how I work: I care how software looks and feels as much as how it runs, so I like building products end to end.</p>
      <p class="story__more"><a class="link" href="${url("about/")}">More about me ${raw(icon("arrow-right"))}</a></p>
    </div>
  </div>
</section>

<section class="section closer" aria-labelledby="contact-title">
  <div class="wrap closer__grid">
    <div class="closer__head">
      <p class="section__label">Contact</p>
      <h2 class="closer__title" id="contact-title">For engineering roles, AI systems or developer tools, email me.</h2>
    </div>
    <div class="closer__main">
      ${emailBlock()}
      <p class="closer__more">Also on <a href="${site.linkedin}" rel="me noopener">LinkedIn</a> and <a href="${site.github}" rel="me noopener">GitHub</a>.</p>
    </div>
  </div>
</section>
`;

  return layout({
    path: "",
    title: `${site.name} — Software Engineer`,
    description: site.description,
    body,
    bodyClass: "page-home",
    jsonLd: [personJsonLd(), { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: absUrl("") }],
  });
}
