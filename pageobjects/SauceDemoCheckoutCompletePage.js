const { BasePage } = require("./BasePage");

class SauceDemoCheckoutCompletePage extends BasePage{
    
    constructor(page, hasTouch){
        super(page, hasTouch);
        this.orderConfirmedTxt = page.locator('.complete-header');
        this.homeBtn = page.getByRole("button", "Back Home");
    }

}

module.exports = {SauceDemoCheckoutCompletePage};