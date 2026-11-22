import { expect, Page } from '@playwright/test';
import { ComparePage } from '@root/PageObjectModel/Compare.page';
import ActionUtils from '@root/Utilities/ActionUtils';
import { urlFor } from '@root/Utilities/config/env.config';

export class CompareHelper {
  private comparePage: ComparePage;
  private runner: ActionUtils;

  constructor(page: Page) {
    this.comparePage = new ComparePage(page);
    this.runner = new ActionUtils(page);
  }

  async GoToCompareList(): Promise<void> {
    await this.runner.NavigateToUrl(urlFor('/compareproducts'));
    await this.runner.AssertElementVisible(this.comparePage.CompareTable.container);
  }

  async AssertProductInCompareList(name: string): Promise<void> {
    await this.runner.AssertElementVisible(this.comparePage.productCellByName(name));
  }

  async AssertProductNotInCompareList(name: string): Promise<void> {
    const count = await this.runner.CountElements(this.comparePage.productCellByName(name));
    expect(count, `"${name}" should no longer be in the compare list`).toBe(0);
  }

  /** Only safe to call when exactly one product is in the list — see Compare.page.ts's comment. */
  async RemoveOnlyProduct(): Promise<void> {
    await this.runner.TriggerAndWaitForNetworkIdle(() =>
      this.runner.ClickElement(this.comparePage.CompareTable.removeButtons.first()),
    );
  }

  async ClickClearList(): Promise<void> {
    await this.runner.TriggerAndWaitForNetworkIdle(() =>
      this.runner.ClickElement(this.comparePage.Buttons.clearListButton),
    );
  }

  async AssertCompareListIsEmpty(): Promise<void> {
    const count = await this.runner.CountElements(this.comparePage.CompareTable.removeButtons);
    expect(count, 'compare list should have no products left').toBe(0);
  }
}
