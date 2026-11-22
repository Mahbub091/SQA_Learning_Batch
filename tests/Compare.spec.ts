import { test } from '@root/Utilities/fixtures/base.fixture';

test.describe('Compare products', { tag: ['@compare'] }, () => {
  test(
    'items: adds a product to the compare list',
    { tag: ['@e2e', '@smoke'] },
    async ({ compareActions }) => {
      await compareActions.UserShouldBeAbleToAddAProductToCompareList();
    },
  );

  test(
    'items: adds two products to the compare list',
    { tag: ['@e2e'] },
    async ({ compareActions }) => {
      await compareActions.UserShouldBeAbleToAddTwoProductsToCompareList();
    },
  );

  test('items: a product can be removed from the compare list', async ({ compareActions }) => {
    await compareActions.UserShouldBeAbleToRemoveAProductFromCompareList();
  });

  test(
    'items: the whole compare list can be cleared',
    { tag: ['@e2e'] },
    async ({ compareActions }) => {
      await compareActions.UserShouldBeAbleToClearTheWholeCompareList();
    },
  );
});
