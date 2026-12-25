
const base = require('@playwright/test');

exports.test = base.test.extend({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/client");

        await page.locator("#userEmail").fill(process.env.USER_EMAIL);
        await page.locator("#userPassword").fill(process.env.USER_PASSWORD);

        await page.locator("[value='Login']").click();

        await page.waitForLoadState('networkidle');

        await use(page);

        await context.close();
    }

});

exports.expect = base.expect;
exports.request = base.request;
