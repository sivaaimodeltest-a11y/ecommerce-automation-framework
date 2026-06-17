const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');

test('User login redirects to dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('test@qabrains.com', 'Password123');

  await expect(page).toHaveURL(/ecommerce/i);
  await expect(page.locator('body')).toContainText(/products|dashboard/i);
});
