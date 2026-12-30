# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> SpotGamot Medicine Search & Details (Authenticated) >> loads medicine catalog and displays count
- Location: tests\search.spec.js:30:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:5500/pages/auth/login.html?next=pages%2Ffree%2Fbrowse.html", waiting until "load"

```

# Page snapshot

```yaml
- main [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - img "SpotGamot" [ref=e8]
        - heading "Welcome Back" [level=1] [ref=e9]
        - paragraph [ref=e10]: Log in to check live pharmacy stock and manage your SpotGamot account
      - generic [ref=e11]:
        - generic [ref=e12]:
          - generic [ref=e13]: Email address
          - textbox "Email address" [required] [ref=e15]
        - generic [ref=e16]:
          - generic [ref=e17]: Password
          - generic [ref=e18]:
            - textbox "Password" [required] [ref=e19]
            - button "Toggle password visibility" [ref=e20] [cursor=pointer]
        - generic [ref=e24]:
          - generic [ref=e25] [cursor=pointer]:
            - checkbox "Show password" [ref=e26]
            - text: Show password
          - link "Forgot password?" [ref=e27] [cursor=pointer]:
            - /url: /pages/auth/forgot.html
        - button "Log In" [ref=e28] [cursor=pointer]
      - generic [ref=e30]:
        - text: Don’t have an account?
        - link "Sign Up" [ref=e31] [cursor=pointer]:
          - /url: /pages/auth/signup.html
    - generic [ref=e32]:
      - img "SpotGamot Owl Mascot inspecting local pharmacy map pins" [ref=e33]
      - generic [ref=e34]: Real-Time Medicine & Pharmacy Finder
```

# Test source

```ts
  1  | class AuthPage {
  2  |   /**
  3  |    * @param {import('@playwright/test').Page} page
  4  |    */
  5  |   constructor(page) {
  6  |     this.page = page;
  7  |     this.emailInput = page.locator('#email');
  8  |     this.passwordInput = page.locator('#password');
  9  |     this.showPasswordCheckbox = page.locator('#showPw');
  10 |     this.togglePasswordBtn = page.locator('#togglePwBtn');
  11 |     this.errorAlert = page.locator('#err');
  12 |     this.submitBtn = page.locator('#submitBtn');
  13 |     this.submitBtnLabel = page.locator('#submitBtnLabel');
  14 |     this.signupLink = page.locator('#toSignup');
  15 |   }
  16 | 
  17 |   async goto(next = '') {
  18 |     const query = next ? `?next=${encodeURIComponent(next)}` : '';
> 19 |     await this.page.goto(`/pages/auth/login.html${query}`);
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  20 |   }
  21 | 
  22 |   async login(email, password) {
  23 |     await this.emailInput.fill(email);
  24 |     await this.passwordInput.fill(password);
  25 |     await this.submitBtn.click();
  26 |   }
  27 | }
  28 | 
  29 | module.exports = { AuthPage };
```