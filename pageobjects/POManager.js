const { SauceDemoLoginPage } = require("./SauceDemoLoginPage");
const { SauceDemoInventoryPage } = require("./SauceDemoInventoryPage");
const { SauceDemoCartPage } = require("./SauceDemoCartPage");
const { SauceDemoCheckoutInfoPage } = require("./SauceDemoCheckoutInfoPage");
const { SauceDemoCheckoutOverviewPage } = require("./SauceDemoCheckoutOverviewPage");
const { SauceDemoCheckoutCompletePage } = require("./SauceDemoCheckoutCompletePage");

class POManager {

    constructor(page, hasTouch){
        this.page = page;
        this.hasTouch = hasTouch;

        this.sauceDemoLoginPage = new SauceDemoLoginPage(page, hasTouch);
        this.sauceDemoInventoryPage = new SauceDemoInventoryPage(page, hasTouch);
        this.sauceDemoCartPage = new SauceDemoCartPage(page, hasTouch);
        this.sauceDemoCheckoutInfoPage = new SauceDemoCheckoutInfoPage(page, hasTouch);
        this.sauceDemoCheckoutOverviewPage = new SauceDemoCheckoutOverviewPage(page, hasTouch);
        this.sauceDemoCheckoutCompletePage = new SauceDemoCheckoutCompletePage(page, hasTouch);
    }

    getLoginPage(){
        return this.sauceDemoLoginPage;
    }

    getInventoryPage(){
        return this.sauceDemoInventoryPage;
    }

    getCartPage(){
        return this.sauceDemoCartPage;
    }

    getCheckoutInfoPage(){
        return this.sauceDemoCheckoutInfoPage;
    }

    getCheckoutOverviewPage(){
        return this.sauceDemoCheckoutOverviewPage;
    }

    getCheckoutCompletePage(){
        return this.sauceDemoCheckoutCompletePage;
    }
}

module.exports = { POManager };