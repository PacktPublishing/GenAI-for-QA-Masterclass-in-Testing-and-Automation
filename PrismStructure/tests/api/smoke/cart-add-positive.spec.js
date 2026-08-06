const { expect, test } = require('../../../fixtures');

/**
 * Scenario: Positive API add-to-cart (API-AC1-CART-ADD).
 * Entry: Toolshop API is reachable and an in-stock product is available.
 * Exit: POST cart item returns 200 and GET cart confirms the product is present.
 */
test.describe('API cart add positive scenarios', () => {
  test('API-SM-002 @smoke API-AC1-CART-ADD add product to cart via API', async ({
    apiClient,
  }) => {
    const [product] = await apiClient.getPurchasableProducts(1);

    const createResponse = await apiClient.createCart();
    expect(createResponse.status()).toBe(201);
    const { id: cartId } = await createResponse.json();

    const addResponse = await apiClient.addCartItem(cartId, product.id, 1);
    expect(addResponse.status()).toBe(200);

    const cartBody = await (await apiClient.getCart(cartId)).json();
    const item = cartBody.cart_items.find(
      (entry) => entry.product_id === product.id,
    );
    expect(item).toBeTruthy();
    expect(item.quantity).toBe(1);
  });
});
