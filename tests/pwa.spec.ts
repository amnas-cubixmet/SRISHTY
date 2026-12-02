import { test, expect, devices } from "@playwright/test";

test.use({ ...devices["Pixel 7"] });
test("production install assets, offline launch and network recovery", async ({ page, context, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Srishty Interiors | Furniture & Interior Design in Kothamangalam");
  const url = await page.locator('link[rel="manifest"]').getAttribute("href");
  const manifest = await (await request.get(url!)).json();
  expect(manifest).toMatchObject({ name: "Srishty Interiors", short_name: "Srishty", start_url: "/", display: "standalone" });
  for (const icon of manifest.icons) {
    const dimensions = await page.evaluate(async src => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return image.naturalWidth + "x" + image.naturalHeight;
    }, String(icon.src));
    expect(dimensions).toBe(icon.sizes);
  }
  for (const selector of ['link[rel="apple-touch-icon"]','link[rel="icon"]']) {
    const href = await page.locator(selector).first().getAttribute("href");
    expect((await request.get(href!)).ok()).toBe(true);
  }
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const worker = await request.get("/sw.js");
  expect(worker.headers()["cache-control"]).toContain("no-cache");
  await page.evaluate(async () => { await (await navigator.serviceWorker.ready).update(); });
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "You’re offline" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Call Srishty" })).toHaveAttribute("href", "tel:+918547205939");
  await context.setOffline(false);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Designed for living, crafted for life", { timeout: 10000 });
});

test.describe("Android enquiry", () => {
  test("rejects mixed text and composes a WhatsApp message", async ({page}) => {
    await page.goto("/");
    await page.getByLabel("Your name").fill("Test customer");
    const phone = page.getByLabel("Phone number");
    await expect(phone).toHaveAttribute("inputmode", "tel");
    await phone.fill("abc9876543210");
    await page.getByLabel("Interested in").selectOption("Other enquiry");
    await page.getByLabel("Tell us a little more").fill("Wood & ivory");
    await page.getByRole("button", { name: "Send via WhatsApp" }).click();
    await expect(page.locator("form").getByRole("alert")).toBeVisible();
    await phone.fill("+91 98765 43210");
    await page.route("https://wa.me/**", route => route.fulfill({ contentType: "text/plain", body: "WhatsApp handoff" }));
    await page.getByRole("button", { name: "Send via WhatsApp" }).click();
    await page.waitForURL("https://wa.me/**");
    const destination = new URL(page.url());
    expect(destination.pathname).toBe("/918547205939");
    expect(destination.searchParams.get("text")).toContain("Phone: +91 98765 43210");
    expect(destination.searchParams.get("text")).toContain("Message: Wood & ivory");
    await page.goBack();
    await expect(page.locator("#contact")).toBeVisible();
  });
});
