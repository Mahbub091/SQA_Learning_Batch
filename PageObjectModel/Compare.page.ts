import { Page, Locator } from '@playwright/test';

/**
 * The compare-products-list page (nopCommerce "CompareProducts" view, `/compareproducts`).
 * Each compared product is a *column* in `.compare-products-table`, not a row, and nopCommerce
 * doesn't give each column's "remove" control an id tied to its product — reliably picking "the
 * remove button for product X" out of several columns would mean guessing table internals this
 * sandbox can't see. So `Compare.helper.ts` only removes a product when it's the only one in the
 * list (one product → exactly one remove control, no ambiguity) and otherwise clears the whole
 * list. Not checked against this Demo Web Shop instance's live DOM, so verify (and adjust) the
 * first time this file runs — see the README note on unverified locators.
 */
export class ComparePage {
  readonly CompareTable: {
    readonly container: Locator;
    readonly removeButtons: Locator;
  };

  readonly Buttons: {
    readonly clearListButton: Locator;
  };

  readonly EmptyMessage: Locator;

  constructor(private page: Page) {
    this.CompareTable = {
      container: this.page.locator(`css=.compare-products-table`),
      removeButtons: this.page.locator(
        `css=.compare-products-table .remove-button, .compare-products-table a:has-text('Remove'), .compare-products-table button:has-text('Remove')`,
      ),
    };

    this.Buttons = {
      clearListButton: this.page.locator(`css=.clear-list-button`),
    };

    this.EmptyMessage = this.page.locator(`css=.no-data`);
  }

  /** The name cell for a compared product, found by its text. */
  productCellByName(name: string): Locator {
    return this.CompareTable.container.locator('td, th').filter({ hasText: name });
  }
}
