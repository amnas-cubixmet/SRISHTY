import { expect, test } from "@playwright/test";

for (const preference of ["reduce", "no-preference"] as const) {
  test("section and gallery transitions with " + preference, async ({page}) => {
    await page.setViewportSize({width:390, height:844});
    await page.emulateMedia({reducedMotion:preference});
    await page.addInitScript(() => document.addEventListener("animationstart", event => {
      if (event.target instanceof HTMLElement) event.target.dataset.observedAnimation = event.animationName;
    }));
    await page.goto("/");
    const name = preference === "reduce" ? "reveal-tone" : "reveal-up";
    await expect(page.locator("h1")).toHaveAttribute("data-observed-animation", name);
    const section = page.locator("#furniture .section-head");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveAttribute("data-observed-animation", name);
    await expect(section).toHaveCSS("opacity", "1");
    if (preference === "reduce") await expect(section).toHaveCSS("transform", "none");
    await page.getByRole("button",{name:"Dining", exact:true}).click();
    await expect(page.locator(".gallery-item").first()).toHaveAttribute("data-observed-animation",name);
    await expect(page.locator(".floating")).toHaveAttribute("href",/^https:\/\/wa\.me\/918547205939\?text=/);
  });
}

test("server-rendered SEO, critical photo and location without JavaScript", async ({browser, request}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3000/");
    const canonical = new URL("/", process.env.NEXT_PUBLIC_SITE_URL || "https://srishty.vercel.app").href;
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).href).toBe(canonical);
    expect(new URL((await page.locator('meta[property="og:url"]').getAttribute("content"))!).href).toBe(canonical);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content","summary_large_image");
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    const [business,service] = schema["@graph"];
    expect(business).toMatchObject({"@type":"FurnitureStore",name:"Srishty Interiors",url:canonical,telephone:"+918547205939",address:{addressLocality:"Kothamangalam"}});
    expect(service.provider["@id"]).toBe(business["@id"]);
    expect((await (await request.get("/sitemap.xml")).text())).toContain("<loc>"+canonical+"</loc>");
    expect((await (await request.get("/robots.txt")).text())).toContain(canonical+"sitemap.xml");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".hero-photo img")).toHaveAttribute("loading","eager");
    await expect(page.locator('link[as="image"][rel="preload"]')).toHaveCount(1);
    await expect(page.getByRole("link",{name:"Get directions"})).toHaveAttribute("href",business.hasMap);
    await expect(page.locator("#contact")).toBeVisible();
  } finally { await context.close(); }
});

test("offer journey, product messages and confirmed starting prices", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Discover Offers" }).click();
  await expect(page).toHaveURL(/#offers$/);
  const offers = page.locator("#offers");
  await expect(offers.getByRole("heading")).toHaveText("Discover Our Furniture Offers");
  const generalLink = await offers.getByRole("link", { name: "Ask About Offers" }).getAttribute("href");
  const enquiry = new URL(generalLink!);
  expect(enquiry.origin + enquiry.pathname).toBe("https://wa.me/918547205939");
  expect(enquiry.searchParams.get("text")).toMatch(/available offers.*best prices/);
  const productLink = await page.locator('[data-product="cushioned-wooden-cot"] .catalogue-enquiry').getAttribute("href");
  expect(new URL(productLink!).searchParams.get("text")).toContain("Cushioned Wooden Cot starting from ₹10,999");
  await expect(page.locator("#product-prices article")).toHaveCount(5);
  await expect(page.locator('[data-product="wooden-cot-collection"] .catalogue-variants li')).toHaveCount(5);
  await page.getByRole("button", { name: "View Slatted dining set" }).click();
  const dialog = page.getByRole("dialog");
  const galleryLink=await dialog.getByRole("link", { name: "Enquire on WhatsApp" }).getAttribute("href");
  expect(new URL(galleryLink!).searchParams.get("text")).toContain("Slatted dining set");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("[aria-live]")).toContainText("Corner lounge set");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  const prices = page.locator("#product-prices .starting-price");
  await expect(prices).toHaveCount(9);
  for (const price of ["10,999","16,000","3,700","4,500","5,500","6,500","7,500","24,999","13,999"]) {
    await expect(page.locator("#product-prices").getByText("₹"+price,{exact:true})).toBeVisible();
  }
  await expect(page.locator("#offers")).not.toContainText("₹");
});

test("Malayalam product prices match the English catalogue", async ({page}) => {
  await page.goto("/ml");
  const prices=page.locator("#product-prices .starting-price");
  await expect(prices).toHaveCount(9);
  await expect(prices.first()).toContainText("മുതൽ");
  await expect(prices.first()).toContainText("₹10,999");
  await expect(prices.last()).toContainText("₹13,999");
});
