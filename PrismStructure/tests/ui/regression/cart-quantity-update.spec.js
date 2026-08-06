const { expect, test } = require('../../../fixtures');
const { CatalogPage } = require('../../../pages/catalog.page');
const { CheckoutPage } = require('../../../pages/checkout.page');

/**
 * Scenario: Positive UI cart quantity update (UI-AC2-QTY-UPDATE).
 * Entry: Product is in the cart with quantity 1.
 * Exit: Cart row quantity spinner reflects the updated value after editing.
 */
test.describe('UI cart quantity update scenarios', () => {
  test('UI-REG-001 @regression UI-AC2-QTY-UPDATE update cart quantity from cart page', async ({
    page,
    apiClient,
  }) => {
    const catalog = new CatalogPage(page);
    const checkout = new CheckoutPage(page);
    const [product] = await apiClient.getPurchasableProducts(1);
    const newQuantity = 2;

    await catalog.openProduct(product.id);
    await catalog.addCurrentProduct();
    await catalog.shell.openCart();

    await checkout.updateQuantity(product.name, newQuantity);

    await expect(
      checkout.cartRow(product.name).getByRole('spinbutton', {
        name: `Quantity for ${product.name}`,
      }),
    ).toHaveValue(String(newQuantity));
    await expect(catalog.shell.cartQuantity).toHaveText(String(newQuantity));
  });
});
