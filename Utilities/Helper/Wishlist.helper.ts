import { expect, Page } from '@playwright/test';
import { WishlistPage } from '@root/PageObjectModel/Wishlist.page';
import { CartPage } from '@root/PageObjectModel/Cart.page';
import ActionUtils from '@root/Utilities/ActionUtils';
import { urlFor } from '@root/Utilities/config/env.config';

export class WishlistHelper {
  private wishlistPage: WishlistPage;
  private cartPage: CartPage;
  private runner: ActionUtils;

  constructor(page: Page) {
    this.wishlistPage = new WishlistPage(page);
    this.cartPage = new CartPage(page);
    this.runner = new ActionUtils(page);
  }

  async GoToWishlist(): Promise<void> {
    await this.runner.NavigateToUrl(urlFor('/wishlist'));
    await this.runner.AssertElementVisible(this.wishlistPage.WishlistTable.container);
  }

  // ---------- items / quantity ----------

  async AssertProductInWishlist(name: string): Promise<void> {
    await this.runner.AssertElementVisible(this.wishlistPage.rowByProductName(name));
  }

  async SetQuantity(productName: string, quantity: string): Promise<void> {
    await this.runner.TypeText(this.wishlistPage.quantityInputForProduct(productName), quantity);
  }

  async GetQuantity(productName: string): Promise<string> {
    return this.runner.GetInputValue(this.wishlistPage.quantityInputForProduct(productName));
  }

  async ClickUpdateWishlist(): Promise<void> {
    await this.runner.TriggerAndWaitForNetworkIdle(() =>
      this.runner.ClickElement(this.wishlistPage.Buttons.updateWishlistButton),
    );
  }

  async RemoveProduct(productName: string): Promise<void> {
    await this.runner.CheckElement(this.wishlistPage.removeCheckboxForProduct(productName));
    await this.ClickUpdateWishlist();
  }

  async AssertWishlistIsEmpty(): Promise<void> {
    const rowCount = await this.runner.CountElements(this.wishlistPage.WishlistTable.rows);
    expect(rowCount, 'wishlist should have no item rows').toBe(0);
  }

  // ---------- move to cart ----------

  async MoveProductToCart(productName: string): Promise<void> {
    await this.runner.CheckElement(this.wishlistPage.addToCartCheckboxForProduct(productName));
    await this.runner.TriggerAndWaitForUrlChange(() =>
      this.runner.ClickElement(this.wishlistPage.Buttons.addAllToCartButton),
    );
  }

  async AssertProductInCart(name: string): Promise<void> {
    await this.runner.AssertElementVisible(this.cartPage.rowByProductName(name));
  }
}
