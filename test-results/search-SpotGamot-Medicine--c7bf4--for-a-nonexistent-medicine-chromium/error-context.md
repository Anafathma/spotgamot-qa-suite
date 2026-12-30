# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> SpotGamot Medicine Search & Details (Authenticated) >> shows empty state when searching for a nonexistent medicine
- Location: tests\search.spec.js:36:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /pages\/free\/browse\.html/
Received string:  "http://localhost:5500/pages/auth/login.html?next=pages%2Ffree%2Fbrowse.html"
Timeout: 15000ms

Call log:
  - Expect "toHaveURL" with timeout 15000ms
    6 × locator resolved to <html lang="en">…</html>
      - unexpected value "http://localhost:5500/pages/auth/login.html?next=pages%2Ffree%2Fbrowse.html"
    - waiting for "http://localhost:5500/pages/auth/login.html?next=pages%2Ffree%2Fbrowse.html" navigation to finish...

```

```yaml
- banner:
  - link "SpotGamot logo SpotGamot":
    - /url: ../../pages/free/browse.html
    - img "SpotGamot logo"
    - text: SpotGamot
  - navigation "Main navigation":
    - link "Find medicine":
      - /url: ../../pages/free/browse.html
    - link "Drugstores":
      - /url: ../../pages/free/drugstores.html
    - link "Map":
      - /url: ../../pages/free/map.html
    - link "Reservations":
      - /url: ../../pages/free/reservations.html
  - button "F frostcupcake16@gmail.com PRO ▾"
  - button "Log out"
- main:
  - img "SpotGamot"
  - heading "Welcome Back" [level=1]
  - paragraph: Log in to check live pharmacy stock and manage your SpotGamot account
  - text: Email address
  - img
  - textbox "Email address" [required]: frostcupcake16@gmail.com
  - text: Password
  - img
  - textbox "Password" [required]: "123456789"
  - button "Toggle password visibility":
    - img
  - checkbox "Show password"
  - text: Show password
  - link "Forgot password?":
    - /url: forgot.html
  - button "Checking account…" [disabled]
  - text: Don’t have an account?
  - link "Sign Up":
    - /url: signup.html?next=pages%2Ffree%2Fbrowse.html
  - img "SpotGamot Owl Mascot inspecting local pharmacy map pins"
  - text: Real-Time Medicine & Pharmacy Finder
- contentinfo: © 2026 SpotGamot · Real-time medicine availability near you.
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const { AuthPage } = require('../pages/AuthPage');
  3  | const { BrowsePage } = require('../pages/BrowsePage');
  4  | 
  5  | // Use a real test customer account from your Supabase project
  6  | const TEST_EMAIL = process.env.SG_TEST_EMAIL || 'your-test-customer@example.com';
  7  | const TEST_PASSWORD = process.env.SG_TEST_PASSWORD || 'your-test-password';
  8  | 
  9  | test.describe('SpotGamot Auth Guards', () => {
  10 |   test('redirects unauthenticated users from browse page to signup/login', async ({ page }) => {
  11 |     await page.goto('/pages/free/browse.html');
  12 |     await expect(page).toHaveURL(/pages\/auth\/signup\.html/);
  13 |     await expect(page.getByRole('dialog', { name: /how will you use spotgamot/i })).toBeVisible();
  14 |   });
  15 | 
  16 |   test('redirects unauthenticated users from reserve page to login', async ({ page }) => {
  17 |     await page.goto('/pages/premium/reserve.html?med=1&store=1');
  18 |     await expect(page).toHaveURL(/pages\/auth\/login\.html\?next=/);
  19 |   });
  20 | });
  21 | 
  22 | test.describe('SpotGamot Medicine Search & Details (Authenticated)', () => {
  23 |   test.beforeEach(async ({ page }) => {
  24 |     const authPage = new AuthPage(page);
  25 |     await authPage.goto('pages/free/browse.html');
  26 |     await authPage.login(TEST_EMAIL, TEST_PASSWORD);
> 27 |     await expect(page).toHaveURL(/pages\/free\/browse\.html/, { timeout: 15000 });
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  28 |   });
  29 | 
  30 |   test('loads medicine catalog and displays count', async ({ page }) => {
  31 |     const browsePage = new BrowsePage(page);
  32 |     await expect(browsePage.countLabel).toContainText(/medicine(s)? found/i);
  33 |     expect(await browsePage.medicineCards.count()).toBeGreaterThan(0);
  34 |   });
  35 | 
  36 |   test('shows empty state when searching for a nonexistent medicine', async ({ page }) => {
  37 |     const browsePage = new BrowsePage(page);
  38 |     await browsePage.search('zzzznonexistentmed123');
  39 |     await expect(browsePage.countLabel).toHaveText('0 medicines found');
  40 |     await expect(browsePage.listContainer).toContainText('No medicine matches your search.');
  41 |   });
  42 | 
  43 |   test('filters medicines by category chip', async ({ page }) => {
  44 |     const browsePage = new BrowsePage(page);
  45 |     const secondChip = browsePage.categoryChips.nth(1);
  46 |     await secondChip.click();
  47 |     await expect(secondChip).toHaveClass(/on/);
  48 |     await expect(browsePage.countLabel).toContainText(/medicine(s)? found/i);
  49 |   });
  50 | 
  51 |   test('toggles in-stock only filter without errors', async ({ page }) => {
  52 |     const browsePage = new BrowsePage(page);
  53 |     await browsePage.toggleInStock(true);
  54 |     await expect(browsePage.inStockCheckbox).toBeChecked();
  55 |     await browsePage.toggleInStock(false);
  56 |     await expect(browsePage.inStockCheckbox).not.toBeChecked();
  57 |   });
  58 | 
  59 |   test('opens medicine detail page and switches store sort order', async ({ page }) => {
  60 |     const browsePage = new BrowsePage(page);
  61 |     await browsePage.openFirstMedicine();
  62 |     await expect(page).toHaveURL(/pages\/free\/medicine\.html\?id=\d+/);
  63 | 
  64 |     const sortSelect = page.locator('#sort');
  65 |     await expect(sortSelect).toBeVisible();
  66 |     await sortSelect.selectOption('price');
  67 |     await expect(sortSelect).toHaveValue('price');
  68 |   });
  69 | });
```