const { expect, test } = require('../../../fixtures');
const { CatalogPage } = require('../../../pages/catalog.page');
const { CheckoutPage } = require('../../../pages/checkout.page');

/**
 * Scenario: Positive UI cash-on-delivery checkout (UI-AC1-CHECKOUT).
 * Entry: Authenticated customer with a product in the cart.
 * Exit: Order confirmation is shown after completing COD checkout.
 */
test.describe('UI checkout COD positive scenarios', () => {
  test('UI-SM-003 @smoke UI-AC1-CHECKOUT complete cash-on-delivery checkout', async ({
    page,
    apiClient,
    userData,
  }) => {
    const catalog = new CatalogPage(page);
    const checkout = new CheckoutPage(page);
    const [product] = await apiClient.getPurchasableProducts(1);

    const registerResponse = await apiClient.register(userData);
    expect(registerResponse.status()).toBe(201);

    await catalog.openProduct(product.id);
    await catalog.addCurrentProduct();
    await catalog.shell.openCart();

    await checkout.proceedFromCart();
    await checkout.signIn(userData);
    await checkout.completeBillingAddress(userData.address);
    await checkout.selectCashOnDelivery();
    await checkout.confirmOrder();

    await expect(checkout.orderConfirmation).toBeVisible();
    await expect(page.getByTestId('payment-success-message')).toBeVisible();
  });
});
