import { html, raw, md } from "../lib/html.mjs";
import { layout } from "../lib/layout.mjs";
import { site, url, absUrl } from "../data/site.mjs";
import { projects, archive } from "../data/projects.mjs";
import { fenergo } from "../data/experience.mjs";
import { stage, indexRow } from "../components/work.mjs";
import { progression } from "../components/progression.mjs";
import { shot, clip, mediaInfo, img } from "../components/media.mjs";
import { icon } from "../components/icons.mjs";

/* ------------------------------------------------------------------ Work index */

export function workIndex() {
  const body = html`
<section class="page-head">
  <div class="wrap">
    <h1 class="page-head__title">Work</h1>
    <p class="page-head__lede">Professional work at Fenergo, two products of my own, and a hackathon team I led.</p>
  </div>
</section>

<section class="section section--first" aria-labelledby="index-title">
  <div class="wrap">
    <h2 class="visually-hidden" id="index-title">All work</h2>
    <ol class="index">
      ${indexRow({ href: "work/fenergo/", name: "Engineering at Fenergo", kind: "Professional", sub: "Three engineering teams", role: "Graduate, then Associate Software Engineer", year: "Sep 2025 – now", status: "Current", tile: ["Graduate", "→ Associate"] })}
      ${projects.map((p) => indexRow({ href: `work/${p.slug}/`, name: p.name, kind: p.kind, sub: p.category, role: p.roleShort || p.role, year: p.year, status: p.status, thumb: p.stage.main, thumbAlt: p.stage.alt }))}
    </ol>
  </div>
</section>

<section class="section section--tight section--after-index" id="earlier" aria-labelledby="earlier-title">
  <div class="wrap">
    <h2 class="section__label" id="earlier-title">Earlier work</h2>
    <ul class="archive">
      ${archive.map(
        (a) => html`<li class="archive__item" data-reveal>
        <p class="archive__meta">${a.kind} · ${a.year}</p>
        <h3 class="archive__name">${a.name}</h3>
        <p class="archive__text">${a.text}</p>
        <p>${a.links.map(([l, h]) => html`<a class="link" href="${h}" rel="noopener">${l} ${raw(icon("arrow-ne"))}<span class="visually-hidden"> for ${a.name}</span></a>`)}</p>
      </li>`
      )}
    </ul>
    <p class="archive__note">Also on this site: <a href="${url("writing/")}">writing</a> and a small <a href="${url("lab/")}">capacity-planning experiment</a>.</p>
  </div>
</section>`;
  return layout({
    path: "work/",
    section: "work/",
    title: "Work",
    description: "Work by Marco Ladeira: engineering at Fenergo, the Vesta AI coding workspace, the ONE Oddlings puzzle game and the SaveThePlanet hackathon prototype.",
    body,
  });
}

/* ------------------------------------------------------------------ Case studies */

const H2 = (b) => html`<h2 class="block__title" id="h-${b.id}">${b.h}</h2>`;

function block(b, p) {
  switch (b.t) {
    case "text":
      return html`<section class="block block--text" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}<div class="prose">${b.body.map((x) => html`<p>${md(x)}</p>`)}</div></section>`;
    case "features":
      return html`<section class="block block--features" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  <div class="features">${b.items.map(
    (f, i) => {
      const narrow = mediaInfo(f.key).w / mediaInfo(f.key).h < 1;
      return html`<div class="feature${narrow ? " feature--narrow" : ""}">
    ${shot(f.key, { alt: f.alt || `${p.name}: ${f.title}`, sizes: narrow ? "(min-width: 700px) 360px, 90vw" : "(min-width: 1500px) 1000px, (min-width: 1100px) 66vw, 94vw" })}
    <div class="feature__text"><h3 class="feature__title">${f.title}</h3><p>${f.body}</p></div>
  </div>`;
    }
  )}</div>
  ${b.note ? html`<p class="block__note">${b.note}</p>` : ""}
</section>`;
    case "challenge":
      return html`<section class="block block--challenge" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}<div class="prose"><p>${md(b.body)}</p></div>
  ${b.steps ? html`<figure class="path"><figcaption class="path__title">${b.stepsTitle}</figcaption><ol class="path__steps" data-reveal="list">${b.steps.map(([n, d]) => html`<li class="path__step"><span class="path__name">${n}</span><span class="path__text">${d}</span></li>`)}</ol></figure>` : ""}
  ${b.code ? html`<figure class="code"><figcaption>${b.code.label}</figcaption><pre tabindex="0" aria-label="${b.code.label}"><code class="lang-${b.code.lang}">${b.code.text}</code></pre></figure>` : ""}
</section>`;
    case "decisions":
      return html`<section class="block block--decisions" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  <div class="table-scroll" tabindex="0" role="region" aria-label="${b.h}: table">
    <table class="decisions"><thead><tr><th scope="col">Decision</th><th scope="col">Chose</th><th scope="col">Instead of</th><th scope="col">Trade-off</th></tr></thead>
    <tbody>${b.rows.map(([a, c, d, e]) => html`<tr><th scope="row">${a}</th><td data-label="Chose">${c}</td><td data-label="Instead of">${d}</td><td data-label="Trade-off">${e}</td></tr>`)}</tbody></table>
  </div>
</section>`;
    case "notes":
      return html`<section class="block block--notes" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}<div class="prose prose--small">${b.body.map((x) => html`<p>${md(x)}</p>`)}</div></section>`;
    case "status":
      return html`<section class="block block--status" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  <div class="prose"><p>${md(b.body)}</p></div>
  ${b.links.length ? html`<ul class="link-list">${b.links.map(([l, h]) => html`<li><a class="link" href="${h}" rel="noopener">${l} ${raw(icon("arrow-ne"))}</a></li>`)}</ul>` : ""}
</section>`;
    case "lessons":
      return html`<section class="block block--lessons" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}<ol class="lessons">${b.items.map((x) => html`<li>${md(x)}</li>`)}</ol></section>`;
    case "video":
      return html`<section class="block block--wide" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}${clip(b, { label: b.label })}</section>`;
    case "media":
      return html`<section class="block block--media" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  ${b.body ? html`<div class="prose">${b.body.map((x) => html`<p>${md(x)}</p>`)}</div>` : ""}
  ${shot(b.key, { alt: b.alt, caption: b.caption, sizes: "(min-width: 1100px) 1000px, 94vw" })}
</section>`;
    case "gallery":
      return html`<section class="block block--wide" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  <div class="gallery">${b.items.map((m) => shot(m.key, { alt: m.alt, caption: m.caption, sizes: "(min-width: 1100px) 560px, 94vw" }))}</div>
</section>`;
    case "flow":
      return html`<section class="block block--flow" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  ${b.intro ? html`<p class="block__intro">${b.intro}</p>` : ""}
  <ol class="flow">${b.steps.map(([n, d], i) => html`<li class="flow__step" data-reveal><span class="flow__num" aria-hidden="true">${i + 1}</span><span class="flow__name">${n}</span><span class="flow__text">${d}</span></li>`)}</ol>
</section>`;
    case "role":
      return html`<section class="block block--role" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  ${b.intro ? html`<div class="prose"><p>${b.intro}</p></div>` : ""}
  <dl class="role">${b.items.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
</section>`;
    case "provenance":
      return html`<section class="block block--provenance" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  ${b.intro ? html`<p class="block__intro">${b.intro}</p>` : ""}
  <dl class="provenance">${b.items.map(([k, v]) => html`<div class="provenance__row provenance__row--${k.toLowerCase()}"><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
</section>`;
    case "demo":
      return html`<section class="block block--demo" id="${b.id}" aria-labelledby="h-${b.id}">${H2(b)}
  <div class="prose"><p>A simplified version of the game's board rules, with plain shapes instead of the characters. Each board starts broken. The checker, a direct port of the game's independent verifier, counts the swaps that would fix it and judges yours. Tap or press two pieces to swap them.</p></div>
  <p class="vf-fallback" data-vf-fallback>This interactive demo needs JavaScript.</p>
  <div class="vf" data-verifier hidden>
    <p class="vf__goal" data-vf-goal></p>
    <div class="vf__board" data-vf-board role="group" aria-label="Puzzle board, three by three"></div>
    <p class="vf__out" data-vf-out></p>
    <p class="visually-hidden" role="status" aria-live="polite" data-vf-status></p>
    <div class="vf__actions"><button class="button button--small" type="button" data-vf-hint>Show a fix</button><button class="button button--small" type="button" data-vf-next>Next goal ${raw(icon("arrow-right"))}</button></div>
  </div>
</section>`;
    default:
      throw new Error(`Unknown block type ${b.t}`);
  }
}

export function caseStudy(p, index) {
  const next = projects[(index + 1) % projects.length];
  const toc = p.blocks.filter((b) => b.id && b.h).map((b) => [b.id, b.h]);
  const hasDemo = p.blocks.some((b) => b.t === "demo");
  const body = html`
<article class="case case--${p.slug}">
  <header class="case__head">
    <div class="wrap">
      <p class="crumb"><a href="${url("work/")}">Work</a> <span aria-hidden="true">/</span> ${p.kind}</p>
      <h1 class="case__title">${p.name}</h1>
      <p class="case__lede">${p.lede}</p>
    </div>
    <div class="case__stage case__stage--${p.stage.hero?.kind || p.stage.kind}"><div class="wrap">${stage(p, { size: "hero", eager: true })}</div></div>
    <div class="wrap">
      <dl class="glance">
        ${p.glance.map(([k, v]) => html`<div class="glance__item"><dt>${k}</dt><dd>${v}</dd></div>`)}
      </dl>
      <p class="glance__meta"><span>${p.year}</span><span aria-hidden="true"> · </span><span>${p.stack.join(", ")}</span></p>
    </div>
  </header>

  <div class="wrap case__body">
    <nav class="toc" aria-label="On this page">
      <p class="toc__title">On this page</p>
      <ol>${toc.map(([id, l]) => html`<li><a href="#${id}">${l}</a></li>`)}</ol>
    </nav>
    <div class="case__content">
      ${p.blocks.map((b) => block(b, p))}
    </div>
  </div>

  <nav class="next" aria-label="Next case study">
    <div class="wrap">
      <a href="${url(`work/${next.slug}/`)}" class="next__link">
        <span class="next__label">Next case study</span>
        <span class="next__preview evidence--${next.slug}" data-vt="${next.slug}" aria-hidden="true">${img(next.stage.main,{decorative:true,sizes:"(min-width:960px) 42vw, 90vw"})}</span>
        <span class="next__name" data-vt-title="${next.slug}">${next.name} ${raw(icon("arrow-right"))}</span>
      </a>
    </div>
  </nav>
</article>`;

  return layout({
    path: `work/${p.slug}/`,
    section: "work/",
    title: `${p.name} — case study`,
    description: p.lede,
    body,
    ogImage: `assets/img/og/${p.slug}.png`,
    ogAlt: `${p.name}: ${p.category}, ${p.status.toLowerCase()}. Case study by ${site.name}.`,
    ogType: "article",
    scripts: hasDemo ? ["assets/js/verifier.js"] : [],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: p.name,
        description: p.lede,
        ...(p.team === "Solo"
          ? { author: { "@type": "Person", name: site.name, url: absUrl("") } }
          : { contributor: { "@type": "Person", name: site.name, url: absUrl(""), roleName: p.role } }),
        url: absUrl(`work/${p.slug}/`),
        keywords: p.stack.join(", "),
      },
      breadcrumb(p.name, `work/${p.slug}/`),
    ],
  });
}

const breadcrumb = (name, path) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Work", item: absUrl("work/") },
    { "@type": "ListItem", position: 2, name, item: absUrl(path) },
  ],
});

/* ------------------------------------------------------------------ Fenergo */

export function fenergoPage() {
  const ai = fenergo.teams.find((t) => t.id === "ai");
  const body = html`
<article class="case case--fenergo">
  <header class="case__head">
    <div class="wrap">
      <p class="crumb"><a href="${url("work/")}">Work</a> <span aria-hidden="true">/</span> Professional</p>
      <h1 class="case__title">Engineering at Fenergo</h1>
      <p class="case__lede">Across three teams I’ve built event-driven services, helped take an AI application to beta and shipped product features. A year after joining as a graduate, I became an Associate Software Engineer.</p>
    </div>
    <div class="case__stage case__stage--prog" id="journey">
      <div class="wrap">
        <h2 class="visually-hidden">Titles and teams</h2>
        ${progression({ headingLevel: 3, teams: false })}
        <ol class="fen-map" aria-label="Teams, in order">
          ${fenergo.teams.map((t) => html`<li class="fen-map__item${t.status === "current" ? " is-current" : ""}"><a href="#${({ platform: "platform", ai: "ai-initiative", current: "now" })[t.id]}"><span class="fen-map__when">${t.when}</span><span class="fen-map__name">${t.name}</span></a></li>`)}
        </ol>
        <p class="block__note">The examples below use a fictional cinema to explain engineering decisions. All data stays in this tab.</p>
      </div>
    </div>
  </header>

  <div data-studio></div>
  <div class="wrap case__body">
    <nav class="toc" aria-label="On this page">
      <p class="toc__title">On this page</p>
      <ol>
        <li><a href="#platform">Starting as a graduate</a></li>
        <li><a href="#ai-initiative">The AI initiative</a></li>
        <li><a href="#now">Now</a></li>
      </ol>
    </nav>
    <div class="case__content">
      <section class="block block--text" id="platform" aria-labelledby="h-platform">
        <p class="block__kicker">${fenergo.teams[0].when}</p>
        <h2 class="block__title" id="h-platform">Starting as a graduate</h2>
        <div class="fen-sec">
          <div class="prose">
            <p>${fenergo.about} My first team built event-driven C# and .NET services for the platform. Senior engineers, QA specialists and product owners helped me understand the rules those services had to enforce.</p>
            <p>Alongside that work, I built an MCP server and tools on a project led by a VP of Engineering. We showed the CTO how an AI assistant could use those tools.</p>
          </div>
          <dl class="fen-sec__aside"><dt>Stack</dt><dd><ul>${fenergo.teams[0].skills.map((k) => html`<li>${k}</li>`)}</ul></dd></dl>
        </div>
      </section>

      <section class="block block--text" id="ai-initiative" aria-labelledby="h-ai">
        <p class="block__kicker">${ai.when} · completed</p>
        <h2 class="block__title" id="h-ai">The AI initiative, under the CTO</h2>
        <div class="fen-sec">
          <div class="prose">
            <p>I was one of three engineers on the initiative. I worked across the front end and back end of an enterprise AI application and demonstrated it live to the CTO and executive team every week.</p>
            <p>We also used Claude and other coding assistants to test how well they supported enterprise development. When the application reached beta, the CTO presented it at Fenergo’s client council. That completed our assignment.</p>
          </div>
          <dl class="fen-sec__aside"><dt>Stack</dt><dd><ul>${fenergo.teams[1].skills.map((k) => html`<li>${k}</li>`)}</ul></dd></dl>
        </div>
      </section>

      <section class="block block--text" id="now" aria-labelledby="h-now">
        <p class="block__kicker">${fenergo.teams[2].when} · current</p>
        <h2 class="block__title" id="h-now">Now</h2>
        <div class="fen-sec">
          <div class="prose">
            <p>I develop features in C# and React, integrate APIs and review pull requests. When issues reach production, I help diagnose and fix them. I also work on AI adoption across Fenergo.</p>
            <p>I was promoted in September 2026. My performance review rating was <em>Exceeding</em>.</p>
          </div>
          <dl class="fen-sec__aside"><dt>Stack</dt><dd><ul>${fenergo.teams[2].skills.map((k) => html`<li>${k}</li>`)}</ul></dd></dl>
        </div>
      </section>

    </div>
  </div>

  <nav class="next" aria-label="More">
    <div class="wrap">
      <a href="${url("experience/")}" class="link">Full career, education and training ${raw(icon("arrow-right"))}</a>
      <a href="${url("work/vesta/")}" class="next__link">
        <span class="next__label">Independent work</span>
        <span class="next__preview evidence--vesta" data-vt="vesta" aria-hidden="true">${img("vesta/running",{decorative:true,sizes:"(min-width:960px) 42vw, 90vw"})}</span>
        <span class="next__name" data-vt-title="vesta">Vesta ${raw(icon("arrow-right"))}</span>
      </a>
    </div>
  </nav>
</article>`;
  return layout({
    path: "work/fenergo/",
    section: "work/",
    title: "Engineering at Fenergo",
    description: "Marco Ladeira at Fenergo: Graduate to Associate Software Engineer, across three engineering teams, including a completed AI initiative that delivered an enterprise application to beta.",
    body,
    ogImage: "assets/img/og/fenergo.png",
    ogAlt: "Engineering at Fenergo: Marco Ladeira, Graduate to Associate Software Engineer across three engineering teams.",
    ogType: "article",
    jsonLd: [breadcrumb("Engineering at Fenergo", "work/fenergo/")],
  });
}
