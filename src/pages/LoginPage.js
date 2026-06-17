class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = this.page.getByPlaceholder('eg. user@user.com');
    this.passwordInput = this.page.getByPlaceholder('*******');
    this.loginButton = this.page.getByRole('button', { name: /^login$/i });
    this.headerName = this.page.locator('#product-sort');
  }

  async goto() {
    await this.page.goto('https://practice.qabrains.com/ecommerce/login', {
      waitUntil: 'domcontentloaded'
    });
  }

  async login(username, password) {
    await this.emailInput.waitFor({ state: 'visible' });
    await this.emailInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getWelcomeText() {
    await this.headerName.waitFor({ state: 'visible' });
    return await this.headerName.textContent();
  }
}

module.exports = { LoginPage };