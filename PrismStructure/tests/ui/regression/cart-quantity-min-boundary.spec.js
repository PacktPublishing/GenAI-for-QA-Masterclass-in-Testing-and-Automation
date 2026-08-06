const { expect, test } = require('../../../fixtures');
const { CatalogPage } = require('../../../pages/catalog.page');
const { CheckoutPage } = require('../../../pages/checkout.page');

/**
 * Scenario: UI cart minimum quantity boundary (UI-AC2-QTY-MIN).
 * Entry: Product is in the cart with quantity 1.
 * Exit: Setting quantity to 0 is rejected; spinner retains minimum value of 1.
 */
test.describe('UI cart minimum quantity boundary scenarios', () => {
  test('UI-REG-002 @regression UI-AC2-QTY-MIN reject zero quantity in cart spinner', async ({
    page,
    apiClient,
  }) => {
    const catalog = new CatalogPage(page);
    const checkout = new CheckoutPage(page);
    const [product] = await apiClient.getPurchasableProducts(1);

    await catalog.openProduct(product.id);
    await catalog.addCurrentProduct();
    await catalog.shell.openCart();

    const spinner = checkout.cartRow(product.name).getByRole('spinbutton', {
      name: `Quantity for ${product.name}`,
    });

    await spinner.fill('0');
    await spinner.press('Tab');
    await page.waitForTimeout(1_000);

    const value = await spinner.inputValue();
    expect(Number(value)).toBeGreaterThanOrEqual(1);
    await expect(checkout.cartRow(product.name)).toBeVisible();
  });
});
