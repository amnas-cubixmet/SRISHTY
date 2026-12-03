import {test,expect} from "@playwright/test";
const ids=["cushioned-wooden-cot","glass-top-dining-set","wooden-cot-collection","teak-wood-sofa-set","wooden-bed"];
const prices=["10,999","16,000","3,700","4,500","5,500","6,500","7,500","24,999","13,999"];
for(const locale of ["en","ml"] as const) {
  for(const width of [320,375,390,768,1024,1440]) {
    test("priced catalogue "+locale+" "+width,async({page,request})=>{
      await page.setViewportSize({width,height:900});
      await page.goto(locale==="en"?"/":"/ml");
      const grid=page.locator("#product-prices");
      await expect(grid.locator("article")).toHaveCount(5);
      await expect(grid.locator(".starting-price strong")).toHaveText(prices.map(p=>"₹"+p));
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      for(const id of ids){
        const card=grid.locator('[data-product="'+id+'"]');
        await expect(card.locator("img")).toHaveAttribute("alt",/.+/);
        await card.scrollIntoViewIfNeeded();
        await expect.poll(()=>card.locator("img").evaluate(img=>(img as HTMLImageElement).complete&&(img as HTMLImageElement).naturalWidth>0)).toBeTruthy();
        const response=await request.get("/images/furniture/catalogue/"+id+".webp");
        expect(response.ok()).toBeTruthy();
        const link=new URL((await card.locator(".catalogue-enquiry").getAttribute("href"))!);
        expect(link.origin+link.pathname).toBe("https://wa.me/918547205939");
        const firstPrice=await card.locator(".starting-price strong").first().innerText();
        expect(link.searchParams.get("text")).toContain(firstPrice);
        expect(link.searchParams.get("text")).toContain(await card.locator("h3").innerText());
      }
      const variants=grid.locator(".catalogue-variants a");
      await expect(variants).toHaveCount(5);
      for(let i=0;i<5;i++){
        const variant=variants.nth(i);
        const url=new URL((await variant.getAttribute("href"))!);
        expect(url.searchParams.get("text")).toContain("₹"+prices[i+2]);
        expect(url.searchParams.get("text")).toContain(await variant.locator(".variant-name").innerText());
      }
    });
  }
}
