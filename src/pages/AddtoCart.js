class AddtoCart {
  constructor(page) {
    this.page = page;
    this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart' }).nth(0);
    this.cartIcon = this.page.locator('#ecommerce-header > div > div > div > span > span');
    this.cartCount = this.page.locator('#ecommerce-header > div > div > div > span');
  }

  async addToCart() {
      await this.addToCartButton.click();
      await this.cartIcon.waitFor({ state: 'visible' });
      this.cartCount.click()
  }

}

module.exports = { AddtoCart };
