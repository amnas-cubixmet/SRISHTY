import {test,expect} from "@playwright/test";
import {searchPaths,localePath} from "../lib/search-pages";
const origin="https://www.srishty.shop";
test("all canonical and reciprocal localized pages render without JavaScript",async({browser,request})=>{
  const context=await browser.newContext({javaScriptEnabled:false});
  try{const page=await context.newPage();const sitemap=await (await request.get("/sitemap.xml")).text();
    for(const path of searchPaths){for(const locale of ["en","ml"] as const){
      const route=localePath(locale,path), url=new URL(route,origin).href;
      const response=await page.goto("http://127.0.0.1:3000"+route);expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang",locale+"-IN");
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",url);
      await expect(page.locator('link[hreflang="en-IN"]')).toHaveAttribute("href",new URL(path,origin).href);
      await expect(page.locator('link[hreflang="ml-IN"]')).toHaveAttribute("href",new URL(localePath("ml",path),origin).href);
      await expect(page.getByRole("heading",{level:1})).toHaveCount(1);
      expect(sitemap).toContain("<loc>"+url+"</loc>");
    }}
    expect(sitemap).not.toContain("srishty.vercel.app");
    expect((await request.get("/furniture/not-a-real-category")).status()).toBe(404);
  }finally{await context.close();}
});
test("product page preserves language and starting price",async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto("/furniture/product/cushioned-wooden-cot");
  await expect(page.getByRole("heading",{level:1})).toHaveText("Cushioned Wooden Cot");
  await expect(page.getByText("Starting from ₹10,999",{exact:true})).toBeVisible();
  await page.getByRole("link",{name:"മലയാളം",exact:true}).click();
  await expect(page).toHaveURL(/\/ml\/furniture\/product\/cushioned-wooden-cot$/);
  await expect(page.locator("html")).toHaveAttribute("lang","ml-IN");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test("known alternate hosts redirect to the canonical domain",async({request})=>{
  for(const host of ["srishty.shop","srishty.vercel.app"]){
    const response=await request.get("/furniture/beds?source=test",{headers:{host},maxRedirects:0});
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe("https://www.srishty.shop/furniture/beds?source=test");
  }
});
