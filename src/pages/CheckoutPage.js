class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.error = page.getByTestId('error');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.finishButton = page.getByTestId('finish');
    this.confirmation = page.locator('.complete-header');
  }

  async enterCustomer(first, last, zip) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
  }

  async continueCheckout() { await this.continueButton.click(); }
  async errorMessage() { return (await this.error.textContent())?.trim() || ''; }
  async getItemTotal() { return (await this.itemTotal.textContent())?.trim() || ''; }
  async finish() { await this.finishButton.click(); }
  async confirmationMessage() { return (await this.confirmation.textContent())?.trim() || ''; }
}

module.exports = { CheckoutPage };
