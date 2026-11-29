import { html, raw } from "../lib/html.mjs";
import { layout, personJsonLd } from "../lib/layout.mjs";
import { site, url, absUrl } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { projectRow } from "../components/work.mjs";
import { progression } from "../components/progression.mjs";
import { capabilityGrid } from "../components/capabilities.mjs";
import { emailBlock } from "../components/contact.mjs";
import { img } from "../components/media.mjs";
import { icon } from "../components/icons.mjs";

const sectionHead = (label, id, tag = "p") => html`${raw(`<${tag} class="section__label" id="${id}">`)}${label}${raw(`</${tag}>`)}`;

export function home() {
  const body = html`
<section class="hero" aria-labelledby="hero-name" data-hero>
  <div class="wrap">
    <h1 class="hero__name" id="hero-name"><span class="hero__word">Marco</span> <span class="hero__word">Ladeira</span></h1>
    <div class="hero__grid">
      <figure class="hero__portrait">${img("marco/portrait", { alt: "Marco Ladeira, in a white shirt and black tie", sizes: "(min-width: 900px) 280px, (min-width: 640px) 208px, 136px", eager: true })}</figure>
      <div class="hero__intro">
        <p class="hero__lead"><strong>Associate Software Engineer at <a href="${site.employerUrl}" rel="noopener">Fenergo</a>, in&nbsp;Dublin.</strong> <span>I work on client lifecycle software used by banks and other financial institutions. Outside work, I design and build my own products: an AI coding workspace and a puzzle game.</span></p>
        <div class="hero__actions">
          <a class="button button--primary" href="#work">See the work ${raw(icon("arrow-right"))}</a>
          <a class="button" href="${url(site.cv)}" download>${raw(icon("download"))} Download CV</a>
        </div>
        <ul class="hero__links" aria-label="Elsewhere">
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li><a href="${site.linkedin}" rel="me noopener">LinkedIn ${raw(icon("arrow-ne"))}</a></li>
          <li><a href="${site.github}" rel="me noopener">GitHub ${raw(icon("arrow-ne"))}</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="work" aria-labelledby="work-label">
  <div class="wrap">
    <header class="section__head section__grid">
      <div class="section__side">${sectionHead("Selected work", "work-label")}</div>
      <div class="section__main"><h2 class="section__title section__title--wide">Two products of my own, and a team I led</h2></div>
    </header>
    <div class="projects">
      ${projects.map((p, i) => projectRow(p, i))}
    </div>
    <p class="projects__more"><a class="link" href="${url("work/")}">All work, including earlier projects ${raw(icon("arrow-right"))}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="xp-label">
  <div class="wrap section__grid">
    <header class="section__side">
      ${sectionHead("Experience", "xp-label")}
      <h2 class="section__title">Engineering at Fenergo</h2>
      <p class="section__text">I joined in September 2025 as a Graduate Software Engineer and was promoted to Associate in September 2026. Along the way I’ve worked in three engineering teams.</p>
      <p class="section__more"><a class="link" href="${url("work/fenergo/")}">Read the case study ${raw(icon("arrow-right"))}</a></p>
    </header>
    <div class="section__main" data-reveal>${progression({ compact: true })}</div>
  </div>
</section>

<section class="section" aria-labelledby="caps-label">
  <div class="wrap">
    <header class="section__head">${sectionHead("What I work on", "caps-label", "h2")}</header>
    ${capabilityGrid()}
  </div>
</section>

<section class="section" aria-labelledby="about-label">
  <div class="wrap section__grid">
    <header class="section__side">
      ${sectionHead("About", "about-label", "h2")}
    </header>
    <div class="section__main about-teaser">
      <p class="about-teaser__text" data-reveal>Before I studied computing, I spent a year on fine art and graphic design. It still shapes how I work: I care how software looks and feels as much as how it runs, which is why I like building products end to end.</p>
      <p data-reveal><a class="link" href="${url("about/")}">More about me ${raw(icon("arrow-right"))}</a></p>
    </div>
  </div>
</section>

<section class="section closer" aria-labelledby="contact-label">
  <div class="wrap section__grid">
    <header class="section__side">${sectionHead("Contact", "contact-label", "h2")}</header>
    <div class="section__main">
      <p class="closer__text">Engineering roles, AI systems or developer tools: email is the quickest way to reach me.</p>
      ${emailBlock()}
      <p class="closer__more">Or find me on <a href="${site.linkedin}" rel="me noopener">LinkedIn</a> and <a href="${site.github}" rel="me noopener">GitHub</a>, or <a href="${url(site.cv)}" download>download my CV</a>.</p>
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
