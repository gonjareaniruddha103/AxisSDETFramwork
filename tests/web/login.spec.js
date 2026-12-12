const { test, expect } = require('../../src/fixtures/test');

test.describe('SauceDemo - Login', () => {
  test('WEB_001 valid credentials login successfully', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('WEB_002 invalid password shows error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  test('WEB_003 invalid username is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('wrong_user', 'secret_sauce');
    await expect(loginPage.error).toBeVisible();
  });

  test('WEB_004 blank credentials show validation', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText('Username is required');
  });

  test('WEB_005 locked out user is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.error).toContainText('locked out');
  });
});
