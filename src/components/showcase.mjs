import { readFileSync } from "node:fs";
import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { img, clip, srcFor } from "./media.mjs";
import { windFarm, turbine } from "./energy.mjs";
import { icon } from "./icons.mjs";

// The chapters share project data and case-study URLs. Each owns its opening
// composition and the actual product evidence that follows it.

const go = (p, label = "Read the case study") =>
  html`<a class="show__go" href="${url(`work/${p.slug}/`)}">${label} <span class="visually-hidden">: ${p.name}</span>${raw(icon("arrow-right"))}</a>`;

const head = (p, kicker, H) => html`<header class="show__head">
  <p class="show__kicker">${kicker}</p>
  ${raw(`<${H} class="show__name" id="show-${p.slug}" data-vt-title="${p.slug}">`)}<a class="show__link" href="${url(`work/${p.slug}/`)}">${p.slug==="oddlings" ? html`<span>ONE</span> Oddlings` : p.slug==="savetheplanet" ? html`SaveThe<span>Planet</span>` : p.name}</a>${raw(`</${H}>`)}
  <p class="show__line">${p.card}</p>
</header>`;

function vesta(p, H) {
  return html`<article class="show show--vesta" aria-labelledby="show-${p.slug}">
  <div class="wrap">
    <div class="show__top">
      <div class="bench" aria-hidden="true">
        <div class="machine" aria-hidden="true">
          ${img(p.stage.main, { decorative:true, sizes:"(min-width:960px) 72vw, 110vw" })}
          <i class="machine__base"></i><i class="machine__core"></i>
          <i class="machine__glass"></i>
        </div>
      </div>
      ${head(p, `${p.category} · ${p.status}`, H)}
      ${go(p)}
    </div>
    <div class="show__screen" data-vt="${p.slug}">${clip(p.recording, { label: "Vesta running a task, then stopped" })}</div>
    <section class="run" aria-labelledby="run-heading">
      <div class="run__stage">
        <div class="assembly">
          <h4 id="run-heading">Inside a Vesta task</h4>
          <label hidden><span>Assembled</span><span>Exploded</span>
            <input aria-label="Interface separation" type="range" min="0" max="100" value="0">
          </label>
        </div>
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
        <p>A separate checker verifies every one-swap solution.</p>
        <p>Daily runs are shared. Free runs adapt locally.</p>
      </div>
      ${go(p)}
    </div>
    <div class="show__media">
      <div class="arena" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="show__desk">
        <div class="handset" data-vt="${p.slug}">
          <span class="handset__key" aria-hidden="true"></span>
          ${img(phone, { alt: phoneAlt, sizes })}
          <video class="handset__swap" controls poster="${url(srcFor(phone,390))}" src="${url("assets/video/one-swap.mp4")}" muted playsinline preload="none" aria-label="The top-right diamond trades places with the middle-left square. All three rows match and the game awards one fix."></video>
          <div class="handset__board" aria-hidden="true">${img(phone, { decorative: true, sizes })}</div>
          <div class="pair" hidden role="group" aria-label="Match the shapes across each row"></div>
          ${["square","diamond"].map(shape => html`<span class="tile tile--${shape}" aria-hidden="true">
            <img src="${url("assets/img/oddlings/tile-" + shape + ".webp")}" width="192" height="192" alt="" loading="lazy">
          </span>`)}
        </div>
        <div class="cast">
          <div class="prop prop--blue" aria-hidden="true"></div>
          <div class="prop prop--red" aria-hidden="true"></div>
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

// Lift the open top edge from the same authored SVG used by the landscape.
// Only the two settled bar lengths encode quantities.
function ridge(layer) {
  const file = new URL(`../../assets/img/savetheplanet/range-${layer}.svg`, import.meta.url);
  const d = readFileSync(file, "utf8").match(/<path [^>]+ d="([M0-9l .-]+)V600/)[1];
  return html`<svg aria-hidden="true" viewBox="0 0 1600 600" preserveAspectRatio="none">
    <path d="${d}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/>
  </svg>`;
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
        ${[0,1].map(n=>html`${n ? windFarm() : ""}<span aria-hidden="true"><img alt="" width="1600" height="600" src="${url("assets/img/savetheplanet/range-"+n+".svg")}" loading="lazy"></span>`)}
      </div>
      ${turbine()}
      <small>Illustrative grid · Simulated charging</small>
    </div>
    <div class="wrap fieldwork">
      <div class="reading">
        <h4>Renewable energy curtailed</h4>
        <p>Historical replay · 27 January 2026</p>
        <dl>
          <div><dt>Model forecast</dt><dd>4,773 <small>MWh</small></dd>${ridge(0)}</div>
          <div><dt>EirGrid observation</dt><dd>5,921 <small>MWh</small></dd>${ridge(1)}</div>
        </dl>
        <button class="study" type="button" aria-pressed="false" hidden>Compare the bars</button>
        <button class="plan" type="button" aria-pressed="false" hidden>Charging plan</button>
        <label class="week" hidden>
          <span>Chance of curtailment</span>
          <output></output>
          <input type="range" min="25" max="31" value="27" aria-label="Forecast day in January 2026">
        </label>
        <p class="insight" hidden>The model underestimated curtailed renewable energy by 19%.</p>
      </div>
      <div class="show__screen" data-vt="${p.slug}"><div class="forecast"><span class="day-mark" hidden></span>${img(s.main, { alt: s.alt, sizes: "(min-width: 960px) 57vw, 92vw" })}
        <div class="charge" hidden>${img("savetheplanet/charging",{alt:"Historical replay of renewable supply at risk alongside simulated fleet demand and scheduled charging.",sizes:"(min-width:960px) 57vw, 92vw"})}</div></div></div>
      <figure class="show__team">
        ${img(s.photo, { alt: s.photoAlt, sizes: "(min-width: 960px) 280px, 45vw" })}
        <figcaption>Hack the Climate, Dublin.</figcaption>
      </figure>
    </div>
</article>`;
}

// The planet is the actual natural-colour EPIC exposure, also available ungraded.
function nasa(p, H) {
  const epic=url("assets/img/nasa/epic-20150706111135.jpg");
  return html`<article class="show show--nasa" aria-labelledby="show-nasa">
    <div class="orbit">
      <div class="stars" aria-hidden="true"></div>
      <div class="globe" aria-hidden="true">
        <img src="${epic}" width="1080" height="1080" loading="lazy" decoding="async" alt="">
      </div>
      <div class="orbit__track" aria-hidden="true"></div>
      <div class="orbit__title wrap">
        <p class="show__kicker">Full-stack web · 2025</p>
        ${raw(`<${H} id="show-nasa" data-vt-title="nasa" class="show__name">`)}<a href="${url("work/nasa/")}">NASA <em>Space Explorer</em></a>${raw(`</${H}>`)}
        <a class="epic" href="${epic}" data-epic>Inspect Earth ${raw(icon("arrow-ne"))}</a>
      </div>
      <p class="credit">NASA EPIC · DSCOVR<br>6 July 2015 · 11:01 UTC</p>
    </div>
    <dialog class="exposure" aria-label="Original NASA EPIC image">
      <button class="return-orbit" type="button" autofocus>← Back to orbit</button>
      <div class="exposure__disc" role="group" aria-label="Pan the enlarged photograph using arrow keys" tabindex="-1">
        <img src="${epic}" width="1080" height="1080" loading="lazy" alt="Earth above Africa, Europe and the Indian Ocean, photographed by NASA’s EPIC camera aboard DSCOVR">
      </div>
      <div class="exposure__note">
        <p>DSCOVR &nbsp; / &nbsp; EPIC</p>
        <h4>Earth</h4>
        <p class="observation" aria-live="polite">6 July 2015 · 11:01 UTC</p>
        <p class="pan-help" hidden>Pan by dragging or using arrow keys.</p>
        <button class="magnify" aria-pressed="false" type="button">Zoom in</button>
        <a href="https://epic.gsfc.nasa.gov/archive/natural/2015/07/06/jpg/epic_1b_20150706111135.jpg">Original exposure ↗</a>
      </div>
    </dialog>
    <div class="wrap mission">
      <div class="show__screen" data-vt="nasa">${img(p.stage.main,{alt:p.stage.alt,sizes:"(min-width:960px) 57vw,92vw"})}</div>
      <div class="mission__notes">
        <h4>Five NASA APIs.<br>One explorer.</h4>
        <p>Browse EPIC Earth images, Mars rover photos, near-Earth objects, Astronomy Picture of the Day and NASA’s media library.</p>
        <p>My Express server validates React requests and handles API errors.</p>
        ${go(p)}
        <p class="caption">Demo retired · Source available</p>
      </div>
    </div>
</article>`;
}

const builders = { vesta, oddlings, savetheplanet, nasa };

export function showcase(p, { headingLevel = 3 } = {}) {
  return builders[p.slug](p, `h${headingLevel}`);
}
