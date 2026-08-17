const { expect, test } = require('../../../fixtures');
const { createInvoicePayload } = require('../../../utils/data-factory');

/**
 * Scenario: Positive API invoice creation (API-AC1-INVOICE).
 * Entry: Authenticated customer with a cart containing at least one item.
 * Exit: POST /invoices returns 201 and invoice id is present in the response.
 */
test.describe('API invoice creation positive scenarios', () => {
  test('API-SM-003 @smoke API-AC1-INVOICE create invoice for cart with items', async ({
    apiClient,
    authenticatedCustomer,
  }) => {
    const [product] = await apiClient.getPurchasableProducts(1);

    const createResponse = await apiClient.createCart();
    expect(createResponse.status()).toBe(201);
    const { id: cartId } = await createResponse.json();

    const addResponse = await apiClient.addCartItem(cartId, product.id, 1);
    expect(addResponse.status()).toBe(200);

    const invoiceResponse = await apiClient.createInvoice(
      authenticatedCustomer.token,
      createInvoicePayload(cartId, authenticatedCustomer.user),
    );
    expect(
      invoiceResponse.status(),
      `Invoice creation failed: ${await invoiceResponse.text()}`,
    ).toBe(201);

    const invoice = await invoiceResponse.json();
    expect(invoice.id).toBeTruthy();
    expect(invoice.invoice_number).toBeTruthy();
    expect(invoice.billing_street).toBe(
      authenticatedCustomer.user.address.street,
    );
  });
});
