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
  return html`<article class="show show--stp" aria-labelledby="show-${p.slug}">
    <div class="valley">
      <div class="wrap">
        ${head(p, "Hack the Climate · Dublin, 2026", H)}
        ${go(p)}
      </div>
      <div class="terrain" aria-hidden="true">
        ${[0,1].map(n=>html`<img alt="" width="1600" height="600" src="${url("assets/img/savetheplanet/range-"+n+".svg")}" loading="lazy">`)}
      </div>
      <small>Illustrative terrain</small>
    </div>
    <div class="wrap fieldwork">
      <div class="reading">
        <h4>Renewable energy curtailed</h4>
        <p>Historical replay · 27 January 2026</p>
        <dl>
          <div><dt>Model forecast</dt><dd>4,773 <small>MWh</small></dd></div>
          <div><dt>EirGrid observation</dt><dd>5,921 <small>MWh</small></dd></div>
        </dl>
      </div>
      <div class="show__screen" data-vt="${p.slug}">${img(s.main, { alt: s.alt, sizes: "(min-width: 960px) 57vw, 92vw" })}</div>
      <figure class="show__team">
        ${img(s.photo, { alt: s.photoAlt, sizes: "(min-width: 960px) 280px, 45vw" })}
        <figcaption>Our team at Hack the Climate, Dublin.</figcaption>
      </figure>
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
