class BasePage {

    constructor(page, hasTouch){
        this.page = page;
        this.hasTouch = hasTouch;
    }

    async press(locator){
        if(this.hasTouch){
            await locator.tap();
        } else {
            await locator.click();
        }
    }
}

module.exports = {BasePage}