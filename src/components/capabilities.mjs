import { html } from "../lib/html.mjs";
import { url } from "../data/site.mjs";

// Four areas of work, each anchored to the places it can be seen.
export const capabilities = [
  {
    title: "Enterprise software engineering",
    text: "Event-driven services for financial software.",
    seen: [["Fenergo", "work/fenergo/"]],
  },
  {
    title: "AI systems and developer tooling",
    text: "Model routing, spending limits and cancellation.",
    seen: [["Fenergo", "work/fenergo/"], ["Vesta", "work/vesta/"]],
  },
  {
    title: "Full-stack and product development",
    text: "React, TypeScript and Python across web and desktop.",
    seen: [["ONE Oddlings", "work/oddlings/"], ["Vesta", "work/vesta/"]],
  },
  {
    title: "Engineering quality and collaboration",
    text: "Puzzle verification and leading a four-person hackathon team.",
    seen: [["SaveThePlanet", "work/savetheplanet/"], ["ONE Oddlings", "work/oddlings/"]],
  },
];

export function capabilityGrid({ headingLevel = 3 } = {}) {
  const H = `h${headingLevel}`;
  return html`<ul class="caps">
  ${capabilities.map(
    (c) => html`<li class="caps__item" data-reveal>
    ${html([`<${H} class="caps__title">`])}${c.title}${html([`</${H}>`])}
    <p class="caps__text">${c.text}</p>
    <p class="caps__seen">Seen in ${c.seen.map(([l, h], j) => html`${j ? ", " : ""}<a href="${url(h)}">${l}</a>`)}</p>
  </li>`
  )}
</ul>`;
}
