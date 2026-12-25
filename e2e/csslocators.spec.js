const { test, expect } = require('./fixtures/base');


test('first test case', async ({ page }) => {
    // we have define the variable for repeated locators 
    const username = page.locator("#username");
    const signInBtn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a");


    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
 

    console.log(await page.title());

    await page.waitForTimeout(2000);

    // css locators , xpath 

    await  username.fill("student"); // use the username variable
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click(); // use sign button variable 
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signInBtn.click();
    await cardTitle.first().waitFor(); // wait out the post-click navigation before querying
    // console.log(await page.locator(".card-body a").textContent());
    //  if we have  multiple same vale of multiple locators then we can you below methods
    // console.log(await cardTitle.first().textContent()); // user cardtitle variable to find the css locator
    
    // console.log(await cardTitle.nth(1).textContent()); // user cardtitle variable to find the css locator
    // await expect(cardTitle.first()).toBeVisible();
    // await cardTitle.waitFor();
    const allTitles= await cardTitle.allTextContents();

    console.log(allTitles); 

    await page.waitForTimeout(5000);

});
 test.only('UI controls',async({page})=>
{

    const username = page.locator("#username");
    const signInBtn = page.locator("#signInBtn");
    const documentlink= page.locator("[href*='ocuments-request']");
    const dropdown = page.locator("select.form-control");// define the variable for dropdown
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await dropdown.selectOption("Consultant");
    await page.locator(".checkmark").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".checkmark").last().isChecked());
    await expect(page.locator(".checkmark").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked(); // action is perform outside the bracket then await should be in outside the bracket
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy(); // action is perform inside the bracket then await should be in inside the bracket
    await expect(documentlink).toHaveAttribute("class","blinkingText");
});

test.only('Child windows handling',async({browser})=>

{   const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentlink= page.locator("[href*='ocuments-request']");
    //brfore clicking we have to givr instruction to wait 
    const [newPage,]= await Promise.all([
        context.waitForEvent('page'),// listen for new page open promise -- pending,rejected, and fullfilled 

    documentlink.click(), //// new page opened 

    ])
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    
    


})