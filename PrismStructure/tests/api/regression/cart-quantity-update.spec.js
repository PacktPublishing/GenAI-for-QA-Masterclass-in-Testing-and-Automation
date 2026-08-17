const { expect, test } = require('../../../fixtures');

/**
 * Scenario: Positive API cart quantity update (API-AC2-QTY-UPDATE).
 * Entry: Cart contains a product with quantity 1.
 * Exit: PUT quantity returns 200 and GET cart reflects the new quantity.
 */
test.describe('API cart quantity update scenarios', () => {
  test('API-REG-001 @regression API-AC2-QTY-UPDATE update cart item quantity via API', async ({
    apiClient,
  }) => {
    const [product] = await apiClient.getPurchasableProducts(1);
    const newQuantity = 3;

    const createResponse = await apiClient.createCart();
    expect(createResponse.status()).toBe(201);
    const { id: cartId } = await createResponse.json();

    const addResponse = await apiClient.addCartItem(cartId, product.id, 1);
    expect(addResponse.status()).toBe(200);

    const updateResponse = await apiClient.updateCartQuantity(
      cartId,
      product.id,
      newQuantity,
    );
    expect(updateResponse.status()).toBe(200);

    const cartBody = await (await apiClient.getCart(cartId)).json();
    const item = cartBody.cart_items.find(
      (entry) => entry.product_id === product.id,
    );
    expect(item).toBeTruthy();
    expect(item.quantity).toBe(newQuantity);
  });
});
