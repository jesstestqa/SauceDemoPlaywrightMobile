const { BasePage } = require("./BasePage");

class SauceDemoCheckoutInfoPage extends BasePage{

    constructor(page, hasTouch){
        super(page, hasTouch);
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.zipCodeField = page.getByPlaceholder("Zip/Postal Code");
        this.continueBtn = page.locator('[data-test="continue"]');
        this.cancelBtn = page.getByRole("button", "cancel");
    }

    async fillInfoForm(first, last, zip){
        await this.firstNameField.fill(first);
        await this.lastNameField.fill(last);
        await this.zipCodeField.fill(zip);
    }

    async tapContinueBtn(){
        await this.press(this.continueBtn);
    }
}

module.exports = {SauceDemoCheckoutInfoPage}