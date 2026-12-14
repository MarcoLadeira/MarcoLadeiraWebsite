import { html, raw } from "../lib/html.mjs";
import { layout, personJsonLd } from "../lib/layout.mjs";
import { site, url, absUrl } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { fenergo } from "../data/experience.mjs";
import { img, srcFor } from "../components/media.mjs";
import { showcase } from "../components/showcase.mjs";
import { capabilities } from "../components/capabilities.mjs";
import { emailBlock } from "../components/contact.mjs";
import { icon } from "../components/icons.mjs";

// Project details share the same source as the case studies.
const byslug = Object.fromEntries(projects.map((p) => [p.slug, p]));

const frames = [
  ["vesta", "Vesta", "AI coding workspace", "vesta/recording-poster", 1200, 760],
  ["oddlings", "ONE Oddlings", "A daily one-swap puzzle", "oddlings/run", 1320, 840],
  ["savetheplanet", "SaveThePlanet", "Hack the Climate", "savetheplanet/team", 480, 319],
  ["nasa", "NASA", "DSCOVR, July 2015", null, 1080, 1080],
];

function still([slug, , , key, w, h]) {
  const src = key ? srcFor(key, w) : "assets/img/nasa/epic-20150706111135.jpg";
  return html`<span class="still still--${slug}" aria-hidden="true"><img src="${url(src)}" alt="" width="${w}" height="${h}"></span>`;
}

function heroIndex() {
  return html`<nav class="hero__index" aria-label="Work">
    <a class="hero__scroll" href="#experience">${raw(icon("arrow-right"))} Experience</a>
    <ol class="frames">
      ${frames.map(frame => {
        const [slug, name, caption] = frame;
        const href = url("work/" + slug + "/");
        return html`<li>
          <a class="cover" href="${href}">${still(frame)}<span>${name}</span></a>
          <div class="proof" id="preview-${slug}" data-vt="${slug}" hidden>
            ${still(frame)}
            <a href="${href}"><span>${name}</span>${caption} ${raw(icon("arrow-ne"))}</a>
            <button type="button" aria-label="Close preview">×</button>
          </div>
        </li>`;
      })}
    </ol>
    <button class="title-cut" hidden type="button">Skip intro</button>
  </nav>`;
}

const narrative = {
  platform: "I built C# and .NET services, an MCP server and tools.",
  ai: "Three of us took an AI application to beta. I gave weekly demos to the CTO and executives.",
  current: "I ship features, integrate APIs, review pull requests and fix production issues.",
};

function fenergoSummary() {
  return html`<section class="fen" id="experience" aria-labelledby="fen-title">
  <div class="wrap fen__grid">
    <header class="fen__head">
      <p class="section__label">Experience · Dublin, Ireland</p>
      <h2 class="fen__title" id="fen-title" data-vt-title="fenergo">Engineering at<br><em>Fenergo</em></h2>
      <p class="fen__intro">From Graduate to Associate in one year.</p>
      <p class="fen__more"><a class="link" href="${url("work/fenergo/")}">Read the case study ${raw(icon("arrow-right"))}</a></p>
    </header>
    <div class="fen__body">
      <ol data-vt="fenergo" class="fen__titles" aria-label="Job titles">
        ${fenergo.titles.map(
          (t, i) => html`<li class="fen__role${t.current ? " is-current" : ""}"><a class="fen__year" href="${url("work/fenergo/"+(t.current?"#now":"#platform"))}" aria-label="${t.start.slice(0,4)} · ${t.title} at Fenergo">${t.start.slice(0,4)}</a><span class="fen__role-name">${i ? html`<span class="fen__arrow" aria-hidden="true">→ </span>` : ""}${t.title}</span><span class="fen__role-when">${t.period}</span></li>`
        )}
      </ol>
      <ol class="fen__teams" aria-label="Engineering teams, in order" data-reveal="list">
        ${fenergo.teams.map(
          (t) => html`<li class="fen__team${t.status === "current" ? " is-current" : ""}">
          <span class="fen__team-when">${t.when}</span>
          <h3 class="fen__team-name">${t.name}${t.status === "complete" ? html` <span class="fen__done">Completed</span>` : ""}</h3>
          <p class="fen__team-text">${narrative[t.id]}</p>
          <details class="toolset" name="milestone">
            <summary aria-label="Skills and tools for ${t.name}">Skills and tools</summary>
            <p>${t.skills.join(", ")}</p>
          </details>
        </li>`
        )}
      </ol>
      <p class="fen__proof">Performance review · <em>Exceeding</em></p>
    </div>
  </div>
  <div data-studio></div>
</section>`;
}

function evidence(i) {
  const slug=["fenergo","vesta","oddlings","savetheplanet"][i];
  const project=byslug[slug];
  const preview=slug==="fenergo"
    ? html`<span aria-hidden="true">C# <em>·</em> .NET</span>`
    : img(slug==="savetheplanet" ? project.stage.photo : project.stage.main,
      {alt:slug==="savetheplanet" ? project.stage.photoAlt : project.stage.alt,sizes:"(min-width:960px) 40vw,90vw"});
  return html`<a class="evidence evidence--${slug}" data-vt="${slug}" href="${url("work/"+slug+"/")}"
    aria-label="${project?.name||"Fenergo"} case study">${preview}${raw(icon("arrow-ne"))}</a>`;
}

function capabilityList() {
  return html`<section class="section caps-section" aria-labelledby="caps-title">
  <div class="wrap">
    <div class="caps__head">
      <svg class="tracks" viewBox="0 0 780 200" fill="none" aria-hidden="true">
        ${[0,1,2,3].map(i=>html`<path pathLength="1" d="M${70*i} ${165+i*7} C330 ${180-i*5} 505 ${10+i*26} 784 ${10+i*13}" />`)}
        ${[0,1,2,3].map(i=>html`<circle cx="${i*70}" cy="${165+i*7}" r="3"/>`)}
      </svg>
      <p class="section__label">Capabilities</p>
      <h2 class="caps__heading" id="caps-title">Engineering <em>index</em></h2>
    </div>
    <ol class="cap" data-reveal="list">
      ${capabilities.map(
        (c,i) => html`<li class="cap__row">
        <h3 class="cap__title">${c.title}</h3>
        <div class="cap__panel" id="proof-${i}">
          ${evidence(i)}
          <p class="cap__text">${c.text}</p>
        <p class="cap__seen">${c.seen.map(([l, h], j) => html`${j ? html`<span aria-hidden="true"> · </span>` : ""}<a href="${url(h)}">${l}</a>`)}</p>
        </div>
      </li>`
      )}
    </ol>
  </div>
</section>`;
}

export function home() {
  const body = html`
<section class="hero" id="intro" aria-labelledby="hero-name">
  <div class="hero__stage">
    <div class="exposure-frame">
      <div class="folio">
        <div class="shutters" aria-hidden="true">${frames.map(still)}</div>
        <figure class="hero__portrait">
          <img src="${url("assets/img/marco/studio.webp")}" width="1536" height="1024" fetchpriority="high" alt="Marco Ladeira seated in a white shirt against a grey studio wall">
        </figure>
        <a class="reel-link" href="${url("assets/video/portfolio-11.mp4")}"><span>Play showreel</span><span aria-hidden="true">▶</span></a>
      </div>
      <h1 class="hero__name" id="hero-name"><span class="hero__word"><span>Marco</span></span> <span class="hero__word"><span>Ladeira</span></span></h1>
    </div>
    <div class="hero__intro">
      <p class="hero__statement">Software engineer <em>&amp; product builder.</em></p>
      <p class="hero__lead">Associate Software Engineer at <a href="${url("work/fenergo/")}">Fenergo</a>, Dublin.</p>
      <div class="hero__actions">
        <a href="#contact">Get in touch ${raw(icon("arrow-right"))}</a>
        <a href="${url(site.cv)}" download>Download CV ${raw(icon("download"))}</a>
      </div>
    </div>
  </div>
  ${heroIndex()}
</section>

<dialog class="cinema" aria-label="Project showreel">
  <form method="dialog"><button type="submit" autofocus>Close film ×</button></form>
  <video controls playsinline muted preload="none" aria-label="Vesta task and assembly, ONE Oddlings puzzle solution, illustrative SaveThePlanet landscape and NASA EPIC photograph"></video>
  <div class="cinema__cuts" role="group" aria-label="Jump to a scene">
    ${frames.map(([,name], i) => html`<button type="button" data-frame="${[0,94,166,216][i]}">${name}</button>`)}
  </div>
  <a hidden class="reel-fallback" href="#work">Explore the projects below</a>
</dialog>

${fenergoSummary()}

<section class="work-section" id="work" aria-labelledby="work-title">
  <div class="work-section__head"><div class="wrap"><h2 class="section__label" id="work-title">Selected work</h2></div></div>
  ${showcase(byslug.vesta)}
  ${showcase(byslug.oddlings)}
  ${showcase(byslug.savetheplanet)}
  ${showcase(byslug.nasa)}
  <div class="work-section__more"><div class="wrap"><p><a class="link" href="${url("work/")}">All projects ${raw(icon("arrow-right"))}</a></p></div></div>
</section>

${capabilityList()}

<section class="mechanism" aria-labelledby="mechanism-title">
  <div class="wrap mechanism__grid">
    <div class="mechanism__words">
      <h2 id="mechanism-title">Under <em>the hood</em></h2>
      <p>The Vesta and Oddlings transition blends these images. Here you can compare them with a straight cut.</p>
      <label hidden><span>← Vesta</span><span>ONE Oddlings →</span><i aria-hidden="true">↔</i>
        <input type="range" min="0" max="100" value="48" aria-label="Blend Vesta into ONE Oddlings">
      </label>
    </div>
    <div class="print-holder">
      <div class="emulsion" aria-hidden="true">
        <span aria-hidden="true"><img src="${url(srcFor(byslug.vesta.stage.main,720))}" alt="" width="720" height="456" loading="lazy"></span>
        <span aria-hidden="true"><img src="${url(srcFor(byslug.oddlings.stage.hero.phone,390))}" alt="" width="390" height="844" loading="lazy"></span>
      </div>
    </div>
  </div>
</section>


<section class="section closer" id="contact" aria-labelledby="contact-title">
  <div class="wrap closer__grid">
    <div class="closer__head">
      <div class="closer__top"><span>Contact</span><a href="#intro">Back to top ↑</a></div>
      <div class="closer__portrait"><span aria-hidden="true"><img src="${url("assets/img/marco/studio.webp")}" alt="" width="1536" height="1024" loading="lazy"></span></div>
      <h2 class="closer__title" id="contact-title">Say <em>hello.</em></h2>
    </div>
    <div class="closer__main">
      ${emailBlock()}
      <p class="closer__more"><a href="${url(site.cv)}" download>CV</a> · <a href="${site.linkedin}" rel="me noopener">LinkedIn</a> · <a href="${site.github}" rel="me noopener">GitHub</a></p>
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
    scripts: ["assets/js/credits.js", "assets/js/showcase.js", "assets/js/current.js"],
    jsonLd: [personJsonLd(), { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: absUrl("") }],
  });
}
