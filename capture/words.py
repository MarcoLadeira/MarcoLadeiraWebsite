import asyncio, sys
from playwright.async_api import async_playwright
BASE = sys.argv[1] if len(sys.argv)>1 else "http://localhost:4173/MarcoLadeiraWebsite/"
ROUTES = sys.argv[2:] or ["", "work/", "work/fenergo/", "work/vesta/", "work/oddlings/", "work/savetheplanet/", "experience/", "about/", "contact/"]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width":1440,"height":900})
        for r in ROUTES:
            await pg.goto(BASE + r)
            n = await pg.evaluate("document.querySelector('main').innerText.split(/\\s+/).filter(Boolean).length")
            print(f"{r or '/'}\t{n}")
        await b.close()
asyncio.run(main())
