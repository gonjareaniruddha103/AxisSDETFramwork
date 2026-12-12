class InventoryPage {
  constructor(page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.names = page.locator('.inventory_item_name');
    this.prices = page.locator('.inventory_item_price');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async productCount() { return this.items.count(); }
  async sortBy(label) { await this.sortDropdown.selectOption({ label }); }

  async addProduct(productName) {
    const product = this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(productName) {
    const product = this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async cartCount() {
    return await this.cartBadge.count() ? this.cartBadge.textContent() : '0';
  }

  async openCart() { await this.cartLink.click(); }
  async productNames() { return this.names.allTextContents(); }
  async productPrices() { return this.prices.allTextContents(); }
}

module.exports = { InventoryPage };
