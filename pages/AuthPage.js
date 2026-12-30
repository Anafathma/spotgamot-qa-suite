class AuthPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.showPasswordCheckbox = page.locator('#showPw');
    this.togglePasswordBtn = page.locator('#togglePwBtn');
    this.errorAlert = page.locator('#err');
    this.submitBtn = page.locator('#submitBtn');
    this.submitBtnLabel = page.locator('#submitBtnLabel');
    this.signupLink = page.locator('#toSignup');
  }

  async goto(next = '') {
    const query = next ? `?next=${encodeURIComponent(next)}` : '';
    await this.page.goto(`/pages/auth/login.html${query}`);
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }
}

module.exports = { AuthPage };