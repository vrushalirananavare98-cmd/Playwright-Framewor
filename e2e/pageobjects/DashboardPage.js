class DashboardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.cart = page.locator("[routerlink='/dashboard/cart']");
    }

    async searchProductAddToCart(productName) {

        const count = await this.products.count();

        console.log("Total products:", count);

        for (let i = 0; i < count; i++) {

            const product = this.products.nth(i);

            const title = await product.locator("b").textContent();

            console.log("Product found:", title);

            if (title?.trim() === productName) {

                await product.getByRole("button", {
                    name: "Add To Cart"
                }).click();

                console.log("Product added to cart:", productName);
                return;
            }
        }

        throw new Error(`Product not found: ${productName}`);
    }

    async navigateToCart() {
        await this.cart.click();
    }
}

module.exports = DashboardPage;