const { expect, test } = require('../../../fixtures');

/**
 * Scenario: Positive API registration and login (API-AC1-AUTH).
 * Entry: Toolshop API is reachable.
 * Exit: Registration returns 201; login returns a non-empty access_token.
 */
test.describe('API authentication positive scenarios', () => {
  test('API-SM-001 @smoke API-AC1-AUTH register and login via API', async ({
    apiClient,
    userData,
  }) => {
    const registerResponse = await apiClient.register(userData);
    expect(registerResponse.status()).toBe(201);

    const registered = await registerResponse.json();
    expect(registered.email).toBe(userData.email);
    expect(registered.id).toBeTruthy();

    const loginResponse = await apiClient.login(
      userData.email,
      userData.password,
    );
    expect(loginResponse.ok()).toBe(true);

    const loginBody = await loginResponse.json();
    expect(typeof loginBody.access_token).toBe('string');
    expect(loginBody.access_token.length).toBeGreaterThan(10);
  });
});
