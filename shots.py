import asyncio, pathlib
from playwright.async_api import async_playwright

SIZES = [("landscape", 1920, 1080), ("portrait", 1080, 1920)]   # <- यहाँ साइज़ बदलें
GAP_IS_CENTER = True        # अगर बर्ड पाइप से टकराए तो False करके दोबारा चलाएँ
OUT = pathlib.Path(__file__).parent / "screenshots"
OUT.mkdir(exist_ok=True)
URL = (pathlib.Path(__file__).parent / "index.html").resolve().as_uri()

STATE = """() => { try { return {s: state, y: y, v: v, bx: bx, score: score,
  P: P.map(p => ({x: p.x, m: p.m, gap: p.gap}))} } catch(e) { return null } }"""

async def bot(page, w, h, seconds, stop_score=None):
    """बर्ड को अपने-आप उड़ाता है ताकि पाइप के बीच से निकले"""
    end = asyncio.get_event_loop().time() + seconds
    while asyncio.get_event_loop().time() < end:
        st = await page.evaluate(STATE)
        if not st or st["s"] == "over":
            return
        if stop_score is not None and st["score"] >= stop_score:
            return
        ahead = [p for p in st["P"] if p["x"] + 50 > st["bx"]]
        target = 380
        if ahead:
            p = ahead[0]
            target = p["m"] if GAP_IS_CENTER else p["m"] + p["gap"] / 2
        if st["y"] > target + 18 and st["v"] > -150:
            await page.mouse.click(w // 2, h // 2)
        await page.wait_for_timeout(25)

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel="chrome", headless=True)
        for name, w, h in SIZES:
            ctx = await browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
            page = await ctx.new_page()
            await page.route("**/sdk.crazygames.com/**", lambda r: r.abort())
            await page.goto(URL)
            await page.wait_for_timeout(1200)

            # 1) Ready screen
            await page.screenshot(path=OUT / f"{name}_1_ready.png")

            # 2) खेलना शुरू, पहला पाइप
            await page.mouse.click(w // 2, h // 2)
            await bot(page, w, h, 8, stop_score=1)
            await page.screenshot(path=OUT / f"{name}_2_play.png")

            # 3) थोड़ा और आगे, ज़्यादा स्कोर
            await bot(page, w, h, 20, stop_score=5)
            await page.screenshot(path=OUT / f"{name}_3_score.png")

            # 4) Game Over: उड़ना बंद, बर्ड गिरने दो
            await page.wait_for_timeout(3000)
            await page.screenshot(path=OUT / f"{name}_4_gameover.png")

            await ctx.close()
            print("done:", name, w, h)
        await browser.close()

asyncio.run(main())
