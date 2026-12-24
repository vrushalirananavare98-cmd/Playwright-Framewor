const { test, expect } = require('./fixtures/base');

// User Registation form 
test.only ('User Register form', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("a.text-reset").click();
    await page.locator("#firstName").fill("Priyanka");
    await page.getByPlaceholder("Last Name").fill("Jankar");
    await page.locator("#userEmail").fill("mbqfjy2217@minitts.net");
    await page.locator("#userMobile").fill("7410520384");
    // await page.locator("select[formcontrolname='occupation']");
    await page.selectOption('select[formcontrolname="occupation"]', 'Engineer');

    // input is thhe tag name and selector and value 
    await page.check('input[type="radio"][value="Female"]');    // await page.locator('/html/body/app-root/app-register/div[1]/section[2]/div/div[2]/form/div[3]/div[2]/label[3]/input').check();
    await page.locator("#userPassword").fill('Test1234');
    await page.locator("#confirmPassword").fill('Test1234');
    await page.locator("[type='checkbox']").check();
    await page.locator("#login").click();
    // await page.waitForTimeout(40000);
    await expect(page.locator(".headcolor")).toBeVisible({ timeout: 15000 });
    await page.locator("button.btn-primary").click();
    await page.locator("#userEmail").fill("mbqfjy2217@minitts.net");
    await page.locator("#userPassword").fill("Test1234");
    await page.locator("[type='submit']").click();
    await expect(page.locator("selector-for-success-message")).toBeVisible({ timeout: 5000 });


});
 
