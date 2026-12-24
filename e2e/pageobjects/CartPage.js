class CartPage{
    constructor(page){
        {
         this.page = page;
        this.cartProducts = page.locator ("div li");
        this.ProductText = page.locator("h3:has-text('ZARA COAT 3')");
        this.cart = page.locator("[routerlink='/dashboard/cart']");
        this.order = page.locator("button[routerlink='/dashboard/myorders']");
        this.checkoutButton = page.locator("text=Checkout");

        }


}
async VerifyProductDisplayedInCart(productName){
    await this.cartProducts.waitFor();
    const bool = await this.getProductLocator(productName).isVisible();
    expect(bool).toBeTruthy();
}
async checkout(){
    await this.checkoutButton.click();

}
 getProductLocator(productName){
    return this.page.locator("h3:has-text('"+productName+"')");
 }
}