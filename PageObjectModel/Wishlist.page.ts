import { Page, Locator } from '@playwright/test';

/**
 * The wishlist page (nopCommerce "Wishlist" view, `/wishlist`), which reuses the same
 * table-of-rows layout as the shopping cart (quantity input, remove checkbox per row).
 *
 * Field names follow nopCommerce's conventions (`itemquantity*`, `removefromcart*`,
 * `updatecart`, `addtocartbutton`). Not checked against this Demo Web Shop instance's live
 * DOM, so verify (and adjust) the first time this file runs — see the README note on
 * unverified locators. `rowByProductName` is a label-based lookup, same pattern as
 * `Cart.page.ts`'s `rowByProductName`.
 */
export class WishlistPage {
  readonly WishlistTable: {
    readonly container: Locator;
    readonly rows: Locator;
  };

  readonly Buttons: {
    readonly updateWishlistButton: Locator;
    readonly addAllToCartButton: Locator;
    readonly continueShoppingButton: Locator;
  };

  readonly EmptyMessage: Locator;

  constructor(private page: Page) {
    this.WishlistTable = {
      container: this.page.locator(`css=.wishlist`).first(),
      rows: this.page.locator(`css=.wishlist tbody tr`),
    };

    this.Buttons = {
      updateWishlistButton: this.page.locator(`css=input[name='updatecart']`),
      addAllToCartButton: this.page.locator(
        `css=input[name='addtocartbutton'], .addtocartbutton-wishlist`,
      ),
      continueShoppingButton: this.page.locator(`css=.continue-shopping-button`),
    };

    this.EmptyMessage = this.page.locator(`css=.no-data, .wishlist`);
  }

  /** The wishlist row for a product, found by its name link's text. */
  rowByProductName(name: string): Locator {
    return this.WishlistTable.rows.filter({ hasText: name });
  }

  /** The quantity `<input>` inside a product's wishlist row. */
  quantityInputForProduct(name: string): Locator {
    return this.rowByProductName(name).locator(`css=input[name*='itemquantity'], input.qty-input`);
  }

  /** The "remove" checkbox inside a product's wishlist row. */
  removeCheckboxForProduct(name: string): Locator {
    return this.rowByProductName(name).locator(`css=input[name*='removefromcart']`);
  }

  /** The per-row "add to cart" checkbox used by the "Add selected products to cart" button. */
  addToCartCheckboxForProduct(name: string): Locator {
    return this.rowByProductName(name).locator(`css=input[name*='addtocart']`);
  }
}
