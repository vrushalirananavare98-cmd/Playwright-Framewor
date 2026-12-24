const { test, expect } = require('@playwright/test');
const { POmanager } = require('./pageobjects/POmanager');

test('login test case', async ({ page }) => {

    const poManager = new POmanager(page);

    const username = "vrushali.rananavare98@gmail.com"
    const password = "Test1234"
    const product = page.locator(".card-body");
    const prodcutsName = "ZARA COAT 3";

    const loginPage = poManager.getLoginPage();    
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(prodcutsName);
    await dashboardPage.navigateToCart();


    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductDisplayedInCart(prodcutsName);
    await cartPage.checkout();
    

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
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(username);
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
    await expect(page.getByText(username, {exact: true}).first()).toBeVisible();
    await expect(page.getByText("Country - India", {exact: true}).first()).toBeVisible();

})