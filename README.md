# Demo Web Shop – Playwright + TypeScript suite

Layered Page Object framework: **Spec → Fixture → Action → Helper → ActionUtils + Page Object → Playwright**.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env      # then fill in the values
```

All configuration and sensitive values live in `.env` (git-ignored) and are validated by
`Utilities/config/env.config.ts` (zod). Missing or invalid values fail fast with a clear message.

## Imports

Every import/export in this project uses the `@root/*` path alias (defined in `tsconfig.json`'s
`compilerOptions.paths`, pointing at the project root) instead of relative `../../` paths — e.g.
`import { CartHelper } from '@root/Utilities/Helper/Cart.helper';`. Playwright Test resolves
`tsconfig.json` path aliases natively, so no extra loader (`tsconfig-paths`, `module-alias`) is
needed; `npx tsc --noEmit` also resolves it directly from the same config.

## Folder layout

| Folder                               | Purpose                                                                                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PageObjectModel/`                   | Locators only (`Login`, `Register`, `PasswordRecovery`, `Header`, `Footer`, `Catalog`, `Search`, `Product`, `ProductReview`, `EmailAFriend`, `Cart`, `Checkout`, `Account`, `Wishlist`, `Compare`, `ContactUs`) |
| `Utilities/ActionUtils.ts`           | Reusable Playwright wrappers                                                                                                                                                                                    |
| `Utilities/Helper/`                  | Small steps and assertions per feature                                                                                                                                                                          |
| `Utilities/Actions/`                 | Full scenarios chaining helpers                                                                                                                                                                                 |
| `Utilities/fixtures/base.fixture.ts` | Injects actions into tests                                                                                                                                                                                      |
| `Utilities/testData/`                | `FakeDataProvider` (the only place Faker is used) plus thin wrappers around `data/static.json` and `data/dynamic.json`                                                                                          |
| `data/`                              | `static.json` (fixed values: categories, messages, product names) and `dynamic.json` (rules for generated values)                                                                                               |
| `tests/`                             | Thin specs, tagged for filtering — one `test.describe` per file, no nesting                                                                                                                                     |

## Scripts

`npm run test:headless | test:headed | test:ui | test:e2e | test:auth | test:registration | test:login | test:catalog | test:navigation | test:search | test:product | test:review | test:email-a-friend | test:cart | test:checkout | test:account | test:wishlist | test:compare | test:newsletter | test:contact-us | typecheck | report`

## Tags

`@auth @registration @login @forgot-password @navigation @catalog @search @product @review @email-a-friend @cart @checkout @account @wishlist @compare @newsletter @contact-us @e2e @smoke`

## A note on the product detail, cart, checkout, account, wishlist, compare and contact-us tests

`data/static.json`'s `productDetail`, `cart`, `checkout`, `account`, `newsletter` and `contactUs`
blocks use nopCommerce's standard sample-data names ("Build your own computer", "$25 Virtual Gift
Card", "14.1-inch Laptop") and the platform's conventional field ids (`RecipientName`, `Title`,
`Rating`, `BillingNewAddress_*`, `shippingoption`, `paymentmethod`, `CardNumber`, `Address_*`,
`OldPassword`, `NewPassword`, `FullName`, `Enquiry`, `#newsletter-email`, ...). These haven't been
checked against this Demo Web Shop instance's live DOM, so the first run is likely to need locator
or message fixes — see the `_note` fields in those JSON blocks and the comments at the top of
`Product.page.ts`, `ProductReview.page.ts`, `EmailAFriend.page.ts`, `Cart.page.ts`,
`Checkout.page.ts`, `Account.page.ts`, `Wishlist.page.ts`, `Compare.page.ts` and `ContactUs.page.ts`.
`cart`'s `validCoupon`/`validGiftCard` and `checkout`'s credit card number are placeholders (this
site has no real active codes or payment processor), so those "valid" scenarios only exercise the
UI flow; the "invalid" scenarios are the ones expected to reliably fail. The account tests that
need an existing order (order history, order details, re-order, PDF invoice) place a real order
first with Cash On Delivery, so they depend on the checkout flow above working. `Compare.page.ts`
deliberately never targets "the remove button for product X" — nopCommerce lays the compare list
out as columns with no per-product id on the remove control, so `Compare.helper.ts` only removes
a product when it's the only one in the list (no ambiguity) and otherwise clears the whole list;
see the comment at the top of `Compare.page.ts`.
