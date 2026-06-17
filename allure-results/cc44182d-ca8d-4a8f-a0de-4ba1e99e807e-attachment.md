# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\login.test.js >> User login redirects to dashboard
- Location: tests\ui\login.test.js:4:1

# Error details

```
Error: page.fill: selector: expected string, got undefined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - link "logo (Practice Site)" [ref=e6] [cursor=pointer]:
        - /url: /ecommerce
        - img "logo" [ref=e7]
        - generic [ref=e8]: (Practice Site)
    - generic [ref=e10]:
      - link "Back to home" [ref=e11] [cursor=pointer]:
        - /url: /
        - img [ref=e12]
        - text: Back to home
      - generic [ref=e14]:
        - heading "Login" [level=2] [ref=e15]
        - alert [ref=e16]:
          - generic [ref=e17]:
            - generic [ref=e18]:
              - heading "Accepted email:" [level=4] [ref=e19]
              - list [ref=e20]:
                - listitem [ref=e21]: test@qabrains.com
                - listitem [ref=e22]: practice@qabrains.com
                - listitem [ref=e23]: student@qabrains.com
            - generic [ref=e24]:
              - heading "Password:" [level=4] [ref=e25]
              - list [ref=e26]:
                - listitem [ref=e27]: Password123
                - listitem [ref=e28]: Password123
                - listitem [ref=e29]: Password123
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]:
              - generic [ref=e33]: Email*
              - textbox "Email*" [ref=e35]:
                - /placeholder: eg. user@user.com
            - generic [ref=e36]:
              - generic [ref=e37]: Password*
              - generic [ref=e38]:
                - textbox "Password*" [ref=e39]:
                  - /placeholder: "*******"
                - button [ref=e40] [cursor=pointer]:
                  - img [ref=e41]
          - button "Login" [ref=e47] [cursor=pointer]:
            - text: Login
            - img [ref=e48]
  - region "Notifications alt+T"
  - alert [ref=e50]
```

# Test source

```ts
  1  | class LoginPage {
  2  |   constructor(page) {
  3  |     this.page = page;
  4  |     this.emailIdInput = '#email';
  5  |     this.passwordInput = '#password';
  6  |     this.headerName = '#product-sort';
  7  |   }
  8  | 
  9  |   async goto() {
  10 |     await this.page.goto('https://practice.qabrains.com/ecommerce/login');
  11 |   }
  12 | 
  13 |   async login(username, password) {
> 14 |     await this.page.fill(this.usernameInput, username);
     |                     ^ Error: page.fill: selector: expected string, got undefined
  15 |     await this.page.fill(this.passwordInput, password);
  16 |     await page.getByRole('button', { name: 'Login' }).click();
  17 |   }
  18 | 
  19 |   async getWelcomeText() {
  20 |     return await this.page.textContent(this.headerName);
  21 |   }
  22 | }
  23 | 
  24 | module.exports = { LoginPage };
```