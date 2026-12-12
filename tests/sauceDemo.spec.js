const {test, expect} = require("@playwright/test");
const { SauceDemoLoginPage } = require("../pageobjects/SauceDemoLoginPage");
const { SauceDemoInventoryPage } = require("../pageobjects/SauceDemoInventoryPage");
const { SauceDemoCartPage } = require("../pageobjects/SauceDemoCartPage");
const { SauceDemoCheckoutInfoPage } = require("../pageobjects/SauceDemoCheckoutInfoPage");
const { SauceDemoCheckoutOverviewPage } = require("../pageobjects/SauceDemoCheckoutOverviewPage");
const { SauceDemoCheckoutCompletePage } = require("../pageobjects/SauceDemoCheckoutCompletePage");
const { TestData } = require("../utils/TestData");

let sauceDemoInventoryPage;
let sauceDemoCartPage;
let sauceDemoCheckoutInfoPage;
let sauceDemoCheckoutOverviewPage;
let sauceDemoCheckoutCompletePage;

test.beforeEach(async ({page}) => {
    const sauceDemoLoginPage = new SauceDemoLoginPage(page);
    sauceDemoInventoryPage = new SauceDemoInventoryPage(page);
    sauceDemoCartPage = new SauceDemoCartPage(page);
    sauceDemoCheckoutInfoPage = new SauceDemoCartPage(page);
    sauceDemoCheckoutInfoPage = new SauceDemoCheckoutInfoPage(page);
    sauceDemoCheckoutOverviewPage = new SauceDemoCheckoutOverviewPage(page);
    sauceDemoCheckoutCompletePage = new SauceDemoCheckoutCompletePage(page);

    await sauceDemoLoginPage.goToLoginPage();
    await sauceDemoLoginPage.validLogin(process.env.TEST_USERNAME, process.env.TEST_PASSWORD);
});

for(const product of TestData.products){
test(`Add ${product.name} to Cart`, async ()=>{
    await sauceDemoInventoryPage.addProductToCart(product.name);
    await sauceDemoInventoryPage.shoppingCartCount.scrollIntoViewIfNeeded();
    await expect(sauceDemoInventoryPage.shoppingCartCount).toHaveText("1");
    await sauceDemoInventoryPage.clickCartBtn();
    expect(await sauceDemoCartPage.verifyProductInCart(product.name, product.price));
})

test(`Remove ${product.name} from Cart`, async ()=>{
    await sauceDemoInventoryPage.addProductToCart(product.name);
    await sauceDemoInventoryPage.clickCartBtn();
    await expect(sauceDemoCartPage.getCartItem(product.name)).toBeVisible();
    await sauceDemoCartPage.removeProductFromCart(product.name);
    await expect(sauceDemoCartPage.getCartItem(product.name)).not.toBeVisible();
})

test(`Purchase ${product.name}`, async()=>{
    await sauceDemoInventoryPage.addProductToCart(product.name);
    await sauceDemoInventoryPage.clickCartBtn();
    await sauceDemoCartPage.tapCheckout();
    await sauceDemoCheckoutInfoPage.fillInfoForm("Jess", "Test", "80214");
    await sauceDemoCheckoutInfoPage.tapContinueBtn();
    expect( await sauceDemoCheckoutOverviewPage.verifyProductInfo(product.name, product.price));
    await sauceDemoCheckoutOverviewPage.tapFinishBtn();
    await expect(sauceDemoCheckoutCompletePage.orderConfirmedTxt).toHaveText("Thank you for your order!");
})
}