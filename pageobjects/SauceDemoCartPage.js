const { BasePage } = require("./BasePage");

class SauceDemoCartPage extends BasePage{

    constructor(page, hasTouch){
        super(page, hasTouch);
        this.cartList = page.locator('.cart_list');
        this.cartItems = page.locator('.cart_list .cart_item');
        this.productNametxt = this.cartList.locator('[data-test="inventory-item-name"]');
        this.productPrice = this.cartList.locator('[data-test="inventory-item-price"]');
        this.removeBackpackBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.checkoutBtn = page.locator('[data-test="checkout"]');
        this.continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
    }

    getCartItem(productName){
    return this.cartItems.filter({
        has: this.page.getByText(productName, {exact: true})});
    }

    async removeProductFromCart(productName){
    const cartItem = this.getCartItem(productName);
    await this.press(cartItem.getByRole("button", {name: "Remove"}));
    }

    async tapCheckout(){
        await this.press(this.checkoutBtn)
    }

    async verifyProductInCart(expectedName, expectedPrice){
        const cartItem = this.getCartItem(expectedName);
        const productPrice = cartItem.locator('[data-test="inventory-item-price"]');

        return (await productPrice.textContent()) === expectedPrice;
    }
}

module.exports = {SauceDemoCartPage}