const {test, expect, request} = require('@playwright/test');
const {customtest} = require("../e2e/fixtures/base");

customtest("fixtures demo",async({authonticatedPage})=>
{
// login to application/ create order  and verify the order has been created  from historic page 
await authonticatedPage.goto("https://rahulshettyacademy.com/client");

}
)