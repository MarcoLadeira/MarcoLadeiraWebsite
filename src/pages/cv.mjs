import { html, raw } from "../lib/html.mjs";
import { site, absUrl } from "../data/site.mjs";
import { fenergo, otherRoles, education, training, languages } from "../data/experience.mjs";
import { readFileSync } from "node:fs";

// The CV is generated from the same data as the site, then printed to PDF by
// scripts/render-assets.py. Text stays real, selectable text in a single column
// so applicant-tracking systems read it in order. No phone number or referees.

const font = (f) => `url(data:font/woff2;base64,${readFileSync(new URL(`../../assets/fonts/${f}`, import.meta.url)).toString("base64")})`;
const FONTS = `
@font-face{font-family:"MLD";src:${font("ml-display.woff2")} format("woff2");font-weight:450 700;font-stretch:100% 125%}
@font-face{font-family:"Inst";src:${font("instrument-sans.woff2")} format("woff2");font-weight:400 700}`;

// CV wording for each team: shorter than the site, same facts.
const teamLine = {
  current: ["Current team (2026 – present)", "Full-stack product engineering (C#/.NET, TypeScript/React, AWS). Now on the AI-PDLC initiative, bringing AI tools into how Fenergo builds software."],
  ai: ["AI initiative under the CTO (from Jan 2026, for several months; completed)", "One of three engineers reporting to the CTO. Built an enterprise AI application full-stack with Claude ahead of company-wide adoption; demoed it live to the C-suite weekly. The CTO presented it at the client council."],
  platform: ["Domain engineering (Sep 2025 – Jan 2026)", "Core platform domains (event-driven C#/.NET, CQRS, EventStoreDB, DynamoDB). Built an MCP server and tools on a VP-led project, demoed to the CTO."],
};

const projects = [
  ["Vesta", "AI coding workspace · private alpha", "2026", "Sole developer of a desktop app and CLI (Python, PySide6, JavaScript) with cost-aware model routing, a live activity log, cancellation that ends the whole process tree, and spending limits."],
  ["ONE Oddlings", "browser puzzle game · in development", "2026", "Sole developer (TypeScript, React, Vite). Built a seeded board generator checked by an independent verifier, on-device adaptive difficulty, daily runs and streaks."],
  ["SaveThePlanet", "Hack the Climate 2026, Dublin", "Sep 2026", "Product Owner and Team Lead of a four-person team. A prototype that replays curtailment forecasts on recorded EirGrid data and plans charging for a simulated EV fleet, with every figure labelled by source."],
];

const skills = [
  ["Languages", "C#, TypeScript, JavaScript, Python, Java, SQL, Swift"],
  ["Frameworks", ".NET, React, Node.js, Vite, PySide6"],
  ["Cloud and data", "AWS, Docker, DynamoDB, EventStoreDB, PostgreSQL, SQLite"],
  ["AI", "LLM integration, agent workflows, model routing"],
  ["Quality", "Playwright, Vitest, pytest, CI with GitHub Actions and Azure DevOps"],
];

export function cvHtml() {
  const current = fenergo.teams.slice().reverse();
  return `<!doctype html>${html`<html lang="en-IE"><head><meta charset="utf-8"><title>Marco Ladeira — CV</title>
<meta name="author" content="${site.name}"><meta name="description" content="CV of ${site.name}, ${site.role} at ${site.employer}">
<style>${raw(FONTS)}
@page{size:A4;margin:13mm 15mm 12mm}
*{box-sizing:border-box}
body{margin:0;font:400 9pt/1.42 Inst,Arial,sans-serif;color:#17171a}
a{color:inherit;text-decoration:none}
header{display:grid;grid-template-columns:1fr auto;gap:2mm 10mm;align-items:end;padding-bottom:4mm;border-bottom:1pt solid #17171a}
h1{margin:0;font:600 23pt/1 MLD,Arial,sans-serif;font-stretch:112.5%;letter-spacing:.01em;text-transform:uppercase}
.role{margin:2mm 0 0;font-size:10.5pt;font-weight:500}
.contact{text-align:right;font-size:8.6pt;line-height:1.55;color:#3a3a40}
h2{font:600 8pt/1 Inst,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7a6440;margin:4.2mm 0 2mm;padding-bottom:1.2mm;border-bottom:.5pt solid #d6d2ca}
.summary{margin:3.5mm 0 0;font-size:9.6pt;line-height:1.48}
.aside { margin: 0 0 4px; color: #555; font-size: 9pt; }
.item{margin-bottom:2.6mm;break-inside:avoid}
.head{display:flex;justify-content:space-between;gap:4mm;align-items:baseline}
.item h3{margin:0;font:600 9.6pt/1.3 Inst,sans-serif}
.item h3 span{font-weight:400;color:#4a4a50}
.when{font-size:8.4pt;color:#4a4a50;white-space:nowrap;font-variant-numeric:tabular-nums}
.titles{margin:.6mm 0 0;color:#2a2a30}
.item p{margin:.7mm 0 0}
ul{margin:.8mm 0 0;padding-left:3.8mm}
li{margin:.6mm 0}
li b{font-weight:600}
.cols{display:grid;grid-template-columns:1.05fr 1fr;gap:0 9mm}
.plain{list-style:none;padding:0;margin:0}.plain li{margin:0 0 1.2mm}
.item--tight{margin-bottom:1.8mm}
.kv{display:grid;grid-template-columns:22mm 1fr;gap:.8mm 3mm;margin:0}
.kv dt{font-weight:600}.kv dd{margin:0}
.small{font-size:8.4pt;color:#4a4a50}
footer{margin-top:4mm;font-size:8pt;color:#4a4a50}
</style></head><body>
<header>
  <div><h1>${site.name}</h1><p class="role">${site.role}, ${site.employer}</p></div>
  <div class="contact">${site.location}<br><a href="mailto:${site.email}">${site.email}</a><br><a href="${site.linkedin}">linkedin.com/in/marco-ladeira</a> · <a href="${site.github}">github.com/MarcoLadeira</a><br><a href="${absUrl("")}">marcoladeira.github.io/MarcoLadeiraWebsite</a></div>
</header>
<p class="summary">Since joining Fenergo as a graduate in September 2025, I have worked in three teams, including a specialised AI team reporting to the CTO, where I demoed our application to the C-suite every week. Outside work, I build products of my own.</p>

<h2>Experience</h2>
<div class="item">
  <div class="head"><h3>${fenergo.org} <span>· ${fenergo.place}</span></h3><span class="when">Sep 2025 – present</span></div>
  <p class="titles">${fenergo.titles.slice().reverse().map((t, i) => html`${i ? " · " : ""}<b>${t.title}</b> (${t.period})`)}</p>
  <ul>${current.map((t) => html`<li><b>${teamLine[t.id][0]}:</b> ${teamLine[t.id][1]}</li>`)}<li><b>Outcomes:</b> promoted from Graduate to Associate a year after joining; rated Exceeding in my performance review.</li></ul>
</div>
${otherRoles.map((r) => html`<div class="item"><div class="head"><h3>${r.title} <span>· ${r.org}, ${r.place}</span></h3><span class="when">${r.period}</span></div><p>${r.summary}</p></div>`)}

<h2>Selected projects</h2>
<p class="aside">Vesta and ONE Oddlings are my own products, built with AI coding agents under my direction.</p>
${projects.map(([n, k, w, d]) => html`<div class="item"><div class="head"><h3>${n} <span>· ${k}</span></h3><span class="when">${w}</span></div><p>${d}</p></div>`)}

<div class="cols">
<div>
<h2>Education</h2>
${education.map((e) => html`<div class="item item--tight"><div class="head"><h3>${e.title}</h3><span class="when">${e.period}</span></div><p class="small">${e.org}${e.detail ? ` · ${e.detail}` : ""}${e.grade ? ` · ${e.grade}` : ""}</p></div>`)}
<h2>Training</h2>
<ul class="plain">${training.filter((t) => t.cv !== false).map((t) => html`<li>${t.title} <span class="small">· ${t.issuer}, ${t.date}</span></li>`)}</ul>
</div>
<div>
<h2>Skills</h2>
<dl class="kv">${skills.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>
<h2>Languages</h2>
<dl class="kv">${languages.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>
</div>
</div>
</body></html>`}`;
}

const dataUrl = (rel) => `data:image/webp;base64,${readFileSync(new URL(`../../${rel}`, import.meta.url)).toString("base64")}`;

/** Social preview card, 1200×630. `image` (site-relative) adds a product shot; `portrait` a square photo. */
export function ogHtml({ kicker, title, sub, image, portrait, note }) {
  const side = image || portrait;
  return `<!doctype html>${html`<html><head><meta charset="utf-8"><style>${raw(FONTS)}
html,body{margin:0;width:1200px;height:630px;background:#0e0d0b;color:#f2efe8}
body{display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px 60px;box-sizing:border-box}
.top{display:flex;justify-content:space-between;align-items:baseline;font:560 22px MLD;font-stretch:125%;letter-spacing:.16em}
.top span{font:400 22px Inst;letter-spacing:0;color:#a8a399}
h1{margin:0;font:600 ${raw(title.length > 22 ? "76px" : "104px")}/0.98 MLD;font-stretch:${raw(title.length > 22 ? "100%" : "112.5%")};letter-spacing:-.01em;max-width:1050px}
p{margin:22px 0 0;font:400 30px/1.35 Inst;color:#d6d1c7;max-width:980px}
.rule{height:2px;background:#c9a978;width:120px}
.note{position:absolute;left:72px;bottom:24px;font:400 17px Inst;color:#8f8a82}
body.has-side .text{max-width:${raw(image ? "560px" : "720px")}}
body.has-side h1{font-size:${raw(title.length > 16 ? "64px" : title.length > 10 ? "64px" : "92px")};font-stretch:${raw(title.length > 10 ? "100%" : "112.5%")}}
body.has-side p{font-size:26px}
.side{position:absolute;${raw(image ? "left:690px;top:150px;width:760px;border-radius:14px;box-shadow:0 0 0 1px rgba(242,239,232,.2)" : "right:72px;top:130px;width:264px;height:330px;object-fit:cover;filter:grayscale(1);border-radius:2px")}}
</style></head><body class="${side ? "has-side" : ""}">
<div class="top">MARCO LADEIRA<span>${kicker}</span></div>
<div class="text"><div class="rule"></div><h1 style="margin-top:28px">${title}</h1>${sub ? html`<p>${sub}</p>` : ""}</div>
${side ? html`<img class="side" src="${raw(dataUrl(side))}" alt="">` : ""}${note ? html`<div class="note">${note}</div>` : ""}
</body></html>`}`;
}
