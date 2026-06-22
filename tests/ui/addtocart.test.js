const { test, expect } = require('@playwright/test');
const { AddtoCart } = require('../../src/pages/AddtoCart');
const { LoginPage } = require('../../src/pages/LoginPage');


test('add Products to Cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const addtoCart = new AddtoCart(page);
  await loginPage.goto();
  await loginPage.login('test@qabrains.com', 'Password123');
  await expect(page.getByText('Sample Shirt Name')).toBeVisible();
  await addtoCart.addToCart();
});
