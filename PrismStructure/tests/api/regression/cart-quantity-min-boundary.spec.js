const { expect, test } = require('../../../fixtures');

/**
 * Scenario: API cart minimum quantity boundary (API-AC2-QTY-MIN).
 * Entry: Cart contains a product with quantity 1.
 * Exit: PUT quantity 0 is rejected with a 4xx status code.
 */
test.describe('API cart minimum quantity boundary scenarios', () => {
  test('API-REG-002 @regression API-AC2-QTY-MIN reject zero quantity update via API', async ({
    apiClient,
  }) => {
    const [product] = await apiClient.getPurchasableProducts(1);

    const createResponse = await apiClient.createCart();
    expect(createResponse.status()).toBe(201);
    const { id: cartId } = await createResponse.json();

    const addResponse = await apiClient.addCartItem(cartId, product.id, 1);
    expect(addResponse.status()).toBe(200);

    const updateResponse = await apiClient.updateCartQuantity(
      cartId,
      product.id,
      0,
    );
    expect(updateResponse.status()).toBeGreaterThanOrEqual(400);
    expect(updateResponse.status()).toBeLessThan(500);

    const cartBody = await (await apiClient.getCart(cartId)).json();
    const item = cartBody.cart_items.find(
      (entry) => entry.product_id === product.id,
    );
    expect(item).toBeTruthy();
    expect(item.quantity).toBeGreaterThanOrEqual(1);
  });
});
