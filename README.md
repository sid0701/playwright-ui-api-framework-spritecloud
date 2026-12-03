# playwright-ui-api-framework-spritecloud

[![Playwright Tests](https://github.com/sid0701/playwright-ui-api-framework-spritecloud/actions/workflows/playwright.yml/badge.svg)](https://github.com/sid0701/playwright-ui-api-framework-spritecloud/actions/workflows/playwright.yml)

UI and API test automation framework built with **Playwright + TypeScript** for the spriteCloud technical assignment.

- **UI tests** target [SauceDemo](https://www.saucedemo.com), a demo web shop.
- **API tests** target [DummyJSON](https://dummyjson.com), a public fake REST API.

---

## Table of contents

1. [Scope](#scope)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Getting started](#getting-started)
5. [Running the tests](#running-the-tests)
6. [Configuration and environments](#configuration-and-environments)
7. [Reports and CI](#reports-and-ci)
8. [Design decisions](#design-decisions)
9. [Assumptions](#assumptions)
10. [Findings](#findings)
11. [Use of AI](#use-of-ai)
12. [Next steps](#next-steps)

---

## Scope

### UI (SauceDemo)

| #   | Scenario                                                   | Spec                             | What is validated                                                                                |
| --- | ---------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1   | Checkout with at least two items, validate the final price | `tests/ui/checkout.spec.ts`      | Final total equals the sum of the chosen products' prices plus tax (compared with `toBeCloseTo`) |
| 2   | Sort products by name Z–A                                  | `tests/ui/sort-products.spec.ts` | The full list of product names on the page equals an independently sorted copy                   |
| 3   | Failed login                                               | `tests/ui/failed-login.spec.ts`  | Data-driven: invalid credentials and locked-out user, each with its exact error message          |

### API (DummyJSON)

| #   | Scenario                                      | Spec                                                   | What is validated                                                                                                                                 |
| --- | --------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Successful login                              | `tests/api/auth.spec.ts`                               | Status, response schema, username; the returned token is then used on `GET /auth/me`, which must return the same user                             |
| 2   | Get a product and validate its content        | `tests/api/products.spec.ts`                           | Status, schema, and the expected product fields from test data (`toMatchObject`)                                                                  |
| 3   | Cart with three products for the same user id | `tests/api/cart.spec.ts`                               | User id taken from the login response; see [Design decisions](#design-decisions)                                                                  |
| 4   | DELETE operation                              | `tests/api/products.spec.ts`                           | `DELETE /products/{id}`: status, deleted-product schema (`isDeleted`, `deletedOn`), and the deleted product's data                                |
| 5   | Two negative scenarios on different endpoints | `tests/api/auth.spec.ts`, `tests/api/products.spec.ts` | `POST /auth/login` with invalid credentials (400) and `DELETE /products/{id}` for a missing product (404): status, error schema and exact message |

---

## Tech stack

| Tool                                                   | Purpose                                                                      |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Playwright Test 1.65.1                                 | Test runner, browser automation and API requests                             |
| TypeScript (strict)                                    | Type safety; type-checked in CI with `tsc --noEmit`                          |
| zod                                                    | Runtime validation of API response schemas                                   |
| dotenv                                                 | Loads environment variables from `.env` locally                              |
| ESLint (+ typescript-eslint, eslint-plugin-playwright) | Catches missing `await`, hard waits, `test.only`, unused code                |
| Prettier                                               | Consistent formatting                                                        |
| GitHub Actions                                         | CI pipeline in the official Playwright Docker image, with HTML report upload |

---

## Project structure

```
.github/workflows/playwright.yml   CI pipeline
config/
  env.ts                 loads and validates environment variables (fails fast)
constants/
  ui.ts                  SauceDemo facts (tax rate, URL patterns, sort options, login error messages)
  api.ts                 DummyJSON facts (error messages, HTTP status codes)
pages/                   page objects: locators and small page-level actions
  login-page.ts, inventory-page.ts, your-cart-page.ts,
  checkout-your-information-page.ts, checkout-overview-page.ts
  page-manager.ts        creates and holds all page objects
flows/
  checkout-flow.ts       business layer: the multi-page checkout journey
api/
  clients/               one client per API resource (auth, products, carts)
  schemas/               zod response schemas, plus a shared error schema
fixtures/
  ui-fixtures.ts         provides the page manager and checkout flow to UI tests
  api-fixtures.ts        provides the API clients to API tests
test-data/
  ui/                    SauceDemo data (products, customer, invalid login credentials)
  api/                   DummyJSON data (products, cart items, invalid login credentials)
utils/                   small generic helpers (price parsing, tax calculation, sorting)
tests/
  ui/                    SauceDemo specs, named by user feature
  api/                   DummyJSON specs, named by resource
```

**Why folders by layer?** Each folder is one layer of the framework, so the architecture is visible as soon as you open the repo:

- **Specs** describe what is tested and hold all assertions. They read like user stories.
- **Flows** combine page objects into user goals (completing a purchase). If the journey changes, one flow changes, not every test. Flows are only used for multi-page journeys.
- **Page objects** know one page only and contain no assertions: they act, or return data, and the spec decides what is correct.
- **API clients** play the same role for the API: endpoints, request bodies and headers in one place, no assertions, so negative tests can use the same clients.
- **Schemas** describe response shapes, the way locators describe page elements.
- **`config/`** holds what changes per environment (base URLs, credentials); **`constants/`** holds fixed facts about the apps (tax rate, URL patterns, sort options, error messages, HTTP status codes); **`test-data/`** holds what tests choose or invent as input (selected products, customers, invalid credentials, cart items).
- **`utils/`** is reserved for small generic helper functions, so it doesn't become a catch-all.

---

## Getting started

**Prerequisites:** Node.js (current LTS) and npm.

```bash
git clone https://github.com/sid0701/playwright-ui-api-framework-spritecloud.git
cd playwright-ui-api-framework-spritecloud
npm ci
npx playwright install --with-deps chromium
cp .env.example .env
```

Fill in `.env`. The base URLs are already set; the credentials are the public demo accounts:

| Variable                        | Value                                                                                                     |
| ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `UI_STANDARD_USER`              | `standard_user` (shown on the SauceDemo login page)                                                       |
| `UI_LOCKED_OUT_USER`            | `locked_out_user`                                                                                         |
| `UI_PASSWORD`                   | `secret_sauce`                                                                                            |
| `API_USERNAME` / `API_PASSWORD` | any DummyJSON user, e.g. `emilys` / `emilyspass` (see [dummyjson.com/users](https://dummyjson.com/users)) |

They are kept in `.env` rather than in code because in a client project credentials are real secrets; the framework treats them that way from the start.

---

## Running the tests

| Command                                   | What it does                                   |
| ----------------------------------------- | ---------------------------------------------- |
| `npm test`                                | All tests (UI + API)                           |
| `npm run test:ui`                         | UI tests only                                  |
| `npm run test:api`                        | API tests only (no browser is started)         |
| `npm run test:headed`                     | UI tests with a visible browser                |
| `npm run test:debug`                      | Step through tests in the Playwright Inspector |
| `npm run report`                          | Open the last HTML report                      |
| `npm run typecheck`                       | TypeScript type check                          |
| `npm run lint` / `npm run lint:fix`       | ESLint                                         |
| `npm run format` / `npm run format:check` | Prettier                                       |

Stability check: `npx playwright test --repeat-each=3` runs every test three times. Before submission this passed 30 out of 30 runs locally, with no retries.

---

## Configuration and environments

- `config/env.ts` loads `.env` with dotenv and checks every required variable at startup. A missing value stops the run immediately with a message naming the variable, instead of a vague failure inside a test.
- Every URL and credential comes from environment variables, so the code never changes between environments.
- **Multiple environments:** set `TEST_ENV=<name>` to load `.env.<name>` instead of `.env` (e.g. `.env.staging`). SauceDemo and DummyJSON each have only one environment, so this is unused here but ready.
- **In CI** there is no `.env` file: values come from GitHub Actions repository variables (URLs) and secrets (credentials). dotenv never overrides variables that already exist, so the same code works in both places.
- `playwright.config.ts` defines two projects, `ui` and `api`, each with its own base URL. `testIdAttribute` is set to `data-test`, which SauceDemo uses.

---

## Reports and CI

The workflow (`.github/workflows/playwright.yml`) runs on every pull request to `main`, on every push to `main`, and manually via **Run workflow**. A newer commit cancels an older run on the same branch.

It runs in the official Playwright Docker image (`mcr.microsoft.com/playwright:v1.65.1-noble`), whose tag matches the pinned `@playwright/test` version, so browsers are pre-installed and identical on every run. Steps, cheapest first so problems fail fast:

1. Install dependencies with `npm ci` (exact versions from the lock file)
2. Type check, lint, format check
3. Run all Playwright tests
4. Upload the HTML report as the `playwright-report` artifact (kept 14 days), even when tests fail

**Viewing the report:** open the workflow run in the Actions tab, download `playwright-report` under **Artifacts**, unzip it, and run `npx playwright show-report <folder>`. Failed tests include a trace, screenshot and video. In CI, a failed test is retried once and marked as flaky if it then passes.

`main` is protected: changes go through pull requests with passing CI.

---

## Design decisions

| Decision                                                           | Reason                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page objects + page manager + checkout flow                        | Separates test logic, page details and the business journey, as the brief asks. The flow is only used where a goal spans several pages                                                                                                                                                                                                                                      |
| Assertions only in specs                                           | Page objects and API clients can then serve both positive and negative tests (a failed login, a 404)                                                                                                                                                                                                                                                                        |
| `getByTestId` as the main locator strategy                         | SauceDemo provides `data-test` attributes on almost every element: a stable test contract that doesn't break when text or styling changes. User-visible text is checked in the assertions instead (exact error messages, product names, the displayed total)                                                                                                                |
| Locators private by default                                        | Only locators that specs assert on are public; everything else goes through page object methods. Values specs calculate with (prices) come from methods that return numbers                                                                                                                                                                                                 |
| Typed test data with `as const`                                    | Product names, sort options and error messages are fixed constants; derived union types make an unknown product or sort option a compile error                                                                                                                                                                                                                              |
| Money compared with `toBeCloseTo(expected, 2)`                     | Floating-point sums are not exact (`29.99 + 9.99 = 39.980000000000004`)                                                                                                                                                                                                                                                                                                     |
| zod schemas for every API response                                 | `response.json()` is untyped; a schema checks the contract (fields, types, rules like non-empty tokens and positive ids) and gives clear errors naming the failing field. Variants are derived with `.extend()` and `.pick()`; one shared error schema covers the negative tests                                                                                            |
| Product schema covers the main product fields, not every one       | The product response is large; validating images, metadata and similar fields would add maintenance without adding confidence                                                                                                                                                                                                                                               |
| Named HTTP status codes (`HTTP_STATUS.notFound`)                   | Keeps API assertions free of bare numbers and states the intent; they live with the API constants because only API tests use them                                                                                                                                                                                                                                           |
| API tests assert what the request controls                         | The id requested and the data sent; generated values (new ids) are checked by schema rules, not hardcoded                                                                                                                                                                                                                                                                   |
| Login test also calls `GET /auth/me` with the returned token       | A token that merely exists proves little; using it shows the login produced a working session for the same user                                                                                                                                                                                                                                                             |
| Cart test takes the user id from the login response                | "The same user id" refers to the logged-in user; chaining the requests keeps the test correct if the credentials change                                                                                                                                                                                                                                                     |
| Cart validation in two layers                                      | (1) The request was applied: the cart belongs to the logged-in user, and contains exactly the products and quantities sent. (2) The totals are internally consistent: each line total = price × quantity, the cart total and discounted total equal the sums of the lines. DummyJSON's discount and rounding rules are undocumented, so line discounts are not recalculated |
| ESLint with Playwright rules and type-aware `no-floating-promises` | A missing `await` is the classic cause of flaky Playwright tests; hard waits and `test.only` are errors                                                                                                                                                                                                                                                                     |
| Lint, type check and format check before tests in CI               | They take seconds; a broken build fails before browsers and tests spend minutes                                                                                                                                                                                                                                                                                             |

---

## Assumptions

- **SauceDemo has no backend API calls.** The browser's Network tab shows no requests for login, products or cart: the app runs entirely in the browser. The UI tests therefore validate behaviour through the UI only, without network mocking.
- **SauceDemo and DummyJSON are independent systems.** The UI and API suites share no data or state.
- **DummyJSON simulates write operations.** Creating a cart and deleting a product are not persisted, so write tests validate the returned response, not a follow-up read.
- **DummyJSON's demo data is stable.** The product tests compare responses with expected values in test data; this relies on DummyJSON's fixed demo catalogue not changing.
- **DummyJSON error responses are undocumented.** Expected status codes and messages for the negative tests were observed manually.
- **Checkout price check tolerates rounding.** The expected total is calculated as item total × (1 + tax rate) without rounding and compared with `toBeCloseTo(expected, 2)`. SauceDemo rounds the tax to cents before adding it, so the two can differ by up to half a cent; with the products used, the difference is well within the tolerance.

---

## Findings

- **DummyJSON `discountedPrice` is a line amount, not a unit price.** In cart responses, each line's `discountedPrice` is the discounted amount for all units of that line, despite its name. Verified manually before using it in the cart totals check.
- **Cookies can authenticate API calls on their own.** DummyJSON returns the tokens in the login response and also sets them as cookies, and Playwright's request context keeps cookies within a test. An `Authorization` header with a missing `Bearer ` prefix still passed because the cookie authenticated the call. The header was fixed; isolating the token check in a cookie-free context is listed under next steps.

---

## Use of AI

- I wrote the framework and test code. Claude (Anthropic) reviewed it as I went and suggested improvements and patterns (e.g. exact-match product locators, typed product data, price parsing), which I applied and adapted.
- The setup and tooling files (`config/env.ts`, `playwright.config.ts`, `.env.example`, `.github/workflows/playwright.yml`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`) were adapted from templates Claude suggested; I reviewed every setting and adjusted them to this project.
- I also used Claude as an advisor, the way I would use search or a colleague: explaining concepts (e.g. zod schemas, Playwright's API testing) and researching tools.
- This README was drafted with Claude from my own notes and decisions, and reviewed by me.

---

## Next steps

- Check the `GET /auth/me` call from a fresh request context without the login cookie, so only the token can authenticate.
- Checkout: also assert the item total and tax shown on the overview page, and that it lists exactly the chosen products.
- Failed login: also assert the user stays on the login page and the input fields show their error state; add the empty-username and empty-password cases.
- Add price sorting tests (low → high, high → low). Two products share the same price (15.99), so the expected order of tied items must match the app's tie-breaking first.
- Publish the HTML report to GitHub Pages so reviewers can open it without downloading.
- For a much larger suite, group code by feature or domain (e.g. `checkout/` with its pages, flows and tests) so teams can own areas independently.
