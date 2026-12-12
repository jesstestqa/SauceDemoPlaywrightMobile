const { BasePage } = require("./BasePage");

class SauceDemoInventoryPage extends BasePage{

    constructor(page, hasTouch){
        super(page, hasTouch);
        this.inventoryItems = page.locator('.inventory_item');
        this.backpageProductImage = page.locator('[data-test="inventory-item-sauce-labs-backpack-img"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.addBackpackToCartBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartBtn = page.locator('[data-test="shopping-cart-link"]');
        this.shoppingCartCount = page.locator('[data-test="shopping-cart-badge"]');
    }

    getInventoryItem(productName){
    return this.inventoryItems.filter({
        has: this.page.getByText(productName, {exact: true})
    });
    }

    async addProductToCart(productName){
    const product = this.getInventoryItem(productName);

    await this.press(
        product.getByRole("button", {name: "Add to cart"})
    );
    }

    async getProductPrice(productName){
        const product = this.getInventoryItem(productName);
        return product.locator('.inventory_item_price');
    }

    async clickCartBtn(){
        await this.press(this.cartBtn);
    }



}

module.exports = {SauceDemoInventoryPage}