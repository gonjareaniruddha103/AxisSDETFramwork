
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Customer information locators
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');

    // Checkout buttons and validation
    this.continueButton = page.locator('#continue');
    this.error = page.locator('[data-test="error"]');

    // Checkout overview
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.finishButton = page.locator('#finish');

    // Order confirmation
    this.confirmation = page.locator('.complete-header');
    this.backHomeButton = page.locator('#back-to-products');
  }

  async enterCustomer(first, last, zip) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
  }

  async continueCheckout() {
    await this.continueButton.click();
  }

  async errorMessage() {
    return (await this.error.textContent())?.trim() || '';
  }

  async getItemTotal() {
    return (await this.itemTotal.textContent())?.trim() || '';
  }

  async finish() {
    await this.finishButton.click();
  }

  async confirmationMessage() {
    return (await this.confirmation.textContent())?.trim() || '';
  }

  async backToProducts() {
    await this.backHomeButton.click();
  }
}

module.exports = { CheckoutPage };
