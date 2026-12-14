import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "", "work/", "work/fenergo/", "work/vesta/", "work/oddlings/", "work/savetheplanet/", "work/nasa/", "experience/", "about/", "contact/",
  "lab/", "writing/", "writing/hybrid-workflow-cli-mcp-agents/", "updates/fenergo-ai-initiative/",
];
const BASE = process.env.PORTFOLIO_URL || "http://localhost:4173/MarcoLadeiraWebsite/";

function trackErrors(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("requestfailed", (r) => {
    // Media elements may abort a preload range request when the clip is paused or scrolled away.
    if (!/\.mp4$/.test(r.url())) errors.push(`failed: ${r.url()}`);
  });
  page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()}: ${r.url()}`));
  return errors;
}

const revealAll = (page) => page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in")));

for (const path of PAGES) {
  test(`/${path} loads cleanly, has no horizontal overflow and passes axe`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    // Reveal everything so axe evaluates final colours, not mid-animation ones.
    await revealAll(page);
    await page.waitForTimeout(1200);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("homepage: who, what and where in the first viewport, with work and CV one step away", async ({ page }) => {
  await page.goto("");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Marco\s+Ladeira/);
  await expect(page.locator(".hero__lead")).toContainText("Associate Software Engineer at Fenergo");
  await expect(page.locator(".hero__lead")).toBeInViewport();
  for (const name of ["Get in touch", "Download CV"]) await expect(page.getByRole("link", { name }).first()).toBeInViewport();
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute("href", "mailto:marcoladeirawork@gmail.com");
  // The work itself starts in the first viewport on desktop: the index of four pieces of work.
  if (!(page.viewportSize().width < 700)) await expect(page.locator(".hero__index .cover").first()).toBeInViewport();
  // Overlap is visual only. Keep the photograph out of the accessible heading.
  await expect(page.locator(".hero__name img")).toHaveCount(0);
  await expect(page.locator(".hero__portrait img")).toBeVisible();
  // The wordmark is the full name in capitals, as text.
  await expect(page.locator(".masthead .wordmark")).toHaveText("MARCO LADEIRA");
});

test("opening credits are interruptible and stay out of subsequent visits and deep links", async ({ page }) => {
  const opening = page.locator("html[data-opening]");
  const cut = page.locator(".title-cut");
  await page.goto("");
  await expect(page.locator(".hero canvas, .closer canvas")).toHaveCount(0);
  await expect(page.locator(".hero__portrait img")).toHaveJSProperty("naturalWidth", 1536);
  await page.keyboard.press("Escape");
  await expect(cut).toHaveText("Replay intro");
  await cut.click();
  await expect(opening).toHaveCount(1);
  await cut.click();
  await expect(opening).toHaveCount(0);
  await cut.click();
  await page.evaluate(() => scrollTo({ top:220, behavior:"instant" }));
  await expect(opening).toHaveCount(0);
  await page.goto("about/");
  await page.goto("", { waitUntil:"domcontentloaded" });
  await expect(opening).toHaveCount(0);
  await page.evaluate(() => localStorage.removeItem("ml:title:9"));
  await page.goto("about/");
  await page.goto("#experience", { waitUntil:"domcontentloaded" });
  await expect(opening).toHaveCount(0);
  await expect(page.locator("#fen-title")).toBeInViewport();
});

test("project prints open by focus or touch, link to the right work and restore focus", async ({ page }) => {
  await page.goto("");
  await page.keyboard.press("Escape");
  const frames = page.locator(".frames .cover");
  for (const [i, slug] of ["vesta", "oddlings", "savetheplanet", "nasa"].entries()) {
    const trigger = frames.nth(i);
    if (await trigger.evaluate(el => el.tagName === "BUTTON")) await trigger.tap();
    else await trigger.focus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const print = page.locator(".proof:visible a");
    await expect(print).toHaveAttribute("href", "/MarcoLadeiraWebsite/work/" + slug + "/");
    await print.focus();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(print).toHaveCount(0);
  }
});

test("a late studio photo keeps the work accessible and never replays over the reader", async ({ page }) => {
  let resume;
  const pending = new Promise(resolve => { resume = resolve; });
  await page.route("**/marco/studio.webp", async route => {
    await pending;
    await route.continue();
  });
  await page.goto("", { waitUntil:"domcontentloaded" });
  try {
    await expect(page.locator(".hero[data-stand-in] .shutters")).toBeVisible();
    await expect(page.locator(".hero__actions a").first()).toBeInViewport();
    await expect(page.locator(".title-cut")).toBeHidden();
  } finally {
    resume();
  }
  await expect(page.locator(".hero__portrait img")).toBeVisible();
  await expect(page.locator(".shutters")).toBeHidden();
  await expect(page.locator("html[data-opening]")).toHaveCount(0);
  await expect(page.locator(".title-cut")).toHaveText("Replay intro");
});

test("homepage: the completed AI initiative is shown as completed and the current team as current", async ({ page }) => {
  await page.goto("");
  const teams = page.locator(".fen__team");
  await expect(teams).toHaveCount(3);
  await expect(teams.nth(1)).toContainText("AI initiative");
  await expect(teams.nth(1)).toContainText("Completed");
  await expect(teams.nth(1)).not.toContainText("Current");
  await expect(teams.nth(2)).toContainText("Current team");
  await expect(teams.nth(2)).toContainText("Current");
  await expect(teams.nth(2)).not.toContainText(/three|beta/i);
  await expect(page.locator(".fen__role.is-current")).toContainText("Associate Software Engineer");
  // Outcomes are a sentence, not a strip of headline "stats".
  await expect(page.locator(".fen__outcomes")).toHaveCount(0);
  await expect(page.locator(".fen__proof")).toContainText("Exceeding");
});

test("primary navigation marks the current section and the CV is a separate action", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop navigation");
  await page.goto("work/vesta/");
  await page.getByRole("button",{name:"Menu",exact:true}).click();
  const nav = page.locator("[data-menu]");
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Download CV" })).toBeVisible();
});

test("mobile menu opens, focuses the first link, closes with Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Desktop shows the full navigation");
  await page.goto("");
  const toggle = page.locator("[data-menu-toggle]");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  const menu = page.locator("[data-menu]");
  await expect(menu.getByRole("link", { name: "Experience", exact: true })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Work", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  await expect(menu).toBeHidden();
  await toggle.click();
  await menu.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/experience\/$/);
});

test("CV downloads as a PDF from the masthead link and the legacy URL", async ({ page, request }) => {
  await page.goto("");
  const href = await page.locator(".menu__cv").getAttribute("href");
  for (const url of [href, "/MarcoLadeiraWebsite/assets/cv.pdf"]) {
    const res = await request.get(url);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  }
});

test("legacy URLs keep working and unknown URLs get a real 404", async ({ page }) => {
  await page.goto("now/");
  await expect(page).toHaveURL(/about\/$/);
  await page.goto("updates/portfolio-redesign-march-2026/");
  await expect(page).toHaveURL(/writing\/$/);
  const res = await page.goto("this-does-not-exist/");
  expect(res.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/isn.t here/);
  await expect(page.getByRole("link", { name: "Work" }).first()).toBeVisible();
});

test("back and forward navigation restore pages", async ({ page }) => {
  await page.goto("");
  await page.locator('a.show__link[href$="work/vesta/"]').click();
  await expect(page).toHaveURL(/work\/vesta\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/MarcoLadeiraWebsite\/$/);
  await page.goForward();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Vesta");
});

test("project links show a visible focus ring, in the project's own ink on light sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard focus check on desktop");
  await page.goto("");
  await page.keyboard.press("Tab"); // skip link, so focus rings are keyboard rings
  const link = page.locator('a.show__link[href$="work/oddlings/"]');
  await link.focus();
  const style = await link.evaluate((el) => { const c = getComputedStyle(el); return [c.outlineStyle, c.outlineColor]; });
  expect(style[0]).toBe("solid");
  expect(style[1]).toBe("rgb(29, 25, 18)");
});

test("Capacity Lab recomputes live and reacts to failures", async ({ page }) => {
  await page.goto("lab/");
  const peak = page.locator('[data-out="peakRps"]');
  await expect(peak).toHaveText("83k");
  await page.locator("#preset").selectOption("small-saas");
  await expect(peak).not.toHaveText("83k");
  await page.locator("#preset").selectOption("social-feed");
  await page.getByLabel("Cache goes cold").check();
  await expect(page.locator("[data-lab-verdict]")).toContainText("past 100%");
  await expect(page.locator('tr[data-tier="replica"]')).toHaveAttribute("data-level", "over");
  await page.getByLabel("Database primary fails over").check();
  await expect(page.locator("[data-lab-verdict]")).toContainText("failover");
  await page.locator("#dau").fill("");
  await expect(page.locator("[data-lab-error]")).toBeVisible();
});

test("keyboard users can skip to content and reach the case-study contents", async ({ page, isMobile }) => {
  await page.goto("work/oddlings/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  if (!isMobile) await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
});

test("content is visible immediately with reduced motion and without JavaScript", async ({ browser }) => {
  const reduced = await browser.newContext({ reducedMotion: "reduce" });
  const p1 = await reduced.newPage();
  await p1.goto(BASE);
  await expect(p1.locator(".cap__row").first()).toHaveCSS("opacity", "1");
  await expect(p1.locator(".show__desk").first()).toHaveCSS("opacity", "1");
  await expect(p1.locator(".hero__word span").first()).toHaveCSS("animation-name", "none");
  await expect(p1.locator(".title-cut")).toBeHidden();
  await expect(p1.locator("html[data-opening]")).toHaveCount(0);
  await reduced.close();

  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const p2 = await nojs.newPage();
  const [studio] = await Promise.all([
    p2.waitForResponse("**/marco/studio.webp"),
    p2.goto(BASE),
  ]);
  expect(studio.ok()).toBe(true);
  await expect(p2.locator(".hero__portrait img")).toBeVisible();
  await expect(p2.locator(".frames a.cover")).toHaveCount(4);
  await expect(p2.locator(".title-cut")).toBeHidden();
  await expect(p2.locator(".cap__row").first()).toHaveCSS("opacity", "1");
  await expect(p2.locator(".show__desk").first()).toHaveCSS("opacity", "1");
  await p2.goto(`${BASE}work/oddlings/`);
  await expect(p2.locator("[data-vf-fallback]")).toBeVisible();
  await expect(p2.locator(".clip__video")).toHaveAttribute("controls", "");
  await nojs.close();
});

test("reduced motion: the gameplay clip does not start by itself", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}work/oddlings/`);
  const clip = page.locator(".clip__video");
  await clip.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  expect(await clip.evaluate((v) => v.paused)).toBe(true);
  await ctx.close();
});

test("no page overflows horizontally at 320px", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    await page.goto(`${BASE}${path}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
  await ctx.close();
});

test("Oddlings rules demo: a correct swap is confirmed by the checker", async ({ page }) => {
  await page.goto("work/oddlings/");
  const demo = page.locator("[data-verifier]");
  await expect(demo).toBeVisible();
  await page.locator("[data-vf-hint]").click();
  const hinted = page.locator(".vf-cell.is-hint");
  await expect(hinted).toHaveCount(2);
  await hinted.nth(0).click();
  await hinted.nth(1).click();
  await expect(page.locator("[data-vf-out]")).toContainText("Fixed");
  await page.locator("[data-vf-next]").click();
  await expect(page.locator("[data-vf-out]")).toContainText("Checker:");
});

test("copy email button announces success", async ({ page, context, isMobile, browserName }) => {
  test.skip(browserName !== "chromium", "Clipboard permissions are Chromium-only in Playwright");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("contact/");
  const btn = page.locator("[data-copy]");
  await expect(btn).toBeVisible();
  await btn.click();
  await expect(page.locator("[data-copy-status]")).toHaveText("Email address copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("marcoladeirawork@gmail.com");
});

test("the wordmark stays docked on every page until Menu opens and always leads home", async ({ page }) => {
  for (const path of [...PAGES,"writing/software-engineering-in-the-age-of-ai/","updates/first-months-at-fenergo/","404.html"]) {
    await page.goto(path);
    const brand = page.locator(".masthead__brand");
    await expect(brand).toBeHidden();
    await page.getByRole("button",{name:"Menu",exact:true}).click();
    await expect(brand).toBeVisible();
    await expect(brand).toHaveAttribute("href", "/MarcoLadeiraWebsite/");
  }
});

test("the recording has one Play/Pause button instead of native controls", async ({ page }) => {
  await page.goto("");
  const fig = page.locator(".show--vesta .clip");
  const video = fig.locator("video");
  await expect(video).not.toHaveAttribute("controls", /.*/);
  const btn = fig.getByRole("button", { name: /the recording/ });
  await expect(btn).toBeVisible();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await expect(btn).toHaveAccessibleName(/Pause the recording|Play the recording/);
  const pausedAfterFirst = await video.evaluate((v) => v.paused);
  await btn.click();
  expect(await video.evaluate((v) => v.paused)).toBe(!pausedAfterFirst);
});

test("the header pushes content down and scrolls away with the page", async ({ page }) => {
  await page.goto("work/vesta/");
  const top = () => page.locator("main").evaluate(el=>el.getBoundingClientRect().top);
  const before = await top();
  await page.locator(".nav__toggle").click();
  await expect.poll(top).toBeGreaterThan(before+100);
  await page.keyboard.press("Escape");
  await expect.poll(top).toBeCloseTo(before,0);
  await page.evaluate(()=>scrollTo(0,600));
  await expect(page.locator(".masthead")).not.toBeInViewport();
});
test("forecast comparison, Earth zoom and evidence links work with the keyboard", async ({ page }) => {
  const errors = trackErrors(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("#show-savetheplanet");
  const study = page.locator(".study");
  await study.press("Enter");
  await expect(page.locator(".insight")).toContainText("19%");
  await expect(page.locator(".insight")).toBeVisible();
  const day=page.getByRole("slider",{name:/Forecast day/});
  await day.press("Home");
  await expect(day).toHaveAttribute("aria-valuetext","25 Jan · 89%");
  await expect(page.locator(".insight")).toBeHidden();
  await day.press("End");
  await expect(day).toHaveAttribute("aria-valuetext","31 Jan · 3%");
  await study.press("Space");
  await expect(page.locator(".insight")).toBeHidden();
  const earth = page.locator("[data-epic]");
  await earth.press("Enter");
  await expect(page.locator(".return-orbit")).toBeFocused();
  await page.locator(".magnify").press("Space");
  await expect(page.locator(".magnify")).toHaveAttribute("aria-pressed", "true");
  const disc=page.locator(".exposure__disc");
  await expect(disc).toBeFocused();
  await disc.press("ArrowRight");
  expect(await disc.locator("img").evaluate(el=>parseFloat(el.style.translate))).toBeLessThan(0);
  await page.keyboard.press("Escape");
  await expect(earth).toBeFocused();
  const entries = page.locator(".cap__title button");
  await entries.nth(1).press("ArrowDown");
  await expect(entries.nth(2)).toBeFocused();
  await expect(page.locator(".cap__panel:visible .evidence")).toHaveAttribute("href", /work\/oddlings\/$/);
  await entries.nth(2).press("End");
  await expect(entries.last()).toHaveAttribute("aria-expanded", "true");
  await page.locator(".cap__panel:visible .evidence").press("Enter");
  await expect(page).toHaveURL(/work\/savetheplanet\/$/);
  await page.goBack();
  await expect(page.locator(".cap__panel:visible")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("interrupt Earth inspection and resume the chapter", async ({ page }) => {
  await page.goto("#show-nasa");
  const trigger = page.locator("[data-epic]");
  await trigger.press("Enter");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await page.locator(".return-orbit").press("Enter");
  await expect(trigger).toBeFocused();
});
test("scrub Vesta and redirect an inspection without waiting for the camera",async({page})=>{
  await page.goto("#run-heading");
  const slider=page.getByRole("slider",{name:"Interface separation"});
  const layer=page.locator(".run__cut").first();
  await slider.press("End");
  await expect(layer).toHaveAttribute("data-raised","");
  await page.locator(".run__notes button").nth(1).press("Enter");
  await slider.press("Home");
  await expect(page.locator(".run[data-focus]")).toHaveCount(0);
  await expect(layer).toHaveCSS("opacity","0");
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext","1% separated");
});
test("recorded Vesta cues seek to a paused action without autoplay", async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("#show-vesta");
  const recording=page.locator(".show--vesta video");
  const cues=page.locator(".cue button");
  await cues.nth(2).press("Enter");
  await expect.poll(()=>recording.evaluate(v=>v.currentTime)).toBeCloseTo(13.6,1);
  await expect(cues.nth(2)).toHaveAttribute("aria-pressed","true");
  await cues.first().press("Space");
  await expect.poll(()=>recording.evaluate(v=>v.currentTime)).toBeCloseTo(6.9,1);
  // Change direction before the browser can deliver a seeked event.
  await cues.evaluateAll(buttons=>{
    for (const i of [4,1,3]) buttons[i].click();
  });
  await expect.poll(()=>recording.evaluate(v=>v.seeking ? -1 : v.currentTime)).toBeCloseTo(16.3,1);
  await expect(cues.nth(3)).toHaveAttribute("aria-pressed","true");
  expect(await recording.evaluate(v=>v.paused)).toBe(true);
});

test("charging and forecast controls show the corresponding evidence",async ({page})=>{
  await page.goto("#show-savetheplanet");
  await page.locator(".study").press("Space");
  await page.locator(".plan").press("Enter");
  await expect(page.locator(".charge img")).toBeVisible();
  await expect(page.locator(".week")).toBeHidden();
  await page.locator(".study").press("Enter");
  await expect(page.locator(".week input")).toBeVisible();
  await expect(page.locator(".charge")).toBeHidden();
});

test("a late charging decode cannot blank or replace a newer comparison",async ({page})=>{
  let release;
  const gate=new Promise(resolve=>{ release=resolve; });
  await page.route("**/img/savetheplanet/charging*", async route=>{
    await gate;
    await route.continue();
  });
  await page.goto("#show-savetheplanet",{waitUntil:"domcontentloaded"});
  const plan=page.locator(".plan");
  await plan.click();
  await expect(plan).toHaveAttribute("aria-busy","true");
  await expect(page.locator(".forecast > img")).toBeVisible();
  await expect(page.locator(".charge")).toBeHidden();
  await page.locator(".study").click();
  release();
  await page.locator(".charge img").evaluate(image=>image.decode());
  await expect(page.locator(".charge")).toBeHidden();
  await expect(page.locator(".week")).toBeVisible();
});

test("observation time, image and source stay matched on rapid keyboard changes",async ({page})=>{
  await page.goto("#show-nasa");
  await page.locator("[data-epic]").press("Enter");
  const slots=page.locator(".observations button");
  await slots.first().press("End");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".observation")).toContainText("18:01 UTC");
  await expect(page.locator(".exposure a")).toHaveAttribute("href",/181138.jpg$/);
  await expect(page.locator(".exposure__disc img")).toHaveAttribute("src",/181138.jpg$/);
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-epic]")).toBeFocused();
  await expect(slots.nth(2)).toHaveAttribute("aria-pressed","true");
});

test("a missing success video leaves a playable puzzle and reset",async ({page})=>{
  await page.route("**/one-solve.mp4",route=>route.abort());
  await page.goto("#show-oddlings");
  const tiles=page.locator(".pair button");
  await tiles.nth(0).press("Space");
  await tiles.nth(6).press("Space");
  await expect(page.locator(".pair-status")).toContainText("Still mixed");
  await tiles.nth(2).press("Space");
  await tiles.nth(3).press("Space");
  await expect(page.locator(".pair-status")).toContainText("All three rows match");
  await page.locator(".swap-control").press("Space");
  await expect(tiles.nth(2).locator("img")).toHaveAttribute("src",/tile-diamond.webp$/);
});
