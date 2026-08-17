const { expect, test } = require('../../../fixtures');

/**
 * Scenario: Negative API invalid bearer token (API-AC1-NEGATIVE-TOKEN).
 * Entry: Toolshop API is reachable.
 * Exit: GET /users/me with an invalid token returns 401 Unauthorized.
 */
test.describe('API invalid token negative scenarios', () => {
  test('API-REG-003 @regression API-AC1-NEGATIVE-TOKEN reject invalid bearer token', async ({
    apiClient,
  }) => {
    const invalidToken = 'invalid.jwt.token.value';

    const response = await apiClient.getCurrentUser(invalidToken);
    expect(response.status()).toBe(401);

    const body = await response.text();
    expect(body.length).toBeGreaterThan(0);
  });
});
