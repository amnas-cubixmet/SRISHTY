import { expect, test } from "@playwright/test";
for (const width of [320,360,375,390,414,768,1024,1440]) {
  test("retail catalogue "+width, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    await expect(page.getByRole("heading",{level:1})).toHaveText("Quality Furniture. Affordable Prices.");
    await expect(page.locator(".services-grid article")).toHaveCount(6);
    await expect(page.locator(".product-price").first()).toHaveText("Contact Us for Best Price");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const link = await page.locator(".product-cta").first().getAttribute("href");
    expect(new URL(link!).searchParams.get("text")).toContain("Slatted dining set");
    await expect(page.getByRole("heading",{name:"Shop by budget"})).toHaveCount(0);
    await page.getByRole("button",{name:"View Details"}).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
}
