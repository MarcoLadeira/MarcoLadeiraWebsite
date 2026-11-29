import { html } from "../lib/html.mjs";
import { url } from "../data/site.mjs";

// Four areas of work, each anchored to the places it can be seen.
export const capabilities = [
  {
    title: "Enterprise software engineering",
    text: "C# and .NET services for regulated financial software, including event-driven back ends where state is rebuilt from history and nothing may happen twice.",
    seen: [["Fenergo", "work/fenergo/"]],
  },
  {
    title: "AI systems and developer tooling",
    text: "Language models built into real workflows with a person in control, and a coding workspace that makes AI agents visible, stoppable and costed.",
    seen: [["Fenergo", "work/fenergo/"], ["Vesta", "work/vesta/"]],
  },
  {
    title: "Full-stack and product development",
    text: "React and TypeScript front ends, Python and Node back ends, and desktop apps, taken from a blank page to something people can use.",
    seen: [["ONE Oddlings", "work/oddlings/"], ["Vesta", "work/vesta/"]],
  },
  {
    title: "Engineering quality and collaboration",
    text: "Testing at several layers, checkers that verify generated content, and leading a team from a broad brief to a working demo.",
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
