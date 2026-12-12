const { test, expect } = require('../../src/fixtures/test');

test.describe('SauceDemo - Inventory and cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('product listing shows six products', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Price (low to high)');
    const actual = (await inventoryPage.productPrices()).map(p => Number(p.replace('$', '')));
    expect(actual).toEqual([...actual].sort((a, b) => a - b));
  });

  test('sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Name (A to Z)');
    const actual = await inventoryPage.productNames();
    expect(actual).toEqual([...actual].sort((a, b) => a.localeCompare(b)));
  });

  test('add two products and remove one; cart badge updates', async ({ inventoryPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.removeProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
