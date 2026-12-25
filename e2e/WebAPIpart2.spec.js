const { test, expect } = require('@playwright/test');

let webContext;

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("vrushali.rananavare98@gmail.com");
  await page.locator("#userPassword").fill("Test1234");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await context.storageState({ path: 'state.json' });
  webContext = await browser.newContext({ storageState: 'state.json' });
});

test.only('login test case', async () => {
  const email = "vrushali.rananavare98@gmail.com";
  const productName = "ZARA COAT 3";
  const page = await webContext.newPage();
  const product = page.locator(".card-body");

  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);

  const count = await product.count();
  for (let i = 0; i < count; i++) {
    if (await product.nth(i).locator("b").textContent() === productName) {
      await product.nth(i).locator("text=Add To Cart").click();
      break;
    }
  }

  await page.locator("[routerlink*='cart']").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();

  await page.locator("[placeholder='Select Country']").pressSequentially("ind");
  const dropdown = page.locator(".ta-results");
  await dropdown.locator("button").first().waitFor();
  const optionsCount = await dropdown.locator("button").count();
  for (let i = 0; i < optionsCount; ++i) {
    const text = await dropdown.locator("button").nth(i).textContent();
    if (text.trim() === "India") {
      await dropdown.locator("button").nth(i).click();
      break;
    }
  }

  await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderid);

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor();
  const rows = page.locator("tbody tr");
  for (let i = 0; i < await rows.count(); i++) {
    const roworderID = await rows.nth(i).locator("th").textContent();
    if (orderid.includes(roworderID)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }

  const orderDetails = await page.locator(".col-text").textContent();
  expect(orderid.includes(orderDetails)).toBeTruthy();
});