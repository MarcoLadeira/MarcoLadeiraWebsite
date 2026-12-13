import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { img, clip } from "./media.mjs";
import { icon } from "./icons.mjs";

/**
 * Each project gets its own stage inside one system:
 * - window: a dark product window at full scale (Vesta)
 * - play:   desktop and phone on the game's own warm paper (ONE Oddlings)
 * - duo:    the product screen and the team who built it (SaveThePlanet)
 *
 * `size` sets the responsive `sizes` hints: "feature" (homepage/work rows, ~8 of 12 columns)
 * or "hero" (case-study header, full content width).
 */
export function stage(p, { size = "feature", eager = false } = {}) {
  // A case study can open on its own pair of images (stage.hero) so it doesn't repeat the homepage.
  const s = size === "hero" && p.stage.hero ? { ...p.stage, ...p.stage.hero } : p.stage;
  const full = size === "hero" ? "(min-width: 1500px) 1380px, 94vw" : "(min-width: 1500px) 820px, (min-width: 960px) 52vw, 90vw";
  switch (s.kind) {
    case "window":
      return html`<div class="stage stage--window${size === "hero" ? "" : " stage--lift"}" data-reveal="media">
  <div class="stage__window">${img(s.main, { alt: s.alt, sizes: full, eager })}</div>
</div>`;
    case "play":
      return html`<div class="stage stage--play" data-reveal="media">
  <div class="stage__desk">${img(s.main, { alt: s.alt, sizes: size === "hero" ? "(min-width: 1500px) 1100px, (min-width: 700px) 72vw, 88vw" : "(min-width: 960px) 40vw, (min-width: 700px) 70vw, 88vw", eager })}</div>
  <div class="stage__phone">${img(s.phone, { alt: s.phoneAlt, sizes: size === "hero" ? "(min-width: 1500px) 290px, 20vw" : "(min-width: 960px) 12vw, 20vw" })}</div>
</div>`;
    case "recording":
      // The case study opens on the recording itself, so the homepage clip carries straight into it.
      return html`<div class="stage stage--recording">${clip({ ...p.recording, caption: s.caption || p.recording.caption }, { label: s.label })}</div>`;
    case "duo":
      return html`<div class="stage stage--duo" data-reveal="media">
  <div class="stage__window">${img(s.main, { alt: s.alt, sizes: size === "hero" ? "(min-width: 1500px) 1160px, (min-width: 700px) 80vw, 94vw" : "(min-width: 960px) 47vw, (min-width: 700px) 76vw, 94vw", eager })}</div>
  <figure class="stage__photo">${img(s.photo, { alt: s.photoAlt, sizes: "(min-width: 700px) 30vw, 336px" })}<figcaption class="caption">${s.photoCaption}</figcaption></figure>
</div>`;
    default:
      return "";
  }
}

/** One project as a full-width row. The heading link stretches over the whole row. */
export function projectRow(p, i, { headingLevel = 3, eager = false } = {}) {
  const H = `h${headingLevel}`;
  return html`<article class="project project--${p.slug}" aria-labelledby="p-${p.slug}">
  <div class="project__text">
    <p class="project__meta"><span class="project__index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${p.category}</p>
    ${raw(`<${H} class="project__name" id="p-${p.slug}">`)}<a class="project__link" href="${url(`work/${p.slug}/`)}">${p.name}</a>${raw(`</${H}>`)}
    <p class="project__card">${p.card}</p>
    <dl class="project__facts">
      <div><dt>Role</dt><dd>${p.role}</dd></div>
      <div><dt>Status</dt><dd>${p.status}</dd></div>
    </dl>
    <p class="project__go" aria-hidden="true">Case study ${raw(icon("arrow-right"))}</p>
  </div>
  <div class="project__media">${stage(p, { eager })}</div>
</article>`;
}

/** A compact index row for the work page: title, what it is, role, year and a thumbnail. */
export function indexRow({ href, name, kind, sub, role, year, status, thumb, thumbAlt, tile }) {
  const slug = href.split("/")[1];
  return html`<li class="index__row">
  <a class="index__link" href="${url(href)}">
    <span class="index__name" data-vt-title="${slug}">${name}</span>
    <span class="index__kind">${kind}<span class="visually-hidden">, </span><span class="index__sub">${sub}</span></span>
    <span class="index__role">${role}</span>
    <span class="index__year">${year}<span class="visually-hidden">, </span><span class="index__sub">${status}</span></span>
    ${thumb ? html`<span class="index__thumb" data-vt="${slug}">${img(thumb, { alt: thumbAlt, sizes: "(min-width: 900px) 240px, 40vw" })}</span>` : html`<span data-vt="${slug}" class="index__thumb index__thumb--type" aria-hidden="true"><span>${tile[0]}</span><span>${tile[1]}</span></span>`}
  </a>
</li>`;
}
