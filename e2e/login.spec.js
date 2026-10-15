const { test, expect } = require('./fixtures/base');

test.only('login test case', async ({ page }) => {
       
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("#userEmail").fill("vrushali.rananavare98@gmail.com");
    await page.locator("#userPassword").fill("Test1234");

    await page.locator("[value='Login']").click();


    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles);
    await page.waitForTimeout(4000);

});