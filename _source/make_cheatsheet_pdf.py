import asyncio,re
from playwright.async_api import async_playwright
src=open('/home/claude/algo-guide/src/cheatsheet.html').read().replace('FONTDIR','file:///home/claude/tools/node_modules/@fontsource')
open('/tmp/cheat_render.html','w').write(src)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/opt/pw-browsers/chromium-1243/chrome-linux64/chrome")
    pg=await b.new_page();await pg.goto('file:///tmp/cheat_render.html');await pg.wait_for_timeout(800)
    await pg.pdf(path='/home/claude/algo-guide/site/Algorithms-Cheat-Sheet.pdf',prefer_css_page_size=True,print_background=True)
    await b.close()
asyncio.run(main())
