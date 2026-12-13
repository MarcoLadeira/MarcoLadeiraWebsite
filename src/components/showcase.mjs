import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { img, clip, srcFor } from "./media.mjs";
import { icon } from "./icons.mjs";

// Homepage showcases. One frame (kicker, name, one line, a link) and three different compositions,
// because the three projects are different kinds of work:
//   Vesta          a product-launch band: the product running, then legible close-ups
//   ONE Oddlings   the game's own paper and colour, desktop and phone together
//   SaveThePlanet  people first: the team, the problem in four steps, then the screen
//   NASA Space Explorer  an earlier full-stack project, on the deep blue of its own app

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
    <section class="run" aria-labelledby="run-heading">
      <div class="run__stage">
        <h4 id="run-heading">Inside a Vesta task</h4>
        <div class="run__view">
          <div class="run__screen">
            ${img(p.stage.main, { alt: p.stage.alt, sizes: "(min-width: 960px) 144vw, 190vw" })}
          </div>
        </div>
        <ol class="run__notes">
          <li><strong>Model routing</strong><p>Auto favours local tools. Paid calls need approval.</p></li>
          <li><strong>Work log</strong><p>Follow file reads, edits and commands live.</p></li>
          <li><strong>Stop</strong><p>The Qt bridge signals cancellation. The runner ends the process tree. Late replies are ignored.</p></li>
        </ol>
      </div>
    </section>
  </div>
</article>`;
}

function oddlings(p, H) {
  const {phone, phoneAlt} = p.stage.hero;
  const sizes = "(min-width: 960px) 28vw, 58vw";
  return html`<article class="show show--oddlings" aria-labelledby="show-${p.slug}">
  <div class="wrap show__grid">
    <div class="show__text">
      ${head(p, `${p.category} · ${p.status}`, H)}
      <div class="show__points">
        <p>Every puzzle has a one-swap solution. A separate checker verifies it.</p>
        <p>Daily runs are shared. Free runs adapt locally.</p>
      </div>
      ${go(p)}
    </div>
    <div class="show__media">
      <div class="show__desk">
        <div class="handset" data-vt="${p.slug}">
          <span class="handset__key" aria-hidden="true"></span>
          ${img(phone, { alt: phoneAlt, sizes })}
          <video class="handset__swap" controls poster="${url(srcFor(phone,390))}" src="${url("assets/video/one-swap.mp4")}" muted playsinline preload="none" aria-label="The top-right diamond trades places with the middle-left square. All three rows match and the game awards one fix."></video>
          <div class="handset__board" aria-hidden="true">${img(phone, { decorative: true, sizes })}</div>
          <div class="pair" hidden>
            <button type="button" aria-label="Select the top-right diamond" aria-pressed="false"></button>
            <button type="button" aria-label="Select the middle-left square" aria-pressed="false"></button>
          </div>
          ${["square","diamond"].map(shape => html`<span class="tile tile--${shape}" aria-hidden="true">
            <img src="${url("assets/img/oddlings/tile-" + shape + ".webp")}" width="192" height="192" alt="" loading="lazy">
          </span>`)}
        </div>
        <div class="cast">
          ${["diamond","square","triangle","circle"].map(shape => html`<div class="cast__piece cast__piece--${shape}" aria-hidden="true">
            <img src="${url("assets/img/oddlings/tile-" + shape + ".webp")}" width="192" height="192" loading="lazy" decoding="async" alt="">
          </div>`)}
        </div>
      </div>
      <p class="pair-status" role="status"></p>
      <button class="swap-control" type="button" hidden>Watch the swap</button>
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
      <figure class="forecast">
        <div class="show__screen" data-reveal="media" data-vt="${p.slug}">${img(s.main, { alt: s.alt, sizes: "(min-width: 960px) 56vw, 92vw" })}</div>
        <div class="forecast__detail" aria-hidden="true">${img(s.main, { decorative:true, sizes: "(min-width: 960px) 80vw, 120vw" })}</div>
        <figcaption class="caption">Forecast versus EirGrid observations.</figcaption>
      </figure>
    </div>
  </div>
</article>`;
}

// An earlier, public full-stack project, shown after the three main ones.
function nasa(p, H) {
  return html`<article class="show show--nasa" aria-labelledby="show-${p.slug}">
  <div class="wrap show__grid">
    <div class="show__text">
      ${head(p, `${p.kind} · ${p.year}`, H)}
      <ul class="show__points">
        <li>Picture of the Day, Mars rover photos, EPIC Earth images, near-Earth objects and the NASA image library, through one typed API layer.</li>
        <li>Started on two hosts, then moved to one Docker image on Railway when cross-origin requests kept failing.</li>
      </ul>
      ${go(p)}
    </div>
    <div class="show__media">
      <div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="show__screen" data-reveal="media" data-vt="${p.slug}">${img(p.stage.main, { alt: p.stage.alt, sizes: "(min-width: 960px) 56vw, 92vw" })}</div>
      <p class="caption">Demo retired. Source available.</p>
    </div>
  </div>
</article>`;
}

const builders = { vesta, oddlings, savetheplanet, nasa };

export function showcase(p, { headingLevel = 3 } = {}) {
  return builders[p.slug](p, `h${headingLevel}`);
}
