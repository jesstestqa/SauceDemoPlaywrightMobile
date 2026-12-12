const { BasePage } = require("./BasePage");

class SauceDemoCheckoutOverviewPage extends BasePage{

    constructor(page, hasTouch){
        super(page, hasTouch);
        this.finishBtn = page.locator('[data-test="finish"]');
        this.cancelBtn = page.locator('[data-test="cancel"]');
        this.productName = page.locator('[data-test="inventory-item-name"]');
        this.productPrice = page.locator('[data-test = "inventory-item-price"]');
    }

    async verifyProductInfo(expectedName, expectedPrice){
        return (await this.productName.textContent()) === expectedName  
        && (await this.productPrice.textContent()) ===expectedPrice;
    }

    async tapFinishBtn(){
        await this.press(this.finishBtn)
    }

}

module.exports = {SauceDemoCheckoutOverviewPage}