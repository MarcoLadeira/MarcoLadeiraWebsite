#!/usr/bin/env python3
"""Capture full-page and viewport screenshots of every route at several widths.

Usage: python3 shoot.py OUTDIR [base_url] [widths] [routes...]
"""
import asyncio, sys, os
from playwright.async_api import async_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else "http://localhost:4173/MarcoLadeiraWebsite/"
WIDTHS = [int(w) for w in (sys.argv[3] if len(sys.argv) > 3 else "1440,768,390").split(",")]
ROUTES = sys.argv[4:] or [
    "", "work/", "work/fenergo/", "work/vesta/", "work/oddlings/", "work/savetheplanet/",
    "experience/", "about/", "contact/", "lab/", "writing/",
    "writing/hybrid-workflow-cli-mcp-agents/", "updates/", "updates/fenergo-ai-initiative/", "nope-404/",
]
HEIGHT = {1440: 900, 1280: 800, 1920: 1080, 1024: 768, 768: 1024, 430: 932, 390: 844, 375: 812, 320: 640}


async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for w in WIDTHS:
            ctx = await b.new_context(viewport={"width": w, "height": HEIGHT.get(w, 900)}, device_scale_factor=1, reduced_motion="reduce")
            page = await ctx.new_page()
            for r in ROUTES:
                name = (r.strip("/").replace("/", "_") or "home")
                await page.goto(BASE + r, wait_until="networkidle")
                await page.evaluate("document.querySelectorAll('[data-reveal],[data-split]').forEach(e=>e.classList.add('is-in'))")
                await page.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}window.scrollTo(0,0)}""")
                await page.evaluate("Promise.race([new Promise(r=>setTimeout(r,3000)),Promise.all([...document.images].filter(i=>i.offsetParent).map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})))])")
                await page.wait_for_timeout(300)
                await page.screenshot(path=f"{OUT}/{name}@{w}.png")
                await page.screenshot(path=f"{OUT}/{name}@{w}-full.png", full_page=True)
            await ctx.close()
        await b.close()

asyncio.run(main())
