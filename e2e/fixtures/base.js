const base = require('@playwright/test');


exports.customtest = base.test.extend(
{
authonticatedPage : async({browser},use)=>
{
const Context = await browser.newContext();
const page = await Context.newPage();
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("vrushali.rananavare98@gmail.com");
await page.locator("#userPassword").fill("Test1234");
await page.locator("[value='Login']").click();
await page.waitForLoadState('networkidle');
await use(page);

}
}
);
