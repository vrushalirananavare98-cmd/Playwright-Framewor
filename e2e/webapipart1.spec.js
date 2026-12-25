<<<<<<< HEAD
const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail:"vrushali.rananavare98@gmail.com",userPassword:"Test1234"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
//Fixtures & Pageobject
test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:loginPayLoad
    })//200,201,
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);
 
    //Create Order API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data : orderPayLoad,
        headers:{
                    'Authorization' :token,
                    'Content-Type'  : 'application/json'
                },
    })
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});
 
 
//create order is success
test('@API Place the order', async ({page})=>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
 
 
    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order
 
=======
    const { test,expect,request } = require('./fixtures/base');
    const loginpayload= {userEmail:"vrushali.rananavare98@gmail.com",userPassword:"Test1234"}

    test.beforeAll( async ()=>
    {
        const apiContext = await request.newContext();
        const loginresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {data:loginpayload})
        
        expect(loginresponse.ok()).toBeTruthy
        const loginresopnseJason= await loginresponse.json();
        const token = loginresopnseJason.token;
        console.log(token)
    
    });


test('login test case', async ({ page }) => {
    const email = "vrushali.rananavare98@gmail.com"
    const product = page.locator(".card-body");
    const prodcutsName = "ZARA COAT 3";
    const Country = 
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Test1234");

    await page.locator("[value='Login']").click();


    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles);
    await page.waitForTimeout(4000);
     // add to cart
    const count = await product.count()
    for (let i=0; i<count; i++)
    {
    if(await product.nth(i).locator("b").textContent() === prodcutsName)
    
    {
    await product.nth(i).locator("text = Add To Cart").click();
    break;
    }
}
   await page.locator("[routerlink='/dashboard/cart']").click();
  await  page.locator ("div li").first().waitFor();

   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
   await page.locator("[placeholder='Select Country']").pressSequentially("ind");
   const dropdown = page.locator(".ta-results");
   await dropdown.locator("button").first().waitFor();
    const optionsCount = await dropdown.locator("button").count();
   for(let i = 0; i< optionsCount; ++i)
    {
        let text = await dropdown.locator("button").nth(i).textContent();

        if(text === " India")
            
    {
        await dropdown.locator("button").nth(i).click();
        break;
 
    }
    }
    await expect (page.locator(".text-validated").first()).toHaveValue("4542 9931 9292 2293");
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit ").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderid = await(page.locator(".em-spacer-1 .ng-star-inserted")).textContent();
    console.log(orderid);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    // using for loop for the indentifying the actual order id and iterating those

    for(let i=0; i<await rows.count(); i++)
    {
        const roworderID = await rows.nth(i).locator("th").textContent();
        if(orderid.includes(roworderID))
            {
                await rows.nth(i).locator("button").first().click();
                break;
            }
       
    }
    const orderDetails = await page.locator(".col-text").textContent();
    expect(orderid.includes(orderDetails)).toBeTruthy();
    await expect(page.getByText(email, {exact: true}).first()).toBeVisible();
    await expect(page.getByText("Country - India", {exact: true}).first()).toBeVisible();

});
>>>>>>> feature/E2E-test
