<<<<<<< HEAD

const { expect } = require('@playwright/test');
const { customtest } = require('./fixtures/base');

customtest("fixtures demo", async ({ authenticatedPage, createOrder, testDataOrder }) => {

    // Open application
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");

    // Navigate to My Orders
    await authenticatedPage.locator("button[routerlink*='myorders']").click();

    // Wait for orders to load
    await authenticatedPage.locator("tbody").waitFor();

    // Verify order is created
    await expect(authenticatedPage.getByText(createOrder.orderId) ).toBeVisible();

    console.log(testDataOrder.productName);


});
=======
const {test, expect, request} = require('@playwright/test');
const {customtest} = require("../e2e/fixtures/base");

customtest("fixtures demo",async({authonticatedPage})=>
{
// login to application/ create order  and verify the order has been created  from historic page 
await authonticatedPage.goto("https://rahulshettyacademy.com/client");

}
)
>>>>>>> feature/E2E-test
