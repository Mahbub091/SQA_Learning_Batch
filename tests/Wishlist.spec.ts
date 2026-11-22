import { test } from '@root/Utilities/fixtures/base.fixture';

test.describe('Wishlist', { tag: ['@wishlist'] }, () => {
  test(
    'items: adds a product to the wishlist',
    { tag: ['@e2e', '@smoke'] },
    async ({ wishlistActions }) => {
      await wishlistActions.UserShouldBeAbleToAddAProductToWishlist();
    },
  );

  test(
    'items: adds multiple products to the wishlist',
    { tag: ['@e2e'] },
    async ({ wishlistActions }) => {
      await wishlistActions.UserShouldBeAbleToAddMultipleProductsToWishlist();
    },
  );

  test('items: updates the quantity of a wishlist item', async ({ wishlistActions }) => {
    await wishlistActions.UserShouldBeAbleToUpdateWishlistQuantity();
  });

  test(
    'items: removing the only item leaves the wishlist empty',
    { tag: ['@e2e'] },
    async ({ wishlistActions }) => {
      await wishlistActions.UserShouldBeAbleToRemoveAnItemAndWishlistBecomesEmpty();
    },
  );

  test(
    'move to cart: a wishlist item can be moved into the shopping cart',
    { tag: ['@e2e'] },
    async ({ wishlistActions }) => {
      await wishlistActions.UserShouldBeAbleToMoveAnItemFromWishlistToCart();
    },
  );
});
