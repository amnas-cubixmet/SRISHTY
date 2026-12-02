import {test,expect} from "@playwright/test";
for(const width of [320,360,375,390,414,430,768,1024,1280,1440,1920]){
test("layout "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/");await expect(page.getByRole("heading",{level:1})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.locator("#contact")).toBeAttached();await page.locator("main img").evaluateAll(images=>images.forEach(image=>{(image as HTMLImageElement).loading="eager"}));await expect.poll(()=>page.locator("main img").evaluateAll(images=>images.every(image=>{const img=image as HTMLImageElement;return img.complete&&img.naturalWidth>0})),{timeout:25000}).toBe(true);await page.screenshot({path:"test-results/layout-"+width+".png",fullPage:true});});
}
test("mobile navigation, filtering, dialog, contact",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/");await page.getByRole("button",{name:"Open menu"}).click();await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Gallery"}).click();await expect(page.getByRole("button",{name:"Open menu"})).toBeVisible();await page.getByRole("button",{name:"Dining",exact:true}).click();await expect(page.locator(".gallery-item")).toHaveCount(2);await page.locator(".gallery-item").first().click();await expect(page.getByRole("dialog")).toBeVisible();await page.keyboard.press("Escape");await expect(page.getByRole("dialog")).not.toBeVisible();await expect(page.locator("a[href='tel:+918547205939']").first()).toBeAttached();await expect(page.getByRole("link",{name:"Get directions"})).toHaveAttribute("href","https://maps.app.goo.gl/fRv7JPyFhAcWp5bK9?g_st=ic");await page.getByLabel("Your name").fill("Test");await page.getByLabel("Phone number").fill("123");await page.getByLabel("Interested in").selectOption("Other enquiry");await page.getByLabel("Tell us a little more").fill("A chair");await page.getByRole("button",{name:"Send via WhatsApp"}).click();await expect(page.locator("form").getByRole("alert")).toBeVisible();});

test("active navigation follows clicks and scrolling", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const desktop=page.getByRole("navigation",{name:"Main navigation"});
  await expect(desktop.getByRole("link",{name:"Home"})).toHaveAttribute("aria-current","location");
  await desktop.getByRole("link",{name:"Furniture"}).click();
  await expect(desktop.getByRole("link",{name:"Furniture"})).toHaveAttribute("aria-current","location");
  await page.locator("#gallery").evaluate(el=>el.scrollIntoView());
  await expect(desktop.getByRole("link",{name:"Gallery"})).toHaveAttribute("aria-current","location");
  await page.setViewportSize({width:390,height:844});
  await page.locator("#about").evaluate(el=>el.scrollIntoView());
  const mobile=page.getByRole("navigation",{name:"Mobile navigation"});
  // Hit the sticky control in viewport coordinates. Locator auto-scroll can change the section under test.
  const toggle=await page.getByRole("button",{name:"Open menu"}).boundingBox();
  if (!toggle) throw new Error("Mobile menu toggle is missing");
  const openMenu=()=>page.mouse.click(toggle.x+toggle.width/2,toggle.y+toggle.height/2);
  await openMenu();
  await expect(mobile.getByRole("link",{name:"About"})).toHaveAttribute("aria-current","location");
  await mobile.getByRole("link",{name:"Contact",exact:true}).click();
  await openMenu();
  await expect(mobile.getByRole("link",{name:"Contact",exact:true})).toHaveAttribute("aria-current","location");
});

for(const width of [390,1440]){
  test("motion remains visible after scroll and page resume "+width,async({page})=>{
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCSS("opacity","1");
    const target=page.locator("#furniture .section-head");
    await target.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
    await page.evaluate(()=>{document.dispatchEvent(new Event("visibilitychange"));window.dispatchEvent(new Event("pageshow"));});
    await expect(target).toHaveCSS("opacity","1");
    await expect(target).toHaveCSS("transform","none");
    await page.emulateMedia({reducedMotion:"reduce"});
    await expect(target).toHaveCSS("opacity","1");
    await expect(target).toHaveCSS("transform","none");
  });
}

test("location map and supplied directions link",async({page})=>{await page.route("https://maps.google.com/**",route=>route.fulfill({status:200,contentType:"text/html",body:"<html><body>Map test</body></html>"}));await page.setViewportSize({width:320,height:800});await page.goto("/");const location=page.locator("#location");await expect(location.locator("iframe")).toHaveCount(0);await location.scrollIntoViewIfNeeded();await expect(location.getByRole("heading",{name:"Visit Srishty Interiors"})).toBeVisible();await expect(location.locator("iframe")).toHaveAttribute("src",/output=embed/);await expect(location.getByRole("link",{name:"Get directions"})).toHaveAttribute("href","https://maps.app.goo.gl/fRv7JPyFhAcWp5bK9?g_st=ic");});
