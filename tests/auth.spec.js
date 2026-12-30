const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');

test.describe('SpotGamot Login Page', () => {
  test('renders login form elements cleanly', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await expect(page).toHaveTitle(/Log in – SpotGamot/i);
    await expect(authPage.emailInput).toBeVisible();
    await expect(authPage.passwordInput).toBeVisible();
    await expect(authPage.submitBtn).toBeVisible();
    await expect(authPage.submitBtnLabel).toHaveText('Log In');
  });

  test('shows validation error when submitting empty fields', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.submitBtn.click();

    await expect(authPage.errorAlert).toHaveText(
      'Please enter both your email address and password.'
    );
  });

  test('toggles password visibility via checkbox and eye button', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.passwordInput.fill('SecretPass123!');
    await expect(authPage.passwordInput).toHaveAttribute('type', 'password');

    // Toggle using the "Show password" checkbox
    await authPage.showPasswordCheckbox.check();
    await expect(authPage.passwordInput).toHaveAttribute('type', 'text');

    // Toggle back using the inline eye button
    await authPage.togglePasswordBtn.click();
    await expect(authPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(authPage.showPasswordCheckbox).not.toBeChecked();
  });

  test('preserves ?next= redirect parameter on the Sign Up link', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto('pages/free/search.html');

    await expect(authPage.signupLink).toHaveAttribute(
      'href',
      'signup.html?next=pages%2Ffree%2Fsearch.html'
    );
  });

  test('shows error and re-enables button for invalid credentials', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.login('invalid-user@spotgamot.test', 'wrongpassword123');

    // Wait for Supabase response and error message to appear
    await expect(authPage.errorAlert).not.toBeEmpty({ timeout: 10000 });
    await expect(authPage.submitBtn).toBeEnabled();
    await expect(authPage.submitBtnLabel).toHaveText('Log In');
  });
});