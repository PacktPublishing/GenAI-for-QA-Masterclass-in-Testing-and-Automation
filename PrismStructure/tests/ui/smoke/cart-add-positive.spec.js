const { expect, test } = require('../../../fixtures');
const { CatalogPage } = require('../../../pages/catalog.page');

/**
 * Scenario: Positive UI add-to-cart (UI-AC1-CART-ADD).
 * Entry: Toolshop UI/API are reachable and an in-stock product is available.
 * Exit: Cart badge reflects the added quantity after clicking Add to cart.
 */
test.describe('UI cart add positive scenarios', () => {
  test('UI-SM-002 @smoke UI-AC1-CART-ADD add product to cart from detail page', async ({
    page,
    apiClient,
  }) => {
    const catalog = new CatalogPage(page);
    const [product] = await apiClient.getPurchasableProducts(1);

    await catalog.openProduct(product.id);
    await expect(catalog.productName).toHaveText(product.name);
    await catalog.addCurrentProduct();

    await expect(catalog.shell.cartQuantity).toHaveText('1');
  });
});
