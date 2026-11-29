import { html, raw } from "../lib/html.mjs";
import { site, url } from "../data/site.mjs";
import { icon } from "./icons.mjs";

/** The email address, as one large link, with a copy button that appears once JS is running. */
export function emailBlock({ large = true } = {}) {
  return html`<div class="email${large ? " email--large" : ""}">
  <a class="email__address" href="mailto:${site.email}">${site.email}</a>
  <button class="email__copy" type="button" data-copy="${site.email}" hidden>
    <span class="email__copy-icon" aria-hidden="true">${raw(icon("copy"))}</span><span class="email__copy-label">Copy</span>
  </button>
  <span class="visually-hidden" role="status" aria-live="polite" data-copy-status></span>
</div>`;
}

export function elsewhere() {
  return html`<ul class="elsewhere">
  <li><a href="${site.linkedin}" rel="me noopener"><span>LinkedIn</span><span class="elsewhere__handle">in/marco-ladeira</span>${raw(icon("arrow-ne"))}</a></li>
  <li><a href="${site.github}" rel="me noopener"><span>GitHub</span><span class="elsewhere__handle">MarcoLadeira</span>${raw(icon("arrow-ne"))}</a></li>
  <li><a href="${url(site.cv)}" download><span>CV</span><span class="elsewhere__handle">PDF, one page</span>${raw(icon("download"))}</a></li>
</ul>`;
}
