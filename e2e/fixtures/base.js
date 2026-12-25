<<<<<<< HEAD

const base = require('@playwright/test');

exports.customtest = base.test.extend({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/client");

        await page.locator("#userEmail").fill("vrushali.rananavare98@gmail.com");
        await page.locator("#userPassword").fill("Test1234");

        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');

        await use(page);

        await context.close();
    },

    createOrder: async ({ request }, use) => {

        const loginPayLoad = {
            userEmail: "vrushali.rananavare98@gmail.com",
            userPassword: "Test1234"
        };

        const orderPayLoad = {
            orders: [{
                country: "Cuba",
                productOrderedId: "6960eac0c941646b7a8b3e68"
            }]
        };

        // Login API
        const loginResponse = await request.post(
            "https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayLoad
            }
        );

        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;

        console.log("Token:", token);

        // Create Order API
        const orderResponse = await request.post(
            "https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayLoad,
                headers: {
                    Authorization: token,
                    'Content-Type': 'application/json'
                }
            }
        );

        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);

        const orderId = orderResponseJson.orders[0];

        await use({ token, orderId });
        // tear down code if needed
    
    },
        testDataOrder: {
            productName: "adidas original",
            userEmail: "vrushali.rananavare98@gmail.com",
            userPassword: "Test1234"
        }
});
=======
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
>>>>>>> feature/E2E-test
