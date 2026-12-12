const { BasePage } = require("./BasePage");

class SauceDemoLoginPage extends BasePage {

    constructor(page, hasTouch){
    super(page, hasTouch);
    this.emailField = page.getByPlaceholder("Username");
    this.passwordField = page.getByPlaceholder("Password");
    this.loginBtn = page.getByRole("button", {name: "Login"});
    this.firstProduct = page.locator('.card-body b').nth(0);
    }

    async goToLoginPage(){
        await this.page.goto('/');
    }

    async validLogin(username, password){
            await this.emailField.fill(username);
            await this.passwordField.fill(password);
            await this.press(this.loginBtn);
            await this.page.waitForLoadState('networkidle');
    }

}
module.exports = {SauceDemoLoginPage}