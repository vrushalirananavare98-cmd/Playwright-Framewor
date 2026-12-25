const { test, expect } = require('./fixtures/base');
test.setTimeout(60000);
const slowExcept= expect.configure({timeout:9000});// added timeout for only test case 
test.only('Playwright speccial locators ', async ({ page }) => {
test.only('Playwright special locator _test', async ({ page }) => {
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("abc123");
await page.getByRole("button",{name:'submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();// isvisible it is giving boolean values it is true or false 

// 5 sec timeout for expect assertion 
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000});// toBeVisible it is applying the assersion on that not if it is not true it will fail
await page.getByRole("link",{name:'Shop'}).click();
await slowExcept(page.locator(".my-4").first()).toHaveText("Shop Name");
await page.locator("app-card").filter({hasText:'iphone X'}).getByRole("button").click();

})
