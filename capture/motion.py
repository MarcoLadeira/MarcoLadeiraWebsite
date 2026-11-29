import asyncio
from playwright.async_api import async_playwright
BASE="http://localhost:4173/MarcoLadeiraWebsite/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        ctx=await b.new_context(viewport={"width":1440,"height":900},record_video_dir="/home/claude/work/motion/desk",record_video_size={"width":1440,"height":900})
        pg=await ctx.new_page()
        await pg.goto(BASE); await pg.wait_for_timeout(1600)
        for y in range(0,3600,120):
            await pg.mouse.wheel(0,120); await pg.wait_for_timeout(70)
        await pg.wait_for_timeout(600)
        box=await pg.locator(".project--oddlings").bounding_box()
        await pg.mouse.move(box["x"]+box["width"]/2, box["y"]+box["height"]/2); await pg.wait_for_timeout(1200)
        await pg.locator(".project__link[href$='work/vesta/']").click(); await pg.wait_for_timeout(1800)
        await ctx.close()
        ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True,record_video_dir="/home/claude/work/motion/mob",record_video_size={"width":390,"height":844})
        pg=await ctx.new_page()
        await pg.goto(BASE); await pg.wait_for_timeout(1400)
        await pg.locator("[data-menu-toggle]").click(); await pg.wait_for_timeout(900)
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(700)
        await ctx.close(); await b.close()
asyncio.run(main())
