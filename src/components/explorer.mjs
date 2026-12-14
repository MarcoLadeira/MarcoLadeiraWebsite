import { html, raw } from "../lib/html.mjs";
import { nav, site, url } from "../data/site.mjs";
import { icon } from "./icons.mjs";
import { srcFor } from "./media.mjs";

const gallery = [
  ["vesta","Vesta","Desktop AI workspace","vesta/running",1200,760],
  ["oddlings","ONE Oddlings","One-swap puzzle game","oddlings/run",1320,840],
  ["savetheplanet","SaveThePlanet","Renewable energy forecast","savetheplanet/forecast",1080,685],
  ["nasa","NASA","Space Explorer · DSCOVR",null,1080,1080],
];

export function explorer(current){
  return html`<div class="menu" id="menu" data-menu hidden>
    <div class="wrap menu__inner">
      <ul class="menu__list">
        ${nav.map(n=>html`<li><a class="menu__link" href="${url(n.href)}"${current(n.href)}>${n.label}</a></li>`)}
      </ul>
      <div class="collection">
        <p>Selected work</p>
        <ol>
          ${gallery.map(([slug,name,caption,key,w,h],i)=>html`<li style="--i:${i}">
            <button type="button" class="peek" aria-label="Preview ${name}" aria-pressed="${!i ? "true" : "false"}">0${i+1}</button>
            <a class="edition" href="${url("work/"+slug+"/")}">
              <span data-vt-title="${slug}">${name}</span>${raw(icon("arrow-ne"))}
            </a>
          </li>`)}
        </ol>
      </div>
      <div class="spreads">
        ${gallery.map(([slug,name,caption,key,w,h],i)=>html`<a href="${url("work/"+slug+"/")}" class="spread" data-scene="${slug}"${i?raw(" hidden"):""}>
          <span class="spread__image" data-vt="${slug}" aria-hidden="true"><img width="${w}" height="${h}" data-src="${url(key ? srcFor(key,w) : "assets/img/nasa/epic-20150706111135.jpg")}" alt=""></span>
          <span class="spread__caption"><span>${caption}</span><span>Open case study ${raw(icon("arrow-right"))}</span></span>
        </a>`)}
      </div>
      <div class="menu__meta">
        <a href="${url("work/fenergo/")}">Engineering at Fenergo ${raw(icon("arrow-ne"))}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        <a class="menu__cv" href="${url(site.cv)}" download>Download CV ${raw(icon("download"))}</a>
      </div>
    </div>
  </div>`;
}
