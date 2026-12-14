// Run against npm run serve, or set PORTFOLIO_URL to the local Pages-style base.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = process.env.PORTFOLIO_URL || "http://localhost:4173/MarcoLadeiraWebsite/";
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const errors = [];
const setup = options => browser.newPage(options).then(page=>{
  page.setDefaultTimeout(7500);
  page.on("pageerror", e=>errors.push(e.message));
  return page;
});
try {
  const page = await setup({viewport:{width:1440,height:900}});
  await page.goto(url);
  await page.keyboard.press("Escape");
  for(const [width,height] of [[320,568],[375,667],[390,844],[768,1024],[820,1180]]) {
    await page.setViewportSize({width,height});
    const tab=await page.locator(".reel-link").boundingBox();
    const word=await page.locator(".hero__word").first().boundingBox();
    assert.ok(tab.y+tab.height<=word.y,"Film tab covers the name at "+width);
  }
  await page.setViewportSize({width:1440,height:900});
  const reel = page.locator(".cinema video");
  assert.equal(await reel.getAttribute("src"), null);
  await page.locator(".reel-link").click();
  await page.waitForFunction(()=>document.querySelector(".cinema video").currentTime>.08);
  await page.locator(".cinema__cuts button").nth(2).click();
  await page.locator('.cinema[data-scene="2"]').waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".cinema").waitFor({state:"hidden"});
  assert.ok(await page.locator(".reel-link").evaluate(el=>document.activeElement===el));
  await page.waitForFunction(()=>document.querySelector(".cinema video").paused);
  const menu = page.locator("[data-menu-toggle]");
  const close = async ()=>{
    await page.keyboard.press("Escape");
    assert.equal(await menu.evaluate(b=>b===document.activeElement),true);
    assert.equal(await page.locator("main").evaluate(el=>el.inert),false);
  };
  for (const width of [320,390,430,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:width<500?844:900});
    await menu.click();
    assert.equal(await page.locator(".menu").evaluate(el=>el.scrollWidth-el.clientWidth),0);
    assert.equal(await page.locator("main").evaluate(el=>el.inert),false);
    for(const i of [1,3,2,0]) await page.locator(".edition").nth(i).focus();
    assert.equal(await page.locator(".spread:visible").getAttribute("data-scene"),"vesta");
    await page.locator(".menu__meta a").last().focus();
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(()=>document.querySelector("main").contains(document.activeElement)),true);
    await page.keyboard.press("Shift+Tab");
    await close();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
    console.log("Explorer, focus and width", width);
  }
  await menu.click();
  await page.locator(".edition").nth(2).click();
  await page.waitForURL(/work\/savetheplanet\/$/);
  assert.equal(await page.locator("main h1").textContent(),"SaveThePlanet");
  await menu.click();
  assert.equal(await page.locator(".chapters option").count(),10);
  await close();
  await page.evaluate(()=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*.5));
  await page.waitForFunction(()=>Math.abs(Number(document.querySelector(".masthead").style.getPropertyValue("--progress"))-.5)<.01);
  await page.goBack();
  await page.locator("[data-menu][hidden]").waitFor({state:"attached"});
  assert.equal(await page.locator("html[data-menu-open]").count(),0);
  const action = name=>page.locator("[data-"+name+"]").click();
  const free = ()=>page.locator(".cutaway strong").textContent();
  await action("book");
  await action("book");
  assert.equal(await free(),"10");
  await page.locator(".rewind input").press("ArrowLeft");
  assert.equal(await free(),"11");
  await action("return");
  assert.equal(await free(),"11");
  await page.locator(".modes button").nth(1).click();
  await action("ask");
  await action("deny");
  assert.equal(await free(),"11");
  await action("ask");
  await action("allow");
  await action("count");
  assert.match(await page.locator(".studio__log").textContent(),/10 seats free/);
  await page.locator(".modes button").last().click();
  for(let i=0;i<4;i++) await action("next");
  assert.match(await page.locator(".studio__log").textContent(),/Release and observe/);
  console.log("History, progress, event projection, declined and approved writes, delivery walkthrough");
  const blend = page.locator(".mechanism input");
  await blend.scrollIntoViewIfNeeded();
  await page.locator(".emulsion canvas").waitFor();
  await blend.press("Home");
  await blend.press("End");
  assert.equal(await blend.inputValue(),"100");
  await page.locator(".emulsion canvas").evaluate(canvas=>canvas.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  await page.locator(".emulsion canvas").waitFor({state:"detached"});
  await blend.press("ArrowLeft");
  assert.equal(await page.locator(".emulsion").evaluate(el=>el.style.getPropertyValue("--cut")),"99%");
  const touch = await setup({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
  await touch.route("**/img/savetheplanet/forecast-*.webp",route=>route.abort());
  await touch.goto(url);
  await touch.locator(".nav__toggle").tap();
  await touch.locator(".peek").nth(2).tap();
  await touch.locator(".spread[data-missing]:visible").waitFor();
  await touch.locator(".nav__toggle").tap();
  await touch.locator(".mechanism").scrollIntoViewIfNeeded();
  assert.equal(await touch.locator(".emulsion canvas").count(),0);
  await touch.locator(".emulsion").tap();
  assert.equal(await touch.locator(".mechanism input").inputValue(),"50");
  assert.deepEqual(errors,[]);
  console.log("Film, shader loss, preview failure, touch and reduced-motion fallbacks passed.");
} finally {
  await browser.close();
}
