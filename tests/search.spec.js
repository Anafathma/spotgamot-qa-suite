const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const { BrowsePage } = require('../pages/BrowsePage');

// Use a real test customer account from your Supabase project
const TEST_EMAIL = process.env.SG_TEST_EMAIL || 'your-test-customer@example.com';
const TEST_PASSWORD = process.env.SG_TEST_PASSWORD || 'your-test-password';

test.describe('SpotGamot Auth Guards', () => {
  test('redirects unauthenticated users from browse page to signup/login', async ({ page }) => {
    await page.goto('/pages/free/browse.html');
    await expect(page).toHaveURL(/pages\/auth\/signup\.html/);
    await expect(page.getByRole('dialog', { name: /how will you use spotgamot/i })).toBeVisible();
  });

  test('redirects unauthenticated users from reserve page to login', async ({ page }) => {
    await page.goto('/pages/premium/reserve.html?med=1&store=1');
    await expect(page).toHaveURL(/pages\/auth\/login\.html\?next=/);
  });
});

test.describe('SpotGamot Medicine Search & Details (Authenticated)', () => {
  test.beforeEach(async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto('pages/free/browse.html');
    await authPage.login(TEST_EMAIL, TEST_PASSWORD);
    await expect(page).toHaveURL(/pages\/free\/browse\.html/, { timeout: 15000 });
  });

  test('loads medicine catalog and displays count', async ({ page }) => {
    const browsePage = new BrowsePage(page);
    await expect(browsePage.countLabel).toContainText(/medicine(s)? found/i);
    expect(await browsePage.medicineCards.count()).toBeGreaterThan(0);
  });

  test('shows empty state when searching for a nonexistent medicine', async ({ page }) => {
    const browsePage = new BrowsePage(page);
    await browsePage.search('zzzznonexistentmed123');
    await expect(browsePage.countLabel).toHaveText('0 medicines found');
    await expect(browsePage.listContainer).toContainText('No medicine matches your search.');
  });

  test('filters medicines by category chip', async ({ page }) => {
    const browsePage = new BrowsePage(page);
    const secondChip = browsePage.categoryChips.nth(1);
    await secondChip.click();
    await expect(secondChip).toHaveClass(/on/);
    await expect(browsePage.countLabel).toContainText(/medicine(s)? found/i);
  });

  test('toggles in-stock only filter without errors', async ({ page }) => {
    const browsePage = new BrowsePage(page);
    await browsePage.toggleInStock(true);
    await expect(browsePage.inStockCheckbox).toBeChecked();
    await browsePage.toggleInStock(false);
    await expect(browsePage.inStockCheckbox).not.toBeChecked();
  });

  test('opens medicine detail page and switches store sort order', async ({ page }) => {
    const browsePage = new BrowsePage(page);
    await browsePage.openFirstMedicine();
    await expect(page).toHaveURL(/pages\/free\/medicine\.html\?id=\d+/);

    const sortSelect = page.locator('#sort');
    await expect(sortSelect).toBeVisible();
    await sortSelect.selectOption('price');
    await expect(sortSelect).toHaveValue('price');
  });
});