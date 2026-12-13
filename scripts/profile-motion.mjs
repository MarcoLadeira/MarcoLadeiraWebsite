// Run against npm run serve. Timings are local CPU observations. Counting
// draw calls cannot measure frame presentation or GPU utilisation.
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const url = "http://localhost:4173/MarcoLadeiraWebsite/";

function instrument() {
  const data = window.profile = { lcp: 0, cls: 0, tasks: [], checks: [], uploads: [], portrait: [], lens: [] };
  for (const type of ["largest-contentful-paint", "layout-shift", "longtask"]) {
    new PerformanceObserver(list => {
      for (const e of list.getEntries()) {
        if (type === "largest-contentful-paint") data.lcp = e.startTime;
        if (type === "layout-shift" && !e.hadRecentInput) data.cls += e.value;
        if (type === "longtask") data.tasks.push([Math.round(e.startTime), Math.round(e.duration)]);
      }
    }).observe({ type, buffered: true });
  }
  const gl = WebGL2RenderingContext.prototype;
  const draw = gl.drawArrays;
  gl.drawArrays = function (mode, first, count) {
    if (mode === this.POINTS) {
      data.points = count;
      data.portrait.push(performance.now());
    } else data.lens.push(performance.now());
    return draw.apply(this, arguments);
  };
  for (const method of ["texImage2D", "getProgramParameter"]) {
    const original = gl[method];
    gl[method] = function (...args) {
      const start = performance.now();
      const result = original.apply(this, args);
      const ms = +(performance.now() - start).toFixed(1);
      if (method === "texImage2D") {
        const image = args.at(-1);
        data.uploads.push([image.width, image.height, ms]);
      } else if (args[1] === this.LINK_STATUS) data.checks.push(ms);
      return result;
    };
  }
}

function report(times, duration = times.at(-1) - times[0]) {
  if (times.length < 2) throw new Error("Too few WebGL submissions to measure this scene");
  const gaps = times.slice(1).map((t, i) => t - times[i]);
  return { draws: times.length, perSecond: Math.round(1000 * gaps.length / duration),
    medianGapMs: +gaps.sort((a,b)=>a-b)[Math.floor(gaps.length*.5)].toFixed(1),
    p95GapMs: +gaps[Math.floor(gaps.length*.95)].toFixed(1),
    longestGapMs: Math.round(Math.max(...gaps)) };
}

async function measure(width, height, rate) {
  const mobile = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: mobile,
    isMobile: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate });
  await page.addInitScript(instrument);
  await page.goto(url);
  await page.waitForTimeout(2300);
  const opening = await page.evaluate(() => window.profile.portrait);
  await page.waitForTimeout(400);
  const idle = await page.evaluate(() => window.profile.portrait.length);
  const portrait = page.locator(".hero__portrait");
  if (mobile) await portrait.tap();
  else {
    await portrait.hover();
    await page.mouse.down();
    await page.mouse.up();
    await page.mouse.move(900, 600, { steps: 10 });
  }
  await page.waitForTimeout(1100);
  await page.locator(".run").evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(520);
  await page.locator(".show--oddlings").evaluate(el => {
    scrollBy({ top: el.getBoundingClientRect().top - innerHeight * .84, behavior: "instant" });
  });
  await page.locator("canvas.current").waitFor();
  await page.waitForTimeout(600);
  const sweep = await page.evaluate(async () => {
    const first = scrollY;
    const start = performance.now();
    window.profile.lens = [];
    await new Promise(resolve => {
      function tick(now) {
        const f = Math.max(0, Math.min(1, (now - start) / 1750));
        scrollTo({ top: first + innerHeight * .65 * f, behavior: "instant" });
        if (f === 1) resolve();
        else requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    return { start: Math.round(start), times: window.profile.lens };
  });
  await page.waitForTimeout(420);
  const settled = await page.evaluate(() => window.profile.lens.length);
  await page.waitForTimeout(450);
  const { lcp, cls, points, checks, uploads, tasks, lens } = await page.evaluate(() => window.profile);
  console.log(JSON.stringify({ width, height, rate, lcp, cls, points, linkCheckMs: checks,
    uploads, longTasks: tasks, portrait: report(opening), portraitIdle: idle - opening.length,
    sweepStart: sweep.start, lens: report(sweep.times), lensIdle: lens.length - settled }, null, 2));
  await page.close();
}

try {
  await measure(1440, 900, 1);
  await measure(390, 844, 4);
} finally {
  await browser.close();
}
