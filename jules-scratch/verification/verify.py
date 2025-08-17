from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("http://localhost:3000/?generate=true")

    # Wait for at least 9 legend items to be visible
    page.wait_for_function("document.querySelectorAll('.chart-names > label').length >= 9")

    page.screenshot(path="jules-scratch/verification/verification1.png")

    # Find the first legend item and click it
    first_legend_item = page.locator(".chart-names > label").first
    first_legend_item.click()

    page.screenshot(path="jules-scratch/verification/verification2.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
