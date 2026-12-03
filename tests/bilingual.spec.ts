import {test,expect} from "@playwright/test";
for(const width of [320,375,390,430,768,1024,1440]){
 test("Malayalam layout at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto("/ml");
  await expect(page.locator("html")).toHaveAttribute("lang","ml-IN");
  await expect(page.getByRole("heading",{level:1})).toHaveText("നിങ്ങളുടെ വീടിന് ഭംഗി പകരാൻ മികച്ച ഫർണിച്ചറുകൾ");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await expect(page.locator('a[href="/"][hreflang="en-IN"]')).toBeVisible();
  await expect(page.locator('link[rel="alternate"][hreflang="ml-IN"]')).toHaveCount(1);
  await page.reload();await expect(page.locator("html")).toHaveAttribute("lang","ml-IN");
 });
}
test("language switch and Malayalam product enquiry",async({page})=>{
 await page.goto("/");
 await page.getByRole("link",{name:"മലയാളം",exact:true}).click();
 await expect(page).toHaveURL(/\/ml$/);
 await expect(page.locator("html")).toHaveAttribute("lang","ml-IN");
 const href=await page.locator(".services-grid article a").first().getAttribute("href");
 expect(decodeURIComponent(href??"")).toContain("കുഷ്യനുള്ള തടിക്കട്ടിൽ");
 expect(decodeURIComponent(href??"")).toContain("₹10,999");
 await page.getByRole("link",{name:"EN",exact:true}).click();
 await expect(page.getByRole("heading",{level:1})).toHaveText("Premium Furniture. Affordable Prices.");
});
