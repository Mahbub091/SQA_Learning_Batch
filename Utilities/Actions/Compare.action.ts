import { Page } from '@playwright/test';
import { ProductHelper } from '@root/Utilities/Helper/Product.helper';
import { CompareHelper } from '@root/Utilities/Helper/Compare.helper';
import { cartPrimaryProduct, cartSecondaryProduct } from '@root/Utilities/testData/cart.data';

export default class CompareAction {
  private productHelper: ProductHelper;
  private compareHelper: CompareHelper;

  constructor(page: Page) {
    this.productHelper = new ProductHelper(page);
    this.compareHelper = new CompareHelper(page);
  }

  private async AddToCompareFromProductPage(path: string): Promise<void> {
    await this.productHelper.GoToProduct(path);
    await this.productHelper.ClickAddToCompare();
    await this.productHelper.AssertAddedToCompare();
  }

  async UserShouldBeAbleToAddAProductToCompareList(): Promise<void> {
    await this.AddToCompareFromProductPage(cartPrimaryProduct.path);

    await this.compareHelper.GoToCompareList();
    await this.compareHelper.AssertProductInCompareList(cartPrimaryProduct.name);
  }

  async UserShouldBeAbleToAddTwoProductsToCompareList(): Promise<void> {
    await this.AddToCompareFromProductPage(cartPrimaryProduct.path);
    await this.AddToCompareFromProductPage(cartSecondaryProduct.path);

    await this.compareHelper.GoToCompareList();
    await this.compareHelper.AssertProductInCompareList(cartPrimaryProduct.name);
    await this.compareHelper.AssertProductInCompareList(cartSecondaryProduct.name);
  }

  async UserShouldBeAbleToRemoveAProductFromCompareList(): Promise<void> {
    await this.AddToCompareFromProductPage(cartPrimaryProduct.path);

    await this.compareHelper.GoToCompareList();
    await this.compareHelper.AssertProductInCompareList(cartPrimaryProduct.name);

    await this.compareHelper.RemoveOnlyProduct();
    await this.compareHelper.AssertCompareListIsEmpty();
  }

  async UserShouldBeAbleToClearTheWholeCompareList(): Promise<void> {
    await this.AddToCompareFromProductPage(cartPrimaryProduct.path);
    await this.AddToCompareFromProductPage(cartSecondaryProduct.path);

    await this.compareHelper.GoToCompareList();
    await this.compareHelper.ClickClearList();
    await this.compareHelper.AssertCompareListIsEmpty();
  }
}
