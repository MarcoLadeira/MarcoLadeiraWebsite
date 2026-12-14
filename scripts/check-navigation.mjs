// Run after build. Compare every generated route, including redirect destinations.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.PORTFOLIO_URL || "http://localhost:4173/MarcoLadeiraWebsite/";
const manifest = JSON.parse(readFileSync(new URL("../src/.build-manifest.json",import.meta.url)));
const routes = manifest.filter(f=>f.endsWith(".html")).map(f=>f.replace(/index\.html$/,""));
routes.push("not-a-page/missing/");
const browser = await chromium.launch();
async function audit(width) {
  const page = await browser.newPage({viewport:{width,height:width<500?844:900},hasTouch:width<500,reducedMotion:"reduce"});
  let reference;
  for (const route of routes) {
    const target = new URL(route,base);
    await page.goto(target.href,{waitUntil:"domcontentloaded",timeout:45000}).catch(e=>{
      if(!e.message.includes("ERR_ABORTED")) throw e;
    });
    const button = page.locator("[data-enhanced] [data-menu-toggle]");
    await button.waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
    const metrics = await page.evaluate(()=>{
      const nav = document.querySelector(".masthead");
      const b = nav.querySelector(".nav__toggle");
      const r = b.getBoundingClientRect();
      const css = getComputedStyle(b);
      return {
        box:[r.x,r.y,r.width,r.height], ink:css.color, paper:css.backgroundColor,
        visible:[...nav.querySelectorAll("button,a,select")].filter(x=>x.getClientRects().length).map(x=>x.className),
        placement:getComputedStyle(nav).position,
        chapters:[...nav.querySelectorAll("option")].map(o=>o.value),
        links:[...nav.querySelectorAll("a")].map(a=>a.getAttribute("href"))
      };
    });
    reference ??= metrics;
    assert.deepEqual(metrics,reference,route);
    assert.deepEqual(metrics.visible,["nav__toggle"]);
    assert.equal(metrics.placement,"relative");
    assert.equal(metrics.chapters.length,10);
    const top = ()=>page.locator("main").evaluate(el=>el.getBoundingClientRect().top);
    const closed = await top();
    if(width<500) await button.tap(); else await button.click();
    assert(await page.locator(".chapters").isVisible(),route);
    assert(await top()>closed+150,route);
    assert(await page.evaluate(()=>{
      const nav = document.querySelector(".masthead");
      return nav.scrollWidth<=innerWidth && nav.getBoundingClientRect().bottom<=document.querySelector("main").getBoundingClientRect().top+1;
    }),route);
    await page.keyboard.press("Escape");
    assert(Math.abs(await top()-closed)<1,route);
    assert(await button.evaluate(b=>b===document.activeElement));
    console.log(width,route||"/",new URL(page.url()).pathname);
  }
  await page.close();
}
try {
  await Promise.all([audit(1440),audit(390)]);
  console.log("Passed",routes.length,"routes at both widths");
} finally { await browser.close(); }
