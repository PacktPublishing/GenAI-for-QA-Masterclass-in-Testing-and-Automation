# Traceability Matrix — Ashish QA Assignment AI

| Requirement ID | Description | Manual Case | UI Automated | API Automated |
|---------------|-------------|-------------|-------------|---------------|
| UI-AC1-AUTH | Register and login via UI | MAN-SM-001 | UI-SM-001 | API-SM-001 |
| UI-AC1-CART-ADD | Add product to cart from detail page | MAN-SM-002 | UI-SM-002 | API-SM-002 |
| UI-AC1-CHECKOUT | Complete cash-on-delivery checkout | MAN-SM-003 | UI-SM-003 | API-SM-003 |
| UI-AC2-QTY-UPDATE | Update cart quantity from cart page | MAN-REG-001 | UI-REG-001 | API-REG-001 |
| UI-AC2-QTY-MIN | Reject zero quantity in cart spinner | MAN-REG-002 | UI-REG-002 | API-REG-002 |
| UI-AC1-SEARCH-SPECIAL | Search with special characters | MAN-REG-003 | UI-REG-003 | — |
| API-AC1-AUTH | Register and login via API | MAN-SM-001 | UI-SM-001 | API-SM-001 |
| API-AC1-CART-ADD | Add product to cart via API | MAN-SM-002 | UI-SM-002 | API-SM-002 |
| API-AC1-INVOICE | Create invoice for cart with items | MAN-SM-003 | UI-SM-003 | API-SM-003 |
| API-AC2-QTY-UPDATE | Update cart item quantity via API | MAN-REG-001 | UI-REG-001 | API-REG-001 |
| API-AC2-QTY-MIN | Reject zero quantity update via API | MAN-REG-002 | UI-REG-002 | API-REG-002 |
| API-AC1-NEGATIVE-TOKEN | Invalid bearer token rejected (401) | — | — | API-REG-003 |
| NFR1 | Checkout flow pages load in < 3 s on Fast 3G | MAN-NFR-001 | — | — |
| NFR2 | Registration, login, checkout keyboard-operable | MAN-NFR-002 | — | — |

## Coverage summary

| Layer | Smoke | Regression | Total |
|-------|-------|-----------|-------|
| UI automated | 3 | 3 | 6 |
| API automated | 3 | 3 | 6 |
| Manual functional | 3 | 3 | 6 |
| Manual NFR | — | — | 2 |
| **Grand total** | | | **20** |

## Functional areas covered (this project vs. Pratibha reference)

| Functional area | This project (Ashish) | Pratibha reference project |
|----------------|----------------------|---------------------------|
| Authentication (reg/login) | UI-SM-001, API-SM-001 | fixtures only |
| Cart add items | UI-SM-002, API-SM-002 | — |
| Checkout COD | UI-SM-003 | — |
| Invoice | API-SM-003, UI-SM-003 | — |
| Cart quantity update | UI-REG-001, API-REG-001 | — |
| Cart min quantity boundary | UI-REG-002, API-REG-002 | — |
| Special-char search | UI-REG-003 | — |
| Invalid token rejection | API-REG-003 | — |
| Product keyword search | — | UI-SM-001 |
| Category filter | — | UI-SM-002, API-REG-002 |
| Product sort by price | — | UI-REG-001 |
| Product detail page | — | UI-REG-002 |
| Cart remove item | — | UI-SM-003, API-SM-002 |
| Cart preset quantity | — | UI-REG-003 |
| Products list structure | — | API-SM-001 |
| Categories list | — | API-SM-003 |
| User profile update | — | API-REG-001 |
| Duplicate registration | — | API-REG-003 |
