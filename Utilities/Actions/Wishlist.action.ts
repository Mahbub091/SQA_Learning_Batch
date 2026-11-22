import { Page } from '@playwright/test';
import { ProductHelper } from '@root/Utilities/Helper/Product.helper';
import { WishlistHelper } from '@root/Utilities/Helper/Wishlist.helper';
import { cartPrimaryProduct, cartSecondaryProduct } from '@root/Utilities/testData/cart.data';

export default class WishlistAction {
  private productHelper: ProductHelper;
  private wishlistHelper: WishlistHelper;

  constructor(page: Page) {
    this.productHelper = new ProductHelper(page);
    this.wishlistHelper = new WishlistHelper(page);
  }

  private async AddToWishlistFromProductPage(path: string): Promise<void> {
    await this.productHelper.GoToProduct(path);
    await this.productHelper.ClickAddToWishlist();
    await this.productHelper.AssertAddedToWishlist();
  }

  // ---------- adding items ----------

  async UserShouldBeAbleToAddAProductToWishlist(): Promise<void> {
    await this.AddToWishlistFromProductPage(cartPrimaryProduct.path);

    await this.wishlistHelper.GoToWishlist();
    await this.wishlistHelper.AssertProductInWishlist(cartPrimaryProduct.name);
  }

  async UserShouldBeAbleToAddMultipleProductsToWishlist(): Promise<void> {
    await this.AddToWishlistFromProductPage(cartPrimaryProduct.path);
    await this.AddToWishlistFromProductPage(cartSecondaryProduct.path);

    await this.wishlistHelper.GoToWishlist();
    await this.wishlistHelper.AssertProductInWishlist(cartPrimaryProduct.name);
    await this.wishlistHelper.AssertProductInWishlist(cartSecondaryProduct.name);
  }

  // ---------- quantity / removal ----------

  async UserShouldBeAbleToUpdateWishlistQuantity(): Promise<void> {
    await this.AddToWishlistFromProductPage(cartPrimaryProduct.path);

    await this.wishlistHelper.GoToWishlist();
    await this.wishlistHelper.SetQuantity(cartPrimaryProduct.name, '3');
    await this.wishlistHelper.ClickUpdateWishlist();

    const quantity = await this.wishlistHelper.GetQuantity(cartPrimaryProduct.name);
    if (quantity !== '3') {
      throw new Error(`Expected the wishlist quantity to be updated to "3", got: "${quantity}"`);
    }
  }

  async UserShouldBeAbleToRemoveAnItemAndWishlistBecomesEmpty(): Promise<void> {
    await this.AddToWishlistFromProductPage(cartPrimaryProduct.path);

    await this.wishlistHelper.GoToWishlist();
    await this.wishlistHelper.RemoveProduct(cartPrimaryProduct.name);
    await this.wishlistHelper.AssertWishlistIsEmpty();
  }

  // ---------- move to cart ----------

  async UserShouldBeAbleToMoveAnItemFromWishlistToCart(): Promise<void> {
    await this.AddToWishlistFromProductPage(cartPrimaryProduct.path);

    await this.wishlistHelper.GoToWishlist();
    await this.wishlistHelper.MoveProductToCart(cartPrimaryProduct.name);
    await this.wishlistHelper.AssertProductInCart(cartPrimaryProduct.name);
  }
}
