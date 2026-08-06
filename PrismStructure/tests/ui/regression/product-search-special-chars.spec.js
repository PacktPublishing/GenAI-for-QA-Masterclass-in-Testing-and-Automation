const { expect, test } = require('../../../fixtures');
const { CatalogPage } = require('../../../pages/catalog.page');

/**
 * Scenario: Special-character keyword search (UI-AC1-SEARCH-SPECIAL).
 * Entry: Toolshop catalog search is reachable.
 * Exit: Search with special characters completes without error; results or no-results state is shown.
 */
test.describe('UI special character search scenarios', () => {
  test('UI-REG-003 @regression UI-AC1-SEARCH-SPECIAL search with special characters does not break catalog', async ({
    page,
  }) => {
    const catalog = new CatalogPage(page);
    const searchTerm = '@#$%&';

    await catalog.openCatalog();
    await catalog.search(searchTerm);

    await expect(page.getByTestId('search-term')).toContainText(searchTerm);

    const hasResults = await page.getByTestId('product-name').first().isVisible();
    const hasNoResults = await page.getByTestId('no-results').isVisible();
    expect(hasResults || hasNoResults).toBe(true);
  });
});
