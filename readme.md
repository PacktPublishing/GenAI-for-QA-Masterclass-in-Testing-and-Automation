# Ashish QA Assignment AI

Playwright JavaScript automation suite for the Practice Software Testing Toolshop UI and API, following the Prism pattern: Page Object Model, reusable API client, runtime data factory, and custom fixtures.

This project covers a **different functional area** from the Pratibha reference assessment, focusing on authentication (registration and login), cart add operations, cash-on-delivery checkout, invoice creation, cart quantity updates, minimum quantity boundaries, special-character search, and invalid-token rejection.

## Coverage

- 8 manual cases in `FunctionalTestCase.csv` — 6 functional (`Not Run` until human execution) + 2 NFR (performance and accessibility).
- 6 UI tests: 3 `@smoke`, 3 `@regression`.
- 6 API tests: 3 `@smoke`, 3 `@regression`.
- Requirements, risk, test plan, test-data, traceability, and execution artifacts.

### Test case summary

| ID | Tag | Feature | Type |
|----|-----|---------|------|
| UI-SM-001 | @smoke | Register and login via UI | UI |
| UI-SM-002 | @smoke | Add product to cart from detail page | UI |
| UI-SM-003 | @smoke | Complete cash-on-delivery checkout | UI |
| UI-REG-001 | @regression | Update cart quantity from cart page | UI |
| UI-REG-002 | @regression | Reject zero quantity in cart spinner | UI |
| UI-REG-003 | @regression | Search with special characters | UI |
| API-SM-001 | @smoke | Register and login via API | API |
| API-SM-002 | @smoke | Add product to cart via API | API |
| API-SM-003 | @smoke | Create invoice for cart with items | API |
| API-REG-001 | @regression | Update cart item quantity via API | API |
| API-REG-002 | @regression | Reject zero quantity update via API | API |
| API-REG-003 | @regression | Reject invalid bearer token (401) | API |

## Prerequisites

- Node.js 18 or newer.
- npm.
- Internet access to the Toolshop UI/API.
- Windows, macOS, or Linux capable of running Playwright Chromium.

## Setup

```bash
cd "Ashish-QA-Assignment-AI/PrismStructure"
npm install
npm run install:browsers
```

Optional local environment overrides:

```bash
copy .env.example .env
```

```text
BASE_URL=https://practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com
```

Do not store credentials or tokens in `.env`. Tests generate synthetic users and tokens at runtime.

## Run tests

From `PrismStructure`:

```bash
npm test
npm run test:smoke
npm run test:regression
npm run test:ui
npm run test:ui:smoke
npm run test:ui:regression
npm run test:api
npm run test:api:smoke
npm run test:api:regression
npm run test:headed
```

List tests without executing:

```bash
npx playwright test --list --reporter=list
```

Open the latest HTML report:

```bash
npm run report
```

## Reports and debugging evidence

- HTML: `PrismStructure/reports/html/index.html`
- JSON: `PrismStructure/reports/results.json`
- JUnit: `PrismStructure/reports/junit.xml`
- Failure traces, screenshots, and videos: `PrismStructure/test-results`

Screenshots are captured for every test run (`screenshot: 'on'`) and embedded in the HTML report. Traces are retained for any failed test.

## Framework layout

```text
PrismStructure/
├── fixtures/       custom Playwright fixtures and isolated customer state
├── pages/          UI page objects (AppShell, Auth, Catalog, Checkout)
├── utils/          API client, data factory, redacting logger
├── tests/
│   ├── ui/         smoke and regression UI tests
│   └── api/        smoke and regression API tests
└── reports/        HTML, JSON, and JUnit evidence
```

Each test has its own spec file named `{feature}-{scenario-class}.spec.js`.

## Test data

- Unique synthetic `Ashish Tester` customer per mutating test.
- Runtime selection of current in-stock, non-rental products.
- New cart per lifecycle test.
- In-memory passwords and tokens; sensitive fields are redacted from logs.
- Invoice payloads generated from the registered user's billing address.

## Manual testing

Open `FunctionalTestCase.csv`, execute each case against the stated environment, capture evidence, and change `Status` only from an observed result. Automated coverage does not justify setting a manual case to Passed.

## Known environment considerations

- Toolshop is a shared public test system and can be reset.
- Cloudflare can intermittently block headless UI execution.
- Product inventory and prices can change between runs.
- Cart quantity spinner may clamp invalid values instead of showing an error message.
- `PUT /carts/{cartId}/product/quantity` with quantity 0 returns 422; exact message may vary.
