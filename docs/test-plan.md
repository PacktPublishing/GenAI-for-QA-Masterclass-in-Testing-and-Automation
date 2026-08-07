# Test Plan — Ashish QA Assignment AI

**Project:** Ashish QA Assignment AI  
**System Under Test:** Practice Software Testing Toolshop v5  
**UI:** https://practicesoftwaretesting.com  
**API:** https://api.practicesoftwaretesting.com  
**Date:** 2026-08-08  
**Author:** Ashish

---

## 1. Scope

### In scope

| Area | Functionality |
|------|---------------|
| Authentication | UI registration and login; API register/login |
| Cart Management | Add item to cart; update quantity; minimum quantity boundary |
| Checkout | Cash-on-delivery end-to-end UI flow |
| Invoicing | API invoice creation for cart with items |
| Product Discovery | Special-character keyword search |
| API Security | Invalid bearer token rejection |

### Out of scope

- Admin panel and admin-only API endpoints.
- Payment gateway integration beyond COD flow triggering.
- Multi-currency and internationalisation.
- Mobile or tablet viewports.
- Email delivery verification.
- Product category filter and price sort (covered by Pratibha reference project).

---

## 2. Test approach

### UI tests (Playwright, headed Chromium)

- Page Object Model with shared `AppShell`, `AuthPage`, `CatalogPage`, `CheckoutPage`.
- Runtime product selection via `getPurchasableProducts()` — no hard-coded IDs.
- One worker; `screenshot: 'on'`; `trace: 'retain-on-failure'`.

### API tests (Playwright APIRequestContext)

- Direct HTTP calls via `ToolshopApiClient`.
- One isolated customer per test via `authenticatedCustomer` fixture.
- Assertions on status codes, response structure, and field values.

---

## 3. Test types and tags

| Tag | Meaning | Count |
|-----|---------|-------|
| @smoke | Core happy-path coverage; must pass before regression | 6 |
| @regression | Boundary, detail, and negative scenarios | 6 |
| @nfr @performance | Manual performance measurement | 1 |
| @nfr @accessibility | Manual keyboard-only navigation | 1 |

---

## 4. Test environment

| Item | Value |
|------|-------|
| Node.js | 18 LTS or newer |
| Playwright | 1.62.1 |
| Browser | Chromium (Desktop Chrome profile) |
| OS | Windows 10+, macOS, or Ubuntu 22 |
| SUT state | Shared public system; no test data isolation at the server level |

---

## 5. Entry criteria

- `npm install` and `npm run install:browsers` complete without error.
- `GET /products` returns 200 and at least one in-stock, non-rental product.
- Toolshop UI loads without a Cloudflare challenge block.

---

## 6. Exit criteria

- All 6 smoke tests pass in the same run.
- All 6 regression tests pass.
- No test reports a timeout on the Toolshop UI.
- Reports (HTML, JSON, JUnit) are present in `reports/`.

---

## 7. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Cloudflare blocks headless Chromium | Medium | High | Retry logic (`retries: 1`); run headed if blocked |
| Product inventory changes | Low | Medium | Runtime product selection; filter in-stock only |
| Checkout multi-step session timeout | Low | Medium | Pre-register via API in UI-SM-003 |
| Quantity 0 UI behaviour varies | Medium | Low | Assert minimum quantity >= 1 rather than specific error message |
| Invalid token response format changes | Low | Low | Assert HTTP 401 only |

---

## 8. Defect taxonomy

| Severity | Definition |
|----------|------------|
| Critical | Test cannot execute; environment is blocked |
| High | Assertion fails on core happy path (smoke) |
| Medium | Assertion fails on regression scenario |
| Low | Cosmetic or non-blocking observation |

---

## 9. Manual testing

Execute cases in `FunctionalTestCase.csv` manually against the live environment. Update the `Status` column from observed results only. NFR cases require Chrome DevTools or a keyboard-only session.
