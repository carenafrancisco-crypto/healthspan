"""Optional browser regression test. Install playwright and Chromium locally first."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

html = (Path(__file__).parent / "index.html").read_text(encoding="utf-8")
with sync_playwright() as pw:
    options = {"headless": True}
    if os.getenv("CHROMIUM_PATH"):
        options["executable_path"] = os.environ["CHROMIUM_PATH"]
    browser = pw.chromium.launch(**options)
    for w, h in [(1440, 900), (390, 844), (320, 740)]:
        page = browser.new_page(viewport={"width": w, "height": h})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content(html)
        assert "76,8" in page.locator("#mean").inner_text()
        before = page.locator("#chart polyline").get_attribute("points")
        page.locator("#goal").fill("100")
        assert page.locator("#chart polyline").get_attribute("points") == before
        page.locator("#goal").fill("")
        page.locator("#sex").select_option("female")
        assert "81,9" in page.locator("#mean").inner_text()
        assert "meta válida" in page.locator("#goaltext").inner_text()
        assert page.locator("#chart line[stroke-dasharray]").count() == 0
        page.locator("#goal").fill("90")
        page.locator("#age").select_option("80")
        assert "No estimable" in page.locator("#risks").inner_text()
        page.locator("#tab0").focus()
        page.keyboard.press("ArrowRight")
        assert page.locator("#p1").is_visible()
        page.keyboard.press("End")
        assert page.locator("#p4").is_visible()
        page.keyboard.press("Home")
        assert page.locator("#p0").is_visible()
        page.locator("#tab2").click()
        page.locator("#shift").fill("6")
        assert page.locator("#total").inner_text() == "168 / 168 h"
        page.locator("#tab3").click()
        assert page.locator("#p3").is_visible()
        page.locator("#tab4").click()
        page.locator("#quit").check()
        page.locator("#walk").check()
        assert "2 alternativas" in page.locator("#choices").inner_text()
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        for i in range(5):
            box = page.locator(f"#tab{i}").bounding_box()
            assert box and box["x"] >= 0 and box["x"] + box["width"] <= w + 1
        page.close()
        print(f"PASS {w}x{h}")
    browser.close()
