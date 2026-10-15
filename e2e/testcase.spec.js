const { test, expect } = require('./fixtures/base');

test('first test case', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    console.log(await page.title());

    await page.waitForTimeout(2000);

});

// test('page playwright test case', async ({ page }) => {

//     await page.goto('https://google.com');

//     console.log(await page.title());

//     await expect(page).toHaveTitle(/cp/);

//     await page.waitForTimeout(2000);

// });