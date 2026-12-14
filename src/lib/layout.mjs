import { html, raw } from "./html.mjs";
import { site, nav, secondary, url, absUrl } from "../data/site.mjs";
import { studio } from "../components/studio.mjs";
import { explorer } from "../components/explorer.mjs";
import { icon } from "../components/icons.mjs";
import { srcFor } from "../components/media.mjs";

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Content-hashed query strings: a changed file always gets a new URL.
const ROOT = new URL("../../", import.meta.url);
const hashOf = (path) => createHash("sha256").update(readFileSync(new URL(path, ROOT), "utf8").replace(/\r\n/g, "\n")).digest("hex").slice(0, 10);
const v = (path) => url(`${path}?v=${hashOf(path)}`);

// Marks the document as script-capable before first paint, so reveal styles only ever apply
// when the script that undoes them is running. If site.js hasn't confirmed within 2.5 s
// (blocked, failed, very slow), the class is removed and everything is shown as-is.
const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");
try {
  if(document.currentScript.hasAttribute("data-title") && !location.hash &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    performance.getEntriesByType("navigation")[0]?.type==="navigate" &&
    !localStorage.getItem("ml:title:12")){
    localStorage.setItem("ml:title:12","seen");
    d.setAttribute("data-opening","");
    var skip=function(e){if(e.key==="Escape"||e.target?.closest?.(".title-cut[hidden]"))d.removeAttribute("data-opening")};
    document.addEventListener("keydown",skip);
    document.addEventListener("click",skip);
    setTimeout(function(){if(document.querySelector(".title-cut[hidden]"))d.removeAttribute("data-opening");document.removeEventListener("keydown",skip);document.removeEventListener("click",skip)},2200);
  }
} catch {}
setTimeout(function(){if(!d.hasAttribute("data-ready"))d.classList.remove("js")},2500)})();`;
const BOOT_HASH = createHash("sha256").update(BOOT_SCRIPT).digest("base64");
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${BOOT_HASH}'`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: absUrl(""),
    image: absUrl(srcFor("marco/portrait", 460)),
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.employer, url: site.employerUrl },
    address: { "@type": "PostalAddress", addressLocality: "Dublin", addressCountry: "IE" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Dundalk Institute of Technology" },
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin, site.github],
    knowsLanguage: ["en", "pt"],
    knowsAbout: ["Software engineering", "C#", ".NET", "TypeScript", "React", "Python", "LLM integration", "Event-driven architecture"],
  };
}

const chapters = [
  ["hero-name","Intro"], ["fen-title","Fenergo"], ["show-vesta","Vesta"],
  ["show-oddlings","ONE Oddlings"], ["show-savetheplanet","SaveThePlanet"],
  ["show-nasa","NASA"], ["caps-title","Skills"], ["mechanism-title","Under the hood"],
  ["contact-title","Contact"]
];

const wordmark = (cls = "wordmark") => html`<span class="${cls}" aria-hidden="true">${site.wordmark}</span>`;

/**
 * Wrap page content in the full document.
 * @param {object} p
 * @param {string} p.path      site-relative path, e.g. "work/vesta/"
 * @param {string} p.title     page title (without the site name)
 * @param {string} p.description
 * @param {any}    p.body      html() result
 * @param {string} [p.section] nav item to mark current
 * @param {string} [p.ogImage] site-relative image path
 * @param {string} [p.ogType]
 * @param {object[]} [p.jsonLd]
 * @param {string[]} [p.scripts] extra site-relative scripts (module)
 * @param {boolean} [p.noindex]
 * @param {string} [p.bodyClass]
 * @param {string} [p.ogAlt]  alt text for the social image
 * @param {string[]} [p.preload] extra images to preload (srcset entries are not supported; pass the LCP src)
 */
export function layout(p) {
  const exhibits = p.path === "" || p.path === "work/fenergo/";
  const fullTitle = p.path === "" ? `${site.name} — ${site.role} at ${site.employer}, Dublin` : `${p.title} — ${site.name}`;
  const canonical = absUrl(p.path);
  const og = absUrl(p.ogImage || "assets/img/og/default.png");
  const ld = [...(p.jsonLd || [])];
  const current = (href) => (p.section && href.startsWith(p.section) ? raw(' aria-current="page"') : "");

  return `<!doctype html>
${html`<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${fullTitle}</title>
<meta name="description" content="${p.description}">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
${p.noindex ? raw('<meta name="robots" content="noindex">') : html`<link rel="canonical" href="${canonical}">`}
<style>@media (prefers-reduced-motion:no-preference) { @view-transition { navigation:auto; } }</style>
<meta name="author" content="${site.name}">
<meta property="og:type" content="${p.ogType || "website"}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${p.path === "" ? `${site.name} — ${site.role} at ${site.employer}` : `${p.title} — ${site.name}`}">
<meta property="og:description" content="${p.description}">
${p.noindex ? "" : html`<meta property="og:url" content="${canonical}">`}
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${p.ogAlt || `${site.name}: ${site.role} at ${site.employer}`}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${p.path === "" ? `${site.name} — ${site.role} at ${site.employer}` : `${p.title} — ${site.name}`}">
<meta name="twitter:description" content="${p.description}">
<meta name="twitter:image" content="${og}">
<meta name="theme-color" content="#f7f6f2">
<meta name="color-scheme" content="light">
<link rel="icon" href="${url("favicon.svg")}" type="image/svg+xml">
<link rel="icon" href="${url("favicon-32.png")}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${url("apple-touch-icon.png")}">
<link rel="manifest" href="${url("manifest.json")}">
<link rel="alternate" type="application/rss+xml" title="${site.name} — Writing" href="${url("feed.xml")}">
<link rel="preload" href="${url("assets/fonts/ml-display.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${url("assets/fonts/instrument-sans.woff2")}" as="font" type="font/woff2" crossorigin>
${(p.preload || []).map((src) => html`<link rel="preload" href="${url(src)}" as="image" fetchpriority="high">`)}
<script${p.path==="" ? " data-title" : ""}>${raw(BOOT_SCRIPT)}</script>
<link rel="stylesheet" href="${v("assets/css/site.css")}">
${p.path === "" ? html`<link rel="stylesheet" href="${v("assets/css/folio.css")}">` : ""}
<link rel="stylesheet" href="${v("assets/css/navigation.css")}">
${p.path==="" || p.path.startsWith("work/") ? html`<link rel="stylesheet" href="${v("assets/css/editions.css")}">` : ""}
${exhibits ? html`<link rel="stylesheet" href="${v("assets/css/studio.css")}">
<script type="module" src="${v("assets/js/studio.js")}"></script>` : ""}
<script type="module" src="${v("assets/js/site.js")}"></script>
${(p.scripts || []).map((s) => html`<script type="module" src="${v(s)}"></script>`)}
${ld.map((o) => html`<script type="application/ld+json">${raw(JSON.stringify(o).replace(/</g, "\\u003c"))}</script>`)}
</head>
<body class="${p.bodyClass || ""}">
<a class="skip" href="#main">Skip to content</a>
<header class="masthead" data-masthead>
  <div class="wrap masthead__inner">
    <a class="masthead__brand" href="${url("")}" aria-label="${site.name}, home">${wordmark()}</a>
    <span class="chapter-control">
      <span aria-hidden="true">Jump</span>
      <select class="chapters" aria-label="Jump to chapter">
        <option value="" disabled selected>Jump to chapter</option>
        ${chapters.map(([id,name],i)=>html`<option value="${id}">0${i} / ${name}</option>`)}
      </select>
    </span>
    <nav class="nav" aria-label="Main">
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
        <span class="nav__toggle-label">Menu</span>
        <span class="nav__toggle-bars" aria-hidden="true"><span></span><span></span></span>
      </button>
      <a class="nav__fallback" href="#site-links" aria-label="Menu"><span class="nav__toggle-label">Menu</span><span class="nav__toggle-bars" aria-hidden="true"><span></span><span></span></span></a>
    </nav>
  </div>
  ${explorer(current)}
</header>
<main id="main" tabindex="-1">
${p.body}
</main>
${exhibits ? html`<template id="studio-template">${studio()}</template>` : ""}
<footer class="footer">
  <div class="wrap footer__grid">
    <a class="footer__brand" href="${url("")}" aria-label="${site.name}, home">${wordmark("wordmark wordmark--footer")}</a>
    <nav class="footer__col footer__col--site" id="site-links" aria-label="Site">
      <p class="footer__head">Site</p>
      <ul>
        ${[...nav, ...secondary].map((n) => html`<li><a href="${url(n.href)}">${n.label}</a></li>`)}
      </ul>
    </nav>
    <div class="footer__col footer__col--elsewhere">
      <p class="footer__head">Elsewhere</p>
      <ul>
        <li><a href="mailto:${site.email}">Email</a></li>
        <li><a href="${site.linkedin}" rel="me noopener">LinkedIn ${raw(icon("arrow-ne"))}</a></li>
        <li><a href="${site.github}" rel="me noopener">GitHub ${raw(icon("arrow-ne"))}</a></li>
        <li><a href="${url(site.cv)}" download>CV (PDF)</a></li>
      </ul>
    </div>
    <div class="footer__meta">
      <p>${site.location}</p>
      <p>Updated <time datetime="${site.updated}">${site.updatedLabel}</time> · <a href="${url("feed.xml")}">RSS</a> · <a href="https://github.com/MarcoLadeira/MarcoLadeiraWebsite" rel="noopener">Source</a></p>
    </div>
  </div>
</footer>
</body>
</html>`}`;
}
