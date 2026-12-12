
const { test, expect } = require('../../src/fixtures/test');

test.describe('SauceDemo - Inventory and cart', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('WEB_006 - Product listing shows six products', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('WEB_007 - Sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Price (low to high)');

    const actual = (await inventoryPage.productPrices())
      .map(price => Number(price.replace('$', '')));

    console.log('Actual prices:', actual);

    expect(actual).toEqual([...actual].sort((a, b) => a - b));
  });

  test('WEB_008 - Sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Name (A to Z)');

    const actual = await inventoryPage.productNames();

    expect(actual).toEqual(
      [...actual].sort((a, b) => a.localeCompare(b))
    );
  });

  test('WEB_009 - Add two products and remove one; cart badge updates', async ({ inventoryPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeProduct('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});
