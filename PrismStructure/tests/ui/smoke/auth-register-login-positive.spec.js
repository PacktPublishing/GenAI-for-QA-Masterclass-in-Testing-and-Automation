const { expect, test } = require('../../../fixtures');
const { AuthPage } = require('../../../pages/auth.page');
const { CatalogPage } = require('../../../pages/catalog.page');

/**
 * Scenario: Positive UI registration and login (UI-AC1-AUTH).
 * Entry: Toolshop UI is reachable and registration form is available.
 * Exit: New customer can register and sign in; navigation menu is visible after login.
 */
test.describe('UI authentication positive scenarios', () => {
  test('UI-SM-001 @smoke UI-AC1-AUTH register and login via UI', async ({
    page,
    userData,
  }) => {
    const auth = new AuthPage(page);
    const catalog = new CatalogPage(page);

    await auth.openRegistration();
    await auth.register(userData);
    await auth.login(userData);

    await expect(page.getByTestId('nav-menu')).toBeVisible();
    await catalog.openCatalog();
    await expect(catalog.searchInput).toBeVisible();
  });
});
