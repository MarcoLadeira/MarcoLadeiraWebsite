import { html, raw } from "../lib/html.mjs";
import { fenergo } from "../data/experience.mjs";

/**
 * Career progression at Fenergo: one continuous employment, shown as two tracks.
 * The title track (Graduate → Associate) and the team track (three assignments) are
 * deliberately separate, because the promotion and the team moves are separate facts.
 *
 * compact: homepage version (one line per team); full: experience / Fenergo pages.
 */
export function progression({ compact = false, headingLevel = 3 } = {}) {
  const H = `h${headingLevel}`;
  return html`<div class="prog${compact ? " prog--compact" : ""}">
  <ol class="prog__titles" aria-label="Job titles at Fenergo">
    ${fenergo.titles.map(
      (t) => html`<li class="prog__title${t.current ? " is-current" : ""}">
      <span class="prog__when">${t.period}</span>
      <span class="prog__name">${t.title}</span>
    </li>`
    )}
  </ol>
  <ol class="prog__teams" aria-label="Engineering teams at Fenergo, in order">
    ${fenergo.teams.map(
      (t, i) => html`<li class="prog__team prog__team--${t.status}">
      <p class="prog__step"><span class="prog__dot" aria-hidden="true"></span><span>${t.when}</span>${t.status === "current" ? html`<span class="prog__now">Current</span>` : t.status === "complete" ? html`<span class="prog__done">Completed</span>` : ""}</p>
      ${raw(`<${H} class="prog__team-name">`)}${String(i + 1).padStart(2, "0")} · ${t.name}${raw(`</${H}>`)}
      <p class="prog__summary">${compact ? t.short : t.summary}</p>
      ${compact ? "" : html`<ul class="prog__skills" aria-label="Skills">${t.skills.map((s) => html`<li>${s}</li>`)}</ul>`}
    </li>`
    )}
  </ol>
</div>`;
}
