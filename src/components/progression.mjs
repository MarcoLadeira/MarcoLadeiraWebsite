import { html, raw } from "../lib/html.mjs";
import { fenergo } from "../data/experience.mjs";

/**
 * Career at Fenergo: one continuous employment, shown as two separate tracks.
 * Titles (Graduate → Associate) and teams (platform → AI initiative → current) are
 * deliberately not aligned with each other, because the promotion and the team moves
 * are separate facts with separate dates.
 *
 * compact: homepage version (one short line per team); full: experience / Fenergo pages.
 */
const statusWord = { past: "", complete: "Completed", current: "Current" };

export function progression({ compact = false, headingLevel = 3, teams = true } = {}) {
  const H = `h${headingLevel}`;
  return html`<div class="prog${compact ? " prog--compact" : ""}">
  <div class="prog__track">
    <p class="prog__label">Title</p>
    <ol class="prog__titles" aria-label="Job titles at Fenergo">
      ${fenergo.titles.map(
        (t, i) => html`<li class="prog__title${t.current ? " is-current" : ""}">${i ? html`<span class="prog__arrow" aria-hidden="true">→</span>` : ""}<span class="prog__name">${t.title}</span> <span class="prog__when">${t.period}</span></li>`
      )}
    </ol>
  </div>
  ${teams ? html`<div class="prog__track">
    <p class="prog__label">Teams</p>
    <ol class="prog__teams" aria-label="Engineering teams at Fenergo, in order">
      ${fenergo.teams.map(
        (t) => html`<li class="prog__team prog__team--${t.status}">
        <p class="prog__step"><span class="prog__step-when">${t.when}</span>${statusWord[t.status] ? html`<span class="prog__status">${statusWord[t.status]}</span>` : ""}</p>
        ${raw(`<${H} class="prog__team-name">`)}${t.name}${raw(`</${H}>`)}
        <p class="prog__summary">${compact ? t.short : t.summary}</p>
        ${compact ? "" : html`<p class="prog__skills"><span class="visually-hidden">Skills: </span>${t.skills.join(" · ")}</p>`}
      </li>`
      )}
    </ol>
  </div>` : ""}
</div>`;
}
