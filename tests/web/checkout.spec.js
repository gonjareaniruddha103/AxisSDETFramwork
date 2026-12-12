const { test, expect } = require('../../src/fixtures/test');

test.describe('SauceDemo - Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('end-to-end checkout with two products', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);
    expect(await cartPage.hasProduct('Sauce Labs Backpack')).toBeTruthy();
    expect(await cartPage.hasProduct('Sauce Labs Bike Light')).toBeTruthy();

    await cartPage.checkout();
    await checkoutPage.enterCustomer('Aniruddha', 'Gonjare', '400083');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.itemTotal).toContainText('Item total');

    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });

  test('checkout cannot continue without required customer information', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.enterCustomer('', 'Gonjare', '400083');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('checkout rejects missing postal code', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.enterCustomer('Aniruddha', 'Gonjare', '');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
