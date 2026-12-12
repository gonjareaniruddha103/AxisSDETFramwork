
const { test, expect } = require('../../src/fixtures/test');

test.describe('SauceDemo - Checkout', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('WEB_021 - End-to-end checkout with two products', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    page
  }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);

    expect(await cartPage.hasProduct('Sauce Labs Backpack')).toBeTruthy();
    expect(await cartPage.hasProduct('Sauce Labs Bike Light')).toBeTruthy();

    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await checkoutPage.enterCustomer('Aniruddha', 'Gonjare', '400083');
    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(checkoutPage.itemTotal).toContainText('Item total');

    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(checkoutPage.confirmation)
      .toHaveText('Thank you for your order!');
  });

  test('WEB_022 - Checkout rejects missing first name', async ({
    inventoryPage,
    cartPage,
    checkoutPage
  }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.enterCustomer('', 'Gonjare', '400083');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.error)
      .toContainText('First Name is required');
  });

  test('WEB_023 - Checkout rejects missing postal code', async ({
    inventoryPage,
    cartPage,
    checkoutPage
  }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.enterCustomer('Aniruddha', 'Gonjare', '');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.error)
      .toContainText('Postal Code is required');
  });

});
