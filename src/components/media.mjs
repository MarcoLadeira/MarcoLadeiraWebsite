import { html, raw } from "../lib/html.mjs";
import { url } from "../data/site.mjs";
import { icon } from "./icons.mjs";
import { readFileSync } from "node:fs";

const media = JSON.parse(readFileSync(new URL("../data/media.json", import.meta.url), "utf8"));

/** The media entry for a key, or a build error (so a typo can never ship a broken image). */
export function mediaInfo(key) {
  const m = media[key];
  if (!m) throw new Error(`Unknown media key: ${key}`);
  return m;
}

/** The variant to use as `src` and to preload: the smallest one at least `min` px wide. */
export function srcFor(key, min = 1200) {
  const m = mediaInfo(key);
  return (m.variants.find((v) => v.w >= min) || m.variants[m.variants.length - 1]).src;
}

/**
 * Responsive <img> for a prepared capture.
 * @param {string} key  e.g. "vesta/running"
 * @param {object} o
 * @param {string} o.alt
 * @param {string} [o.sizes]
 * @param {boolean} [o.eager]
 * @param {string} [o.className]
 */
export function img(key, { alt, sizes = "100vw", eager = false, className = "", decorative = false } = {}) {
  if (!alt && !decorative) throw new Error(`Missing alt text for ${key}`);
  const m = mediaInfo(key);
  const largest = m.variants[m.variants.length - 1];
  const srcset = m.variants.map((v) => `${url(v.src)} ${v.w}w`).join(", ");
  return html`<img class="${className}" src="${url(srcFor(key))}" srcset="${srcset}" sizes="${sizes}" width="${largest.w}" height="${largest.h}" alt="${decorative ? "" : alt}" ${raw(eager ? 'fetchpriority="high"' : 'loading="lazy"')} decoding="async">`;
}

/** A framed screenshot with an optional caption. frame: "window" | "phone" | "photo" */
export function shot(key, { alt, caption, sizes, frame = "window", className = "", eager = false } = {}) {
  return html`<figure class="shot shot--${frame} ${className}" data-reveal="media">
  <div class="shot__frame">${img(key, { alt, sizes, eager })}</div>
  ${caption ? html`<figcaption class="caption">${caption}</figcaption>` : ""}
</figure>`;
}

/** A recorded clip. Never autoplays with sound; the play button and controls are always available. */
export function clip(v, { label }) {
  const poster = srcFor(v.poster, 1280);
  return html`<figure class="clip" data-reveal="media">
  <div class="clip__frame">
    <video class="clip__video" src="${url(v.src)}" poster="${url(poster)}" width="${v.width}" height="${v.height}" muted playsinline loop preload="none" controls aria-label="${label}" data-clip></video>
  </div>
  <figcaption class="caption">${v.caption}</figcaption>
  <button class="clip__toggle" type="button" hidden data-clip-toggle><span class="clip__icon clip__icon--pause">${raw(icon("pause"))}</span><span class="clip__icon clip__icon--play">${raw(icon("play"))}</span><span class="clip__label">Pause</span></button>
</figure>`;
}
