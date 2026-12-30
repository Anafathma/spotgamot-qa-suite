class BrowsePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#q');
    this.inStockCheckbox = page.locator('#inStock');
    this.categoryChips = page.locator('#cats button[data-cat]');
    this.countLabel = page.locator('#count');
    this.listContainer = page.locator('#list');
    this.medicineCards = page.locator('#list article.card');
  }

  async goto() {
    await this.page.goto('/pages/free/browse.html');
    await this.countLabel.waitFor({ state: 'visible' });
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  async selectCategory(categoryName) {
    await this.page.locator(`#cats button[data-cat="${categoryName}"]`).click();
  }

  async toggleInStock(checked = true) {
    await this.inStockCheckbox.setChecked(checked);
  }

  async openFirstMedicine() {
    await this.medicineCards.first().locator('a[href^="medicine.html?id="]').click();
  }
}

module.exports = { BrowsePage };