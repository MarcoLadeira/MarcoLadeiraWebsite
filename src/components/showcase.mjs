import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { img, clip } from "./media.mjs";
import { icon } from "./icons.mjs";

// Homepage showcases. One frame (kicker, name, one line, a link) and three different compositions,
// because the three projects are different kinds of work:
//   Vesta          a product-launch band: the product running, then legible close-ups
//   ONE Oddlings   the game's own paper and colour, desktop and phone together
//   SaveThePlanet  people first: the team, the problem in four steps, then the screen
//   NASA Space Explorer  an earlier full-stack project, on its own deep blue; no case study, so it links to the source

const go = (p, label = "Read the case study") =>
  html`<a class="show__go" href="${url(`work/${p.slug}/`)}">${label} <span class="visually-hidden">: ${p.name}</span>${raw(icon("arrow-right"))}</a>`;

const head = (p, kicker, H) => html`<header class="show__head">
  <p class="show__kicker">${kicker}</p>
  ${raw(`<${H} class="show__name" id="show-${p.slug}" data-vt-title="${p.slug}">`)}<a class="show__link" href="${url(`work/${p.slug}/`)}">${p.name}</a>${raw(`</${H}>`)}
  <p class="show__line">${p.card}</p>
</header>`;

function vesta(p, H) {
  return html`<article class="show show--vesta" aria-labelledby="show-${p.slug}">
  <div class="wrap">
    <div class="show__top">
      ${head(p, `${p.category} · ${p.status}`, H)}
      ${go(p)}
    </div>
    <div class="show__screen" data-vt="${p.slug}">${clip(p.recording, { label: "Vesta running a task, then stopped" })}</div>
    <div class="show__details">
      <figure class="show__detail show__detail--wide" data-reveal="media">
        <div class="show__crop">${img("vesta/detail-log", { alt: "Close-up of Vesta's work log: three files read, a git command, an edited file, and a test command still running", sizes: "(min-width: 960px) 584px, 92vw" })}</div>
        <figcaption class="caption">Every file read, command and edit appears as it happens.</figcaption>
      </figure>
      <figure class="show__detail" data-reveal="media">
        <div class="show__crop">${img("vesta/detail-panel", { alt: "Close-up of Vesta's chat details: the model and mode set to Auto, and $0.42 of a $2.00 daily budget spent", sizes: "(min-width: 960px) 312px, 92vw" })}</div>
        <figcaption class="caption">The model, the mode and today's spend, beside the chat.</figcaption>
      </figure>
    </div>
  </div>
</article>`;
}

function oddlings(p, H) {
  const s = p.stage;
  return html`<article class="show show--oddlings" aria-labelledby="show-${p.slug}">
  <div class="wrap show__grid">
    <div class="show__text">
      ${head(p, `${p.category} · ${p.status}`, H)}
      <ul class="show__points">
        <li>Every board is one swap from its goal, and a checker written separately from the game confirms it.</li>
        <li>A daily run that's the same for everyone. Free runs adapt to you, on your device.</li>
      </ul>
      ${go(p)}
    </div>
    <div class="show__media">
      <div class="show__desk" data-reveal="media" data-vt="${p.slug}">${img(s.main, { alt: s.alt, sizes: "(min-width: 960px) 52vw, 92vw" })}</div>
      <div class="show__phone" data-reveal="media">${img(s.phone, { alt: s.phoneAlt, sizes: "(min-width: 960px) 13vw, 30vw" })}</div>
    </div>
  </div>
</article>`;
}

function savetheplanet(p, H) {
  const s = p.stage;
  // The case study's four steps, said in a line each.
  const flow = [
    ["Forecast", "Predict renewable energy at risk of being turned down, 30 minutes ahead."],
    ["Recover", "Size what a charging site could absorb."],
    ["Charge", "Plan charging within site, charger and car limits."],
    ["Impact", "Make an offer only when it beats ordinary smart charging."],
  ];
  return html`<article class="show show--stp" aria-labelledby="show-${p.slug}">
  <div class="wrap show__grid">
    <div class="show__text">
      ${head(p, `${p.category} · ${p.roleShort}`, H)}
      <figure class="show__team" data-reveal="media">
        ${img(s.photo, { alt: s.photoAlt, sizes: "(min-width: 960px) 360px, 92vw" })}
        <figcaption class="caption">Hack the Climate 2026, Dublin.</figcaption>
      </figure>
      ${go(p)}
    </div>
    <div class="show__media">
      <ol class="show__flow" aria-label="What the prototype does">
        ${flow.map(([t, d]) => html`<li><span class="show__flow-name">${t}</span><span class="show__flow-text">${d}</span></li>`)}
      </ol>
      <div class="show__screen" data-reveal="media" data-vt="${p.slug}">${img(s.main, { alt: s.alt, sizes: "(min-width: 960px) 56vw, 92vw" })}</div>
    </div>
  </div>
</article>`;
}

const builders = { vesta, oddlings, savetheplanet };

// An earlier, public full-stack project, shown after the three main ones.
export function nasaShowcase({ headingLevel = 3 } = {}) {
  const H = `h${headingLevel}`;
  const src = "https://github.com/MarcoLadeira/NasaAPI";
  return html`<article class="show show--nasa" aria-labelledby="show-nasa">
  <div class="wrap show__grid">
    <div class="show__text">
      <header class="show__head">
        <p class="show__kicker">Full-stack web · 2025</p>
        ${raw(`<${H} class="show__name" id="show-nasa">`)}<a class="show__link" href="${src}">NASA Space Explorer</a>${raw(`</${H}>`)}
        <p class="show__line">A React and TypeScript app over five NASA open APIs, with its own Express back end.</p>
      </header>
      <ul class="show__points">
        <li>Picture of the Day, Mars rover photos, EPIC Earth images, near-Earth objects and the NASA image library, through one typed API layer.</li>
        <li>React Query caching, route tests on the back end, and one Docker image deployed on Railway.</li>
      </ul>
      <a class="show__go" href="${src}">Source on GitHub <span class="visually-hidden">: NASA Space Explorer</span>${raw(icon("arrow-ne"))}</a>
    </div>
    <div class="show__media">
      <div class="show__screen" data-reveal="media">${img("nasa/home", { alt: "NASA Space Explorer's home screen: the headline 'Journey Beyond the Stars', an Explore Imagery button and links to APOD, Mars Rover, NEO, EPIC, videos and photos", sizes: "(min-width: 960px) 56vw, 92vw" })}</div>
      <p class="caption">The hosted demo has been retired; the source remains.</p>
    </div>
  </div>
</article>`;
}

export function showcase(p, { headingLevel = 3 } = {}) {
  return builders[p.slug](p, `h${headingLevel}`);
}
