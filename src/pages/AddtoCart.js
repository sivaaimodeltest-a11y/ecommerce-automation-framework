class AddtoCart {
  constructor(page) {
    this.page = page;
    this.productTitle = '.product-title';
    this.addToCartButton = '.add-to-cart';
    this.cartCount = '#cart-count';
  }

  async addToCart() {
    await this.page.click(this.addToCartButton);
  }

  async getCartCount() {
    return await this.page.textContent(this.cartCount);
  }
}

module.exports = { AddtoCart };
