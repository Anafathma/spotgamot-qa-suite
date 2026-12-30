# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> SpotGamot Auth Guards >> redirects unauthenticated users from browse page to signup/login
- Location: tests\search.spec.js:10:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:5500/pages/free/browse.html", waiting until "load"

```

# Page snapshot

```yaml
- main [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - generic [aria-hidden] [ref=e5]: 📍
      - generic [ref=e6]: Distances from central Manila (default) (14.5831, 120.9794)
    - generic [ref=e7]:
      - button "🗺️ Choose on map" [ref=e8] [cursor=pointer]
      - button "📡 Use my GPS" [ref=e9] [cursor=pointer]
  - generic [ref=e10]:
    - generic [ref=e11]:
      - heading "Find medicine nearby" [level=1] [ref=e12]
      - paragraph [ref=e13]: Compare live availability and prices across partner drugstores.
    - generic [ref=e14]: Live stock
  - textbox "Search brand or generic e.g. Biogesic, Paracetamol, Losartan…" [ref=e16]
  - generic [ref=e18] [cursor=pointer]:
    - checkbox "In stock only" [ref=e19]
    - text: In stock only
  - paragraph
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
> 11 |     await page.goto('/pages/free/browse.html');
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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
  27 |     await expect(page).toHaveURL(/pages\/free\/browse\.html/, { timeout: 15000 });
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