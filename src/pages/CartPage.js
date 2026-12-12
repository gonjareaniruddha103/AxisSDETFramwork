
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async hasProduct(name) {
    return (await this.cartItems.filter({ hasText: name }).count()) > 0;
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
