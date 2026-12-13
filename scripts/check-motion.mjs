// Run after npm run build with npm run serve listening on port 4173.
// Count actual draws so a static fallback cannot make an animation check pass.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = "http://localhost:4173/MarcoLadeiraWebsite/";
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.addInitScript(() => {
    window.draws = 0;
    const proto = WebGL2RenderingContext.prototype;
    const draw = proto.drawArrays;
    proto.drawArrays = function (...args) {
      window.draws++;
      return draw.apply(this, args);
    };
  });
  const count = () => page.evaluate(() => window.draws);
  const portrait = page.locator(".hero__portrait");
  const canvas = portrait.locator("canvas");
  const photo = portrait.locator("img");
  const diagram = page.locator(".run");
  const centre = () => diagram.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  await page.goto(url);
  await canvas.waitFor();
  await page.waitForTimeout(2000);
  const assembled = await count();
  assert.ok(assembled > 1, "The portrait assembled");
  await page.waitForTimeout(300);
  assert.equal(await count(), assembled, "The stationary portrait stopped drawing");
  await portrait.tap();
  await page.waitForFunction(n => window.draws > n + 2, assembled);
  await centre();
  await page.waitForTimeout(250);
  const offscreen = await count();
  await page.waitForTimeout(350);
  assert.equal(await count(), offscreen, "Leaving the hero paused its spring");

  const layers = diagram.locator(".run__cut");
  const buttons = diagram.getByRole("button");
  await page.waitForFunction(() => [...document.querySelectorAll(".run__cut")].every(el => +getComputedStyle(el).opacity === 1));
  assert.equal(await layers.count(), 3);
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    await centre();
    await page.waitForTimeout(150);
    assert.ok(await overflow() <= 0, "Exploded view at " + width);
    for (let i = 0; i < 3; i++) {
      const button = buttons.nth(i);
      await button.press("Enter");
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      await page.waitForTimeout(520);
      assert.ok(await overflow() <= 0, "Layer " + i + " at " + width);
      const box = await layers.nth(i).boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= width && box.y > 60, "Unobscured layer at " + width);
      await button.press("Space");
      assert.equal(await button.getAttribute("aria-pressed"), "false");
    }
  }

  await page.setViewportSize({width:1440,height:900});
  const recording = page.locator(".show--vesta .clip");
  await recording.evaluate(el => el.parentElement.scrollIntoView({block:"center",behavior:"instant"}));
  await page.waitForFunction(() => !document.querySelector(".show--vesta video").paused);
  await diagram.evaluate(el => scrollBy({top:el.getBoundingClientRect().top-innerHeight*.22,behavior:"instant"}));
  await page.waitForFunction(() => {
    const fig = document.querySelector(".show--vesta .clip");
    return fig.inert && fig.querySelector("video").paused;
  });
  const a = await recording.locator(".clip__frame").boundingBox();
  const b = await diagram.locator(".run__screen").boundingBox();
  for (const key of ["x","y","width","height"]) {
    assert.ok(Math.abs(a[key]-b[key])<2, "Vesta handoff must align " + key);
  }
  const flow = page.locator("canvas.current");
  const join = async (selector, fraction = .5) => {
    await page.locator(selector).evaluate((el, f) => {
      scrollBy({ top: el.getBoundingClientRect().top - innerHeight*f, behavior: "instant" });
    }, fraction);
    await page.waitForTimeout(140);
    await flow.waitFor();
    assert.ok(await overflow() <= 0, "Transition at " + selector);
    const box = await flow.boundingBox();
    assert.ok(box.y === 0 && box.height === 900, "The lens fills the viewport");
  };
  for (const position of [1.12, .87, .5, .2, -.06, .5]) {
    await join(".show--oddlings",position);
  }
  const resting = await count();
  await page.waitForTimeout(350);
  assert.equal(await count(), resting, "The liquid stops when the reader stops");
  await join(".show--oddlings", .66);
  assert.ok(await count() > resting, "Reversing scroll repaints the field");
  // Break out of a half-complete transition, then return to the same join.
  const orbit = page.locator(".orbit");
  await orbit.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await flow.waitFor({ state: "hidden" });
  assert.equal(await page.locator("[data-entering]").count(), 0);
  const earth = page.locator("[data-epic]");
  await earth.press("Enter");
  await page.locator(".exposure[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".exposure[open]").waitFor({state:"detached"});
  assert.ok(await earth.evaluate(el => document.activeElement === el), "Focus returns to the Earth image link");
  await join(".show--oddlings");
  await flow.evaluate(el => el.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  await flow.waitFor({ state: "detached" });

  await page.setViewportSize({ width: 844, height: 390 });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  assert.ok(await overflow() <= 0, "Landscape phone");
  const actions = await page.locator(".hero__actions").boundingBox();
  assert.ok(actions.y + actions.height <= 390, "Actions stay in the landscape viewport");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await canvas.waitFor({ state: "detached" });
  const picker = page.locator(".chapters");
  await picker.selectOption("show-oddlings");
  assert.equal(await page.evaluate(() => document.activeElement.id), "show-oddlings");
  assert.equal(await flow.count(), 0);
  const film = page.locator(".handset__swap");
  assert.ok(await film.evaluate(el => el.paused), "Replay waits for explicit input");
  await page.locator(".swap-control").press("Enter");
  await page.waitForFunction(() => document.querySelector(".handset__swap").currentTime > .1);
  await page.locator(".swap-control").press("Space");
  assert.ok(await film.evaluate(el => el.paused));
  const pieces = page.locator(".pair button");
  const controls = page.locator(".swap-control");
  assert.equal(await pieces.count(),9);
  await pieces.nth(1).press("Enter");
  await pieces.nth(7).press("Enter");
  assert.match(await page.locator(".pair-status").textContent(), /Still mixed/);
  assert.ok(await film.evaluate(el=>el.paused));
  for (const first of [3, 2]) {
    await pieces.nth(first).press("Enter");
    assert.equal(await pieces.nth(first).getAttribute("aria-pressed"), "true");
    await pieces.nth(5 - first).press("Space");
    await page.waitForFunction(() => document.querySelector(".handset__swap").ended);
    assert.match(await page.locator(".pair-status").textContent(), /All three rows match/);
    await controls.press("Enter");
    assert.equal(await page.locator('.pair [aria-pressed="true"]').count(), 0);
  }
  await centre();
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".run__cut")).opacity === "1");
  assert.equal(await photo.evaluate(el => getComputedStyle(el).opacity), "1");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await canvas.waitFor();
  await canvas.evaluate(el => el.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  await canvas.waitFor({ state: "detached" });
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await page.reload();
  await page.waitForTimeout(1100);
  assert.equal(await canvas.count(), 0);
  assert.equal(await photo.evaluate(el => getComputedStyle(el).opacity), "1");
  assert.deepEqual(errors, []);
  console.log("Passed portrait, touch, seven widths, chapter navigation, liquid reversal, EPIC dialog, both tile orders, replay, reduced motion and WebGL loss/fallback.");
} finally {
  await browser.close();
}
