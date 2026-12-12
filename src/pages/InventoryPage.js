
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.names = page.locator('.inventory_item_name');
    this.prices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('.product_sort_container');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async productCount() {
    return await this.items.count();
  }

  async sortBy(label) {
    const options = {
      'Price (low to high)': 'lohi',
      'Name (A to Z)': 'az',
      'Price (high to low)': 'hilo',
      'Name (Z to A)': 'za'
    };

    const value = options[label];

    if (!value) {
      throw new Error(`Invalid sorting option: ${label}`);
    }

    await this.sortDropdown.waitFor({ state: 'visible' });
    await this.sortDropdown.selectOption(value);
  }

  async addProduct(productName) {
    const product = this.items.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(productName) {
    const product = this.items.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async cartCount() {
    if (await this.cartBadge.count() === 0) return '0';
    return await this.cartBadge.textContent();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async productNames() {
    return await this.names.allTextContents();
  }

  async productPrices() {
    return await this.prices.allTextContents();
  }
}

module.exports = { InventoryPage };
