import asyncio
from playwright.async_api import async_playwright
import os

PAGES = [
    ("index", "http://localhost:8181/"),
    ("collection", "http://localhost:8181/pages/collection.html"),
    ("product", "http://localhost:8181/pages/product.html"),
    ("blog", "http://localhost:8181/pages/blog.html"),
    ("article", "http://localhost:8181/pages/article.html"),
    ("cart", "http://localhost:8181/pages/cart.html"),
    ("wishlist", "http://localhost:8181/pages/wishlist.html"),
    ("about", "http://localhost:8181/pages/about.html"),
    ("contact", "http://localhost:8181/pages/contact.html"),
    ("faq", "http://localhost:8181/pages/faq.html"),
    ("404", "http://localhost:8181/pages/404.html"),
    ("search", "http://localhost:8181/pages/search.html"),
]

VIEWPORTS = [
    ("desktop", 1440, 900),
    ("tablet", 768, 1024),
    ("mobile", 390, 844),
]

OUT = "D:/VAPIER_PROJECT/FINAL_WEBSITE/qa-screenshots"
os.makedirs(OUT, exist_ok=True)

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for vp_name, w, h in VIEWPORTS:
            page = await browser.new_page(viewport={"width": w, "height": h})
            for name, url in PAGES:
                await page.goto(url, wait_until="networkidle", timeout=15000)
                # Dismiss age gate if present
                try:
                    btn = page.locator('[data-age-confirm]')
                    if await btn.is_visible(timeout=1000):
                        await btn.click()
                        await page.wait_for_timeout(300)
                except:
                    pass
                await page.wait_for_timeout(500)
                path = f"{OUT}/{name}-{vp_name}.png"
                await page.screenshot(path=path, full_page=True)
                print(f"  {name} @ {vp_name} -> {path}")
        await browser.close()
    print("Done")

asyncio.run(run())
