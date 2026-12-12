
const { test, expect } = require('../../src/fixtures/test');
const { CartPage } = require('../../src/pages/CartPage');

test.describe('SauceDemo - Cart', () => {

  test.beforeEach(async ({ loginPage, page }) => {
    // Login
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add first product
    await page.locator('.inventory_item button').first().click();

    // Open cart
    await page.locator('.shopping_cart_link').click();
  });

  test('WEB_011 Cart page displays correctly', async ({ page }) => {
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');
  });

  test('WEB_012 Added product is displayed in cart', async ({ page }) => {
    const cartPage = new CartPage(page);

    expect(await cartPage.hasProduct('Sauce Labs Backpack')).toBeTruthy();
  });

  test('WEB_013 Checkout button is visible', async ({ page }) => {
    const cartPage = new CartPage(page);

    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('WEB_014 Checkout button navigation', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

});
