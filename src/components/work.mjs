import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { img } from "./media.mjs";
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
  const s = p.stage;
  const full = size === "hero" ? "(min-width: 1500px) 1380px, 94vw" : "(min-width: 1500px) 900px, (min-width: 900px) 62vw, 94vw";
  switch (s.kind) {
    case "window":
      return html`<div class="stage stage--window" data-reveal="media">
  <div class="stage__window">${img(s.main, { alt: s.alt, sizes: full, eager })}</div>
</div>`;
    case "play":
      return html`<div class="stage stage--play" data-reveal="media">
  <div class="stage__desk">${img(s.main, { alt: s.alt, sizes: size === "hero" ? "(min-width: 1500px) 1100px, 76vw" : "(min-width: 900px) 50vw, 78vw", eager })}</div>
  <div class="stage__phone">${img(s.phone, { alt: s.phoneAlt, sizes: size === "hero" ? "(min-width: 900px) 300px, 30vw" : "(min-width: 900px) 15vw, 28vw" })}</div>
</div>`;
    case "duo":
      return html`<div class="stage stage--duo" data-reveal="media">
  <div class="stage__window">${img(s.main, { alt: s.alt, sizes: size === "hero" ? "(min-width: 1500px) 1000px, (min-width: 900px) 70vw, 94vw" : "(min-width: 900px) 52vw, 94vw", eager })}</div>
  <figure class="stage__photo">${img(s.photo, { alt: s.photoAlt, sizes: "(min-width: 900px) 360px, 60vw" })}<figcaption class="caption">${s.photoCaption}</figcaption></figure>
</div>`;
    default:
      return "";
  }
}

/** One project as a full-width row. The heading link stretches over the whole row. */
export function projectRow(p, i, { headingLevel = 3, eager = false } = {}) {
  const H = `h${headingLevel}`;
  return html`<article class="project project--${p.slug}" aria-labelledby="p-${p.slug}">
  <div class="project__media">${stage(p, { eager })}</div>
  <div class="project__text">
    <p class="project__index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</p>
    ${raw(`<${H} class="project__name" id="p-${p.slug}">`)}<a class="project__link" href="${url(`work/${p.slug}/`)}">${p.name}</a>${raw(`</${H}>`)}
    <p class="project__meta">${p.category} · <span class="status">${p.status}</span></p>
    <p class="project__card">${p.card}</p>
    <p class="project__role">${p.role}</p>
    <p class="project__go" aria-hidden="true">Case study ${raw(icon("arrow-right"))}</p>
  </div>
</article>`;
}
